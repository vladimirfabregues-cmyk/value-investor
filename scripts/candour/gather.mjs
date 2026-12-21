#!/usr/bin/env node
/**
 * Build the evidence pack the management-candour agent reads for one company.
 *
 *   node scripts/candour/gather.mjs WTM [--refresh]           build the pack (one built under a day ago is reused)
 *   node scripts/candour/gather.mjs WTM --list <accession>    list one filing's documents
 *   node scripts/candour/gather.mjs WTM --doc <sec.gov URL> [--id <id>] [--title "<title>"]
 *                                                             add one more SEC document
 *
 * Everything comes from SEC EDGAR, which is free. The pack lands in
 * .candour-cache/<TICKER>/ (git-ignored):
 *   manifest.json  documents (id, form, dates, sec.gov link, text file) and filing lists
 *   facts.json     segments by year, pay versus performance, key figures, recorded setbacks
 *   annual.json    every annual XBRL value of the last seven years, to check promises against
 *   text/<id>.txt  plain text of each document, \f between pages; raw/<id>.pdf for PDFs
 *
 * PDF pages whose text layer is garbled (fonts without a character map) are read
 * again from the page image by Tesseract OCR when it is installed (free:
 * apt-get install tesseract-ocr, brew install tesseract); otherwise the agent reads
 * those pages from the PDF and its quotes from them are not machine-checked.
 *
 * Runs started at the same time take turns (a lock file in .candour-cache/_sec), so
 * agents working on several companies at once stay within the SEC's rate limit.
 *
 * Exit codes: 0 pack ready, 2 the company does not file with the SEC, 1 failure.
 */

import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  annualFacts,
  cleanPdfText,
  findLetter,
  frontMatterPages,
  garbledPage,
  htmlToText,
  keyFigures,
  pageRanges,
  parseFilingIndex,
  payVersusPerformance,
  recordedSetbacks,
  repairShiftedGlyphs,
  segmentMembers,
  shiftedGlyphOffset,
  tidy,
  unreadablePages,
  wordCount,
  xbrlContexts,
} from "./lib.mjs";

// Node's own fetch ignores HTTPS_PROXY unless NODE_USE_ENV_PROXY is set at start-up.
if (process.env.HTTPS_PROXY && process.env.NODE_USE_ENV_PROXY !== "1") {
  const r = spawnSync(process.execPath, ["--disable-warning=UNDICI-EHPA", ...process.execArgv, ...process.argv.slice(1)], {
    stdio: "inherit",
    env: { ...process.env, NODE_USE_ENV_PROXY: "1" },
  });
  process.exit(r.status ?? 1);
}

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const CACHE = join(ROOT, ".candour-cache");
const UA = process.env.SEC_USER_AGENT?.trim() || "ValueDesk research@valuedeskapp.com";
const YEARS_OF_ANNUAL_REPORTS = 6;
/** Bump when text extraction changes, so packs built the old way are rebuilt, not reused. */
const PACK_FORMAT = 4;
/** A pack this recent is reused rather than downloaded again, unless --refresh is given. */
const REUSE_PACK_FOR = 24 * 3_600_000;
/** Garbled PDF pages are read by OCR among the first pages only, where the letter is: the rest is the 10-K, in the pack as HTML. */
const OCR_PAGES = 30;
const HAVE_OCR = ["tesseract", "pdftoppm"].every((cmd) => !spawnSync(cmd, ["-v"], { stdio: "ignore" }).error);
const DAY = 86_400_000;

// ─── SEC access ──────────────────────────────────────────────────────────────

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let lastRequest = 0;

/** GET from sec.gov: a declared User-Agent, under seven requests a second, retries when refused. */
async function sec(url, { binary = false } = {}) {
  if (!/^https:\/\/(www|data)\.sec\.gov\//.test(url)) throw new Error(`Not an SEC address: ${url}`);
  for (let attempt = 0; ; attempt++) {
    const wait = lastRequest + 150 - Date.now();
    if (wait > 0) await sleep(wait);
    lastRequest = Date.now();
    let res;
    try {
      res = await fetch(url, { headers: { "User-Agent": UA } });
    } catch (err) {
      if (attempt < 3) {
        await sleep(2000 * (attempt + 1));
        continue;
      }
      throw new Error(`Could not reach ${url}: ${err.cause?.code ?? err.message}`);
    }
    if (res.status === 404) return null;
    if ((res.status === 403 || res.status === 429 || res.status >= 500) && attempt < 3) {
      await sleep(3000 * (attempt + 1) ** 2);
      continue;
    }
    if (!res.ok) throw new Error(`SEC answered HTTP ${res.status} for ${url}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (binary) return buf;
    const utf8 = new TextDecoder("utf-8").decode(buf);
    return (utf8.match(/\uFFFD/g) ?? []).length > 5 ? new TextDecoder("windows-1252").decode(buf) : utf8;
  }
}

const pad10 = (cik) => String(cik).padStart(10, "0");
const archive = (cik, accession) => `https://www.sec.gov/Archives/edgar/data/${Number(cik)}/${accession.replace(/-/g, "")}`;
const indexUrl = (cik, accession) => `${archive(cik, accession)}/${accession}-index.htm`;

function readJson(path) {
  return JSON.parse(readFileSync(path, "utf8"));
}

function writeJson(path, value) {
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, `${JSON.stringify(value, null, 2)}\n`);
}

async function lookupCompany(ticker) {
  const file = join(CACHE, "_sec", "company_tickers.json");
  let data = existsSync(file) && Date.now() - statSync(file).mtimeMs < DAY ? readJson(file) : null;
  if (!data) {
    data = JSON.parse(await sec("https://www.sec.gov/files/company_tickers.json"));
    writeJson(file, data);
  }
  const want = ticker.toUpperCase().replace(/\./g, "-");
  const hit = Object.values(data).find((e) => String(e.ticker).toUpperCase() === want);
  return hit ? { cik: hit.cik_str, name: hit.title } : null;
}

function filingRows(recent) {
  const keys = Object.keys(recent);
  const n = recent.accessionNumber?.length ?? 0;
  return Array.from({ length: n }, (_, i) => {
    const r = Object.fromEntries(keys.map((k) => [k, recent[k][i]]));
    return {
      accession: r.accessionNumber,
      filed: r.filingDate,
      period: r.reportDate || null,
      form: r.form,
      primaryDoc: r.primaryDocument,
      description: r.primaryDocDescription,
      items: r.items ? String(r.items).split(",").map((s) => s.trim()).filter(Boolean) : [],
    };
  });
}

async function submissions(cik, since) {
  const sub = JSON.parse(await sec(`https://data.sec.gov/submissions/CIK${pad10(cik)}.json`));
  const rows = filingRows(sub.filings.recent);
  for (const page of sub.filings.files ?? []) {
    if (rows.length && rows[rows.length - 1].filed <= since) break;
    if (page.filingTo < since) continue;
    rows.push(...filingRows(JSON.parse(await sec(`https://data.sec.gov/submissions/${page.name}`))));
  }
  return { sub, rows: rows.filter((r) => r.filed >= since) };
}

// ─── the pack ────────────────────────────────────────────────────────────────

/** pdftotext in content-stream order ("-raw"), which keeps two-column letters readable. */
function pdftotext(pdfPath, page) {
  const range = page ? ["-f", String(page), "-l", String(page)] : [];
  const r = spawnSync("pdftotext", ["-enc", "UTF-8", "-raw", ...range, pdfPath, "-"], { encoding: "utf8", maxBuffer: 256 * 1024 * 1024 });
  return r.error || r.status !== 0 ? null : r.stdout;
}

function pdfToText(pdfPath) {
  const whole = pdftotext(pdfPath);
  if (whole === null) return null;
  const offset = shiftedGlyphOffset(whole);
  const pages = offset ? Number(spawnSync("pdfinfo", [pdfPath], { encoding: "utf8" }).stdout?.match(/^Pages:\s+(\d+)/m)?.[1]) : 0;
  if (!offset || !pages) return cleanPdfText(whole);
  // Glyph numbers instead of letters: repair page by page, since a shifted ")" reads as a page break.
  const out = [];
  for (let p = 1; p <= pages; p++) out.push(repairShiftedGlyphs((pdftotext(pdfPath, p) ?? "").replace(/\f$/, ""), offset));
  return cleanPdfText(out.join("\f"));
}

/** Tesseract's reading of one PDF page, rendered at 300 dpi; null when either tool fails. */
function ocrPage(pdfPath, page, dir) {
  const base = join(dir, `p${page}`);
  const img = spawnSync("pdftoppm", ["-r", "300", "-gray", "-f", String(page), "-l", String(page), "-singlefile", "-png", pdfPath, base]);
  if (img.error || img.status !== 0) return null;
  const r = spawnSync("tesseract", [`${base}.png`, "stdout", "-l", "eng"], { encoding: "utf8", maxBuffer: 64 * 1024 * 1024 });
  return r.error || r.status !== 0 ? null : cleanPdfText(r.stdout.replace(/\f/g, "\n"));
}

/** Replace garbled pages among the first OCR_PAGES with their OCR reading; returns the text and the pages read. */
function ocrGarbledPages(pdfPath, text) {
  const garbled = unreadablePages(text).filter((p) => p <= OCR_PAGES);
  if (!HAVE_OCR || !garbled.length) return { text, ocrPages: [] };
  const pages = text.split("\f");
  const dir = mkdtempSync(join(tmpdir(), "candour-ocr-"));
  const ocrPages = [];
  try {
    for (const p of garbled) {
      const read = ocrPage(pdfPath, p, dir);
      if (read && !garbledPage(read)) {
        pages[p - 1] = read;
        ocrPages.push(p);
      }
    }
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
  return { text: ocrPages.length ? tidy(pages.join("\f")) : text, ocrPages };
}

/** Delete text and PDF files no document of the pack points to (left by earlier builds). */
function removeStaleFiles(dir, documents) {
  const keep = new Set(documents.flatMap((d) => [d.text, d.letter, d.pdf]).filter(Boolean));
  for (const sub of ["text", "raw"]) {
    if (!existsSync(join(dir, sub))) continue;
    for (const name of readdirSync(join(dir, sub))) if (!keep.has(`${sub}/${name}`)) unlinkSync(join(dir, sub, name));
  }
}

class Pack {
  constructor(ticker) {
    this.ticker = ticker;
    this.dir = join(CACHE, ticker);
    const old = existsSync(join(this.dir, "manifest.json")) ? readJson(join(this.dir, "manifest.json")) : null;
    this.previous = new Map(old?.packFormat === PACK_FORMAT ? old.documents.map((d) => [d.id, d]) : []);
    /** Documents the agent added with --doc: a rebuild fetches them again, so its citations stay valid. */
    this.addedBefore = (old?.documents ?? []).filter((d) => d.added);
    this.documents = [];
    this.notes = [];
  }

  has(id) {
    return this.documents.some((d) => d.id === id);
  }

  /** Download one document (HTML, PDF or text), store its text, return [entry, raw HTML or null]. */
  async add({ id, title, form, filed = null, period = null, accession = null, url, indexUrl: idx = null, added = false }) {
    if (this.has(id)) return [this.documents.find((d) => d.id === id), null];
    const textRel = `text/${id}.txt`;
    const before = this.previous.get(id);
    const isPdf = /\.pdf$/i.test(url);
    let raw = null;
    let text = null;
    let pdfRel = null;
    let ocrPages = [];
    if (before?.url === url && existsSync(join(this.dir, textRel)) && !/\.htm/i.test(url)) {
      text = readFileSync(join(this.dir, textRel), "utf8");
      pdfRel = before.pdf ?? null;
      ocrPages = before.ocrPages ?? [];
    } else if (isPdf) {
      const buf = await sec(url, { binary: true });
      if (!buf) throw new Error(`SEC has no document at ${url}`);
      pdfRel = `raw/${id}.pdf`;
      mkdirSync(join(this.dir, "raw"), { recursive: true });
      writeFileSync(join(this.dir, pdfRel), buf);
      text = pdfToText(join(this.dir, pdfRel));
      if (text === null) this.notes.push(`${id}: pdftotext is not installed or failed, so read raw/${id}.pdf directly; quotes from it cannot be checked.`);
      else ({ text, ocrPages } = ocrGarbledPages(join(this.dir, pdfRel), text));
    } else {
      raw = await sec(url);
      if (raw === null) throw new Error(`SEC has no document at ${url}`);
      text = /\.(htm|html|xml)$/i.test(url) || /<html|<body|<div/i.test(raw.slice(0, 5000)) ? htmlToText(raw) : tidy(raw);
    }
    const entry = { id, title, form, filed, period, accession, url, indexUrl: idx, text: text === null ? null : textRel, pdf: pdfRel };
    if (added) entry.added = true;
    if (text !== null) {
      mkdirSync(join(this.dir, "text"), { recursive: true });
      writeFileSync(join(this.dir, textRel), text);
      const pages = text.split("\f");
      entry.pages = pages.length;
      entry.words = wordCount(text);
      const garbled = unreadablePages(text);
      const withWords = pages.filter((p) => (p.match(/\S+/g) ?? []).length >= 40).length;
      entry.textQuality = !garbled.length ? "good" : garbled.length > withWords / 2 ? "poor" : "partial";
      if (ocrPages.length) {
        entry.ocrPages = ocrPages;
        this.notes.push(
          `${id}: the text layer of page(s) ${pageRanges(ocrPages)} was garbled, so those pages were read by OCR from the page image. Their text may differ from the print by a character here and there; quotes from them are checked with that allowance.`,
        );
      }
      if (garbled.length) {
        entry.unreadablePages = garbled;
        const ocrHint = HAVE_OCR ? "" : ` Installing Tesseract OCR (free) would let this script read the first ${OCR_PAGES} pages from their images.`;
        this.notes.push(
          `${id}: the text of page(s) ${pageRanges(garbled)} came out garbled (fonts without a character map). Read those pages in ${pdfRel ?? "the original document"} directly; quotes from them cannot be machine-checked, so give their page numbers.${ocrHint}`,
        );
      }
      if (form === "ARS" || form === "DEF 14A" || /^ex-?13/i.test(form ?? "")) {
        const letter = findLetter(text);
        const letterWordsAt = (l) => wordCount(pages.slice(l.startPage - 1, l.endPage).join(" "));
        // A proxy statement's opening letter counts only when it signs off and is letter-sized:
        // otherwise the salutation belongs to the meeting notice.
        if (letter && (form !== "DEF 14A" || (letter.endFound && letterWordsAt(letter) <= 5000))) {
          const letterText = pages.slice(letter.startPage - 1, letter.endPage).join("\f");
          const letterPages = Array.from({ length: letter.endPage - letter.startPage + 1 }, (_, i) => letter.startPage + i);
          Object.assign(entry, {
            letter: `text/${id}.letter.txt`,
            letterPages: `${letter.startPage}-${letter.endPage}`,
            letterEndFound: letter.endFound,
            letterReadable: !letterPages.some((p) => garbled.includes(p)),
            letterWords: wordCount(letterText),
          });
          writeFileSync(join(this.dir, entry.letter), letterText);
        }
        const front = frontMatterPages(text);
        if (front) Object.assign(entry, { frontPages: `1-${front}` });
      }
    }
    this.documents.push(entry);
    return [entry, raw];
  }
}

function pickDoc(docs, test) {
  return docs.find((d) => test(d) && /\.(htm|html|pdf|txt)$/i.test(d.document));
}

/** Print and keep a pack built less than a day ago in the current format; false when there is none. */
function reuseRecentPack(ticker) {
  const dir = join(CACHE, ticker);
  if (!existsSync(join(dir, "manifest.json")) || !existsSync(join(dir, "facts.json"))) return false;
  const manifest = readJson(join(dir, "manifest.json"));
  if (manifest.packFormat !== PACK_FORMAT || !(Date.now() - Date.parse(manifest.generatedAt) < REUSE_PACK_FOR)) return false;
  report(manifest, readJson(join(dir, "facts.json")), dir);
  console.log(`(Pack built ${manifest.generatedAt}, less than a day ago, so reused; add --refresh to download it again.)`);
  return true;
}

/** Exit code: 0 when the pack is ready, 2 when the company does not file with the SEC. */
async function build(ticker) {
  const company = await lookupCompany(ticker);
  if (!company) {
    console.log(`${ticker}: not in the SEC's list of filers. Its reports are not on EDGAR, so this agent cannot read them.`);
    return 2;
  }
  const { cik } = company;
  const since = new Date(Date.now() - 7.5 * 365 * DAY).toISOString().slice(0, 10);
  const { sub, rows } = await submissions(cik, since);
  const pack = new Pack(ticker);
  const fye = sub.fiscalYearEnd || "1231";

  // Annual reports: the latest six, one per fiscal period, originals rather than amendments.
  const annual = [];
  for (const r of rows.filter((x) => ["10-K", "20-F", "40-F"].includes(x.form) && x.period).sort((a, b) => b.period.localeCompare(a.period))) {
    if (!annual.some((a) => a.period === r.period)) annual.push(r);
  }
  annual.splice(YEARS_OF_ANNUAL_REPORTS);
  const filerType = annual[0]?.form ?? null;
  if (!filerType) pack.notes.push("No 10-K, 20-F or 40-F in the last seven years.");
  // Fiscal years are named after the calendar year they end in.
  const fyOf = (period) => Number(period.slice(0, 4));

  const segments = [];
  for (const r of annual) {
    const fy = fyOf(r.period);
    const prefix = r.form === "10-K" ? "10k" : r.form.toLowerCase().replace("-", "");
    const docs = parseFilingIndex((await sec(indexUrl(cik, r.accession))) ?? "");
    const primary = docs.find((d) => d.document === r.primaryDoc) ?? pickDoc(docs, (d) => d.type === r.form);
    if (!primary) {
      pack.notes.push(`${r.form} for ${r.period}: primary document not found in the filing index.`);
      continue;
    }
    const [, html] = await pack.add({
      id: `${prefix}-${fy}`, title: `${r.form} annual report for the year to ${r.period}`, form: r.form,
      filed: r.filed, period: r.period, accession: r.accession, url: primary.url, indexUrl: indexUrl(cik, r.accession),
    });
    let contexts = html ? xbrlContexts(html) : new Map();
    if (!contexts.size) {
      const instance = docs.find((d) => d.type === "EX-101.INS" || /_htm\.xml$/i.test(d.document) || /INSTANCE/i.test(d.description));
      const xml = instance ? await sec(instance.url) : null;
      if (xml) contexts = xbrlContexts(xml);
    }
    if (contexts.size) segments.push({ doc: `${prefix}-${fy}`, fiscalYear: fy, periodEnd: r.period, ...segmentMembers(contexts, r.period) });
    // In a 10-K, Exhibit 13 is the annual report to shareholders; in a 20-F it is only a certification.
    const exhibit13 = r.form === "10-K" ? docs.filter((d) => /^EX-13/i.test(d.type) && /\.(htm|html|pdf|txt)$/i.test(d.document)) : [];
    for (const ex of exhibit13.slice(0, 2)) {
      await pack.add({
        id: `ex13-${fy}${pack.has(`ex13-${fy}`) ? "b" : ""}`, title: `${ex.type} (annual report to shareholders, filed with the ${r.form}) for ${r.period}`,
        form: ex.type, filed: r.filed, period: r.period, accession: r.accession, url: ex.url, indexUrl: indexUrl(cik, r.accession),
      });
    }
  }

  // Glossy annual reports to shareholders (ARS): where the letter usually is.
  const ars = rows.filter((x) => x.form === "ARS").sort((a, b) => b.filed.localeCompare(a.filed)).slice(0, 5);
  for (const r of ars) {
    const fy = r.period ? fyOf(r.period) : Number(r.filed.slice(0, 4)) - 1;
    if (pack.has(`ars-${fy}`)) continue;
    const docs = parseFilingIndex((await sec(indexUrl(cik, r.accession))) ?? "");
    const doc = docs.find((d) => d.document === r.primaryDoc) ?? pickDoc(docs, (d) => d.type === "ARS") ?? pickDoc(docs, () => true);
    if (!doc) continue;
    await pack.add({
      id: `ars-${fy}`, title: `Annual report to shareholders for fiscal ${fy} (ARS)`, form: "ARS",
      filed: r.filed, period: r.period, accession: r.accession, url: doc.url, indexUrl: indexUrl(cik, r.accession),
    });
  }
  if (filerType === "10-K" && !ars.length) pack.notes.push("No glossy annual report (ARS) on EDGAR: the shareholder letter may only be on the company's website, which this agent cannot reach.");
  if (ars.length) pack.notes.push(`The earliest annual report to shareholders (ARS) on EDGAR here was filed ${ars[ars.length - 1].filed}; older letters, if any, are in proxy statements, 8-K exhibits or not on EDGAR.`);

  // Proxy statements: the latest (pay, related parties, perks) and one about four years older.
  const proxies = rows.filter((x) => x.form === "DEF 14A").sort((a, b) => b.filed.localeCompare(a.filed));
  let pvp = null;
  if (proxies.length) {
    const latest = proxies[0];
    const target = Date.parse(latest.filed) - 4 * 365 * DAY;
    const older = proxies.slice(1).reduce((best, p) => (!best || Math.abs(Date.parse(p.filed) - target) < Math.abs(Date.parse(best.filed) - target) ? p : best), null);
    for (const r of [latest, older].filter(Boolean)) {
      const docs = parseFilingIndex((await sec(indexUrl(cik, r.accession))) ?? "");
      const primary = docs.find((d) => d.document === r.primaryDoc) ?? pickDoc(docs, (d) => d.type === "DEF 14A");
      if (!primary) continue;
      const year = r.filed.slice(0, 4);
      await pack.add({
        id: `proxy-${year}`, title: `Proxy statement filed ${r.filed} (DEF 14A)`, form: "DEF 14A",
        filed: r.filed, period: r.period, accession: r.accession, url: primary.url, indexUrl: indexUrl(cik, r.accession),
      });
      if (r === latest) {
        const instance = docs.find((d) => /_htm\.xml$/i.test(d.document) || d.type === "EX-101.INS");
        const xml = instance ? await sec(instance.url) : null;
        pvp = xml ? { doc: `proxy-${year}`, ...payVersusPerformance(xml) } : null;
        if (!pvp) pack.notes.push(`proxy-${year} has no XBRL pay-versus-performance data; read its compensation discussion instead.`);
      }
    }
  } else if (filerType && filerType !== "10-K") {
    pack.notes.push(`Files ${filerType} as a foreign private issuer: no US proxy statement (DEF 14A), so no pay-versus-performance table, and executive pay may be disclosed only in aggregate in the annual report (Item 6 of a 20-F).`);
  } else {
    pack.notes.push("No proxy statement (DEF 14A) on EDGAR in the last seven years.");
  }

  // Full-year results releases: the latest and one about four years older, to compare the measures used.
  const events = rows
    .filter((x) => x.form === "8-K" || x.form === "8-K/A")
    .map((x) => ({ filed: x.filed, form: x.form, items: x.items, indexUrl: indexUrl(cik, x.accession), primaryUrl: `${archive(cik, x.accession)}/${x.primaryDoc}`, accession: x.accession }));
  const releaseAfter = (period) => {
    const end = Date.parse(period);
    return rows
      .filter((x) => x.form === "8-K" && x.items.includes("2.02") && Date.parse(x.filed) > end && Date.parse(x.filed) - end <= 120 * DAY)
      .sort((a, b) => a.filed.localeCompare(b.filed))[0];
  };
  for (const r of [annual[0], annual[Math.min(4, annual.length - 1)]].filter(Boolean)) {
    const rel = releaseAfter(r.period);
    if (!rel) continue;
    const fy = fyOf(r.period);
    if (pack.has(`results-${fy}`)) continue;
    const docs = parseFilingIndex((await sec(indexUrl(cik, rel.accession))) ?? "");
    const ex = pickDoc(docs, (d) => /^EX-99/i.test(d.type));
    if (!ex) continue;
    await pack.add({
      id: `results-${fy}`, title: `Full-year ${fy} results release (8-K exhibit ${ex.type})`, form: ex.type,
      filed: rel.filed, period: r.period, accession: rel.accession, url: ex.url, indexUrl: indexUrl(cik, rel.accession),
    });
  }
  const sixK = rows
    .filter((x) => x.form === "6-K")
    .map((x) => ({ filed: x.filed, description: x.description, indexUrl: indexUrl(cik, x.accession), primaryUrl: `${archive(cik, x.accession)}/${x.primaryDoc}`, accession: x.accession }));

  // Every annual XBRL value: the figures promises are checked against.
  const cfRaw = await sec(`https://data.sec.gov/api/xbrl/companyfacts/CIK${pad10(cik)}.json`);
  const annualValues = cfRaw ? annualFacts(JSON.parse(cfRaw), { fiscalYearEnd: fye, keep: 7 }) : {};
  if (!cfRaw) pack.notes.push("The SEC has no XBRL company facts for this filer.");

  for (const d of pack.addedBefore) {
    try {
      await pack.add({ ...d, added: true });
    } catch (err) {
      pack.notes.push(`${d.id}, added earlier with --doc, could not be fetched again: ${err instanceof Error ? err.message : err}`);
    }
  }

  const facts = {
    generatedAt: new Date().toISOString(),
    segments,
    payVersusPerformance: pvp,
    keyFigures: keyFigures(annualValues),
    recordedSetbacks: recordedSetbacks({ events, annual: annualValues }),
  };
  const manifest = {
    packFormat: PACK_FORMAT,
    ticker,
    cik,
    company: sub.name || company.name,
    tickers: sub.tickers ?? [],
    exchanges: sub.exchanges ?? [],
    industry: sub.sicDescription ?? null,
    fiscalYearEnd: fye,
    filerType,
    generatedAt: facts.generatedAt,
    documents: pack.documents,
    filings: {
      annual: annual.map((r) => ({ form: r.form, filed: r.filed, period: r.period, indexUrl: indexUrl(cik, r.accession) })),
      proxies: proxies.map((r) => ({ filed: r.filed, indexUrl: indexUrl(cik, r.accession) })),
      events,
      sixK,
    },
    notes: pack.notes,
  };
  writeJson(join(pack.dir, "annual.json"), annualValues);
  writeJson(join(pack.dir, "facts.json"), facts);
  writeJson(join(pack.dir, "manifest.json"), manifest);
  removeStaleFiles(pack.dir, manifest.documents);
  report(manifest, facts, pack.dir);
  return 0;
}

function report(manifest, facts, dir) {
  const fye = `${manifest.fiscalYearEnd.slice(0, 2)}-${manifest.fiscalYearEnd.slice(2)}`;
  console.log(`${manifest.ticker}: ${manifest.company} (CIK ${manifest.cik}), files ${manifest.filerType ?? "no annual report"}, fiscal year ends ${fye}`);
  console.log(`Pack: ${dir}`);
  console.log("Documents (id | form | filed | size):");
  for (const d of manifest.documents) {
    const size = d.text ? `${d.pages} pages, ${d.words} words` : "no text";
    const quality =
      (d.ocrPages?.length ? ` [pages ${pageRanges(d.ocrPages)} read by OCR]` : "") +
      (d.textQuality && d.textQuality !== "good" ? ` [text ${d.textQuality}: garbled pages ${pageRanges(d.unreadablePages)}]` : "");
    const letter = d.letter
      ? `; letter on pages ${d.letterPages}${d.letterEndFound ? "" : " (sign-off not found: check where it ends)"}${d.letterReadable ? "" : " (garbled: read the PDF)"}, ${d.letterWords} words, in ${d.letter}`
      : d.form === "ARS" ? "; no letter found by its salutation: look in the opening pages" : "";
    console.log(`  ${d.id.padEnd(14)} ${String(d.form).padEnd(8)} ${d.filed ?? ""}  ${size}${quality}${letter}`);
  }
  if (facts.segments.length) {
    console.log("Segments by year (XBRL):");
    for (const s of facts.segments) console.log(`  ${s.fiscalYear}: ${s.current.map((m) => m.label).join("; ") || "(none tagged: one segment)"}`);
  }
  const pvp = facts.payVersusPerformance;
  if (pvp) {
    console.log(`Pay versus performance (${pvp.doc}): company-selected measure "${pvp.coSelectedMeasureName ?? "none tagged"}"; most important measures: ${pvp.mostImportantMeasures.join("; ") || "not tagged (see the proxy text)"}`);
  }
  console.log(`Setbacks recorded in the filings: ${facts.recordedSetbacks.length} (facts.json → recordedSetbacks)`);
  for (const n of manifest.notes) console.log(`Note: ${n}`);
}

async function listFiling(ticker, accession) {
  const company = await lookupCompany(ticker);
  if (!company) throw new Error(`${ticker} is not an SEC filer.`);
  const docs = parseFilingIndex((await sec(indexUrl(company.cik, accession))) ?? "");
  if (!docs.length) throw new Error(`No documents found for ${accession}.`);
  for (const d of docs) console.log(`${d.type.padEnd(12)} ${String(d.size ?? "").padStart(9)}  ${d.description}  ${d.url}`);
}

async function addDocument(ticker, url, id, title) {
  if (!/^https:\/\/www\.sec\.gov\/Archives\/edgar\/data\//.test(url)) throw new Error("Only documents under https://www.sec.gov/Archives/edgar/data/ can be added.");
  const file = join(CACHE, ticker, "manifest.json");
  if (!existsSync(file)) throw new Error(`Build the pack first: node scripts/candour/gather.mjs ${ticker}`);
  const manifest = readJson(file);
  const docId = (id || `doc-${url.split("/").pop().replace(/\.[a-z]+$/i, "")}`).toLowerCase().replace(/[^a-z0-9-]+/g, "-");
  if (manifest.documents.some((d) => d.id === docId)) {
    console.log(`${docId} is already in the pack.`);
    return;
  }
  const accession = url.match(/\/data\/\d+\/(\d{10})(\d{2})(\d{6})\//);
  const acc = accession ? `${accession[1]}-${accession[2]}-${accession[3]}` : null;
  // The filing's date and form, when it is one the pack lists: promises quoted from it are dated by them.
  const f = manifest.filings ?? {};
  const listed = [
    ...(f.annual ?? []),
    ...(f.proxies ?? []).map((p) => ({ ...p, form: "DEF 14A" })),
    ...(f.events ?? []),
    ...(f.sixK ?? []).map((x) => ({ ...x, form: "6-K" })),
  ];
  const known = acc ? listed.find((e) => e.accession === acc || e.indexUrl?.endsWith(`/${acc}-index.htm`)) : null;
  const pack = new Pack(ticker);
  const [entry] = await pack.add({
    id: docId, title: title || url.split("/").pop(), form: known?.form ?? null, filed: known?.filed ?? null, url, accession: acc,
    indexUrl: acc ? indexUrl(manifest.cik, acc) : null, added: true,
  });
  manifest.documents.push(entry);
  manifest.notes.push(...pack.notes);
  writeJson(file, manifest);
  console.log(`Added ${docId}: ${entry.text ? `${entry.text} (${entry.pages} pages, ${entry.words} words)` : "no text"}`);
}

/** Run `fn` while holding the SEC lock, so that only one gather downloads at a time. */
async function withSecLock(fn) {
  const lock = join(CACHE, "_sec", "gather.lock");
  mkdirSync(dirname(lock), { recursive: true });
  for (let said = false; ; ) {
    try {
      writeFileSync(lock, String(process.pid), { flag: "wx" });
      break;
    } catch (err) {
      if (err.code !== "EEXIST") throw err;
    }
    // A lock whose process has gone, or older than half an hour, was left by a run that crashed.
    let holder = null;
    let age = 0;
    try {
      holder = Number(readFileSync(lock, "utf8"));
      age = Date.now() - statSync(lock).mtimeMs;
    } catch {
      continue;
    }
    let alive = true;
    try {
      process.kill(holder, 0);
    } catch (err) {
      alive = err.code === "EPERM";
    }
    if (!holder || !alive || age > 30 * 60_000) {
      rmSync(lock, { force: true });
      continue;
    }
    if (!said) console.log(`Another gather (process ${holder}) is downloading from the SEC; waiting for it to finish…`);
    said = true;
    await sleep(2000);
  }
  try {
    return await fn();
  } finally {
    rmSync(lock, { force: true });
  }
}

// ─── command line ────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const ticker = args[0]?.toUpperCase();
const flag = (name) => {
  const i = args.indexOf(name);
  return i > 0 ? args[i + 1] : undefined;
};
try {
  if (!ticker || ticker.startsWith("-")) {
    console.log("Usage: node scripts/candour/gather.mjs <TICKER> [--refresh | --list <accession> | --doc <sec.gov URL> [--id <id>] [--title <title>]]");
    process.exit(1);
  }
  const building = !flag("--list") && !flag("--doc");
  if (building && !args.includes("--refresh") && reuseRecentPack(ticker)) process.exit(0);
  const code = await withSecLock(async () => {
    if (flag("--list")) await listFiling(ticker, flag("--list"));
    else if (flag("--doc")) await addDocument(ticker, flag("--doc"), flag("--id"), flag("--title"));
    else return build(ticker);
    return 0;
  });
  process.exit(code);
} catch (err) {
  console.error(`Failed: ${err instanceof Error ? err.message : err}`);
  process.exit(1);
}

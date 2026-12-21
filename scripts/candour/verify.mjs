#!/usr/bin/env node
/**
 * Check a management-candour assessment against its evidence pack, then stamp it.
 * Run it after the agent writes data/candour/<TICKER>.json:
 *
 *   node scripts/candour/verify.mjs WTM
 *
 * Deterministic checks:
 *  - six answers, each with a known verdict; every verdict but NOT_ENOUGH_EVIDENCE
 *    quotes the filings, and NOT_ENOUGH_EVIDENCE says what is missing;
 *  - every quote (at most 60 words, at most eight per answer) appears in the
 *    document it cites, allowing for spacing, quote marks and a few glyph errors
 *    in PDFs. Quotes found on pages the gather script read by OCR are marked
 *    "ocr". A quote from a page whose text came out garbled must give that page;
 *    it is kept but marked as not machine-checked;
 *  - every figure cited from XBRL exists in the pack with the value given.
 * On success it writes the cited documents, with links taken from the pack (never
 * from the agent), the page of each quote, the year each promise was published
 * (from the filing date of the document quoted), and a verification block.
 *
 * Exit 0 when the file passes, 1 with the list of problems otherwise.
 */

import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { findQuote, prepareText } from "./lib.mjs";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const QUESTIONS = ["letter", "mistakes", "promises", "consistency", "pay", "business"];
const VERDICTS = ["YES", "PARTLY", "NO", "NOT_ENOUGH_EVIDENCE"];
const OUTCOMES = ["KEPT", "PARTLY_KEPT", "MISSED", "CANNOT_CHECK"];
const MAX_QUOTE_WORDS = 60;
const MAX_QUOTES_PER_ANSWER = 8;
const MAX_PROMISE_CHECKS = 6;

const ticker = process.argv[2]?.toUpperCase();
if (!ticker) {
  console.log("Usage: node scripts/candour/verify.mjs <TICKER>");
  process.exit(1);
}
const file = join(ROOT, "data", "candour", `${ticker}.json`);
if (!existsSync(file)) {
  console.log(`No assessment at ${file}`);
  process.exit(1);
}

const a = JSON.parse(readFileSync(file, "utf8"));
const problems = [];
const today = new Date().toISOString().slice(0, 10);
const nonEmpty = (s) => typeof s === "string" && s.trim().length > 0;

if (a.ticker !== ticker) problems.push(`ticker is "${a.ticker}", expected "${ticker}"`);
if (!/^\d{4}-\d{2}-\d{2}$/.test(a.assessedAt ?? "")) problems.push("assessedAt must be a YYYY-MM-DD date");

if (a.coverage === "NOT_COVERED") {
  if (!nonEmpty(a.notCoveredReason)) problems.push("a NOT_COVERED assessment must give notCoveredReason");
  if (a.answers) problems.push("a NOT_COVERED assessment must not carry answers");
  finish({ quotes: 0, exact: 0, approximate: 0, ocr: 0, unchecked: 0, facts: 0 }, []);
}
if (a.coverage !== "SEC_FILINGS") problems.push('coverage must be "SEC_FILINGS" or "NOT_COVERED"');

const packDir = join(ROOT, ".candour-cache", ticker);
if (!existsSync(join(packDir, "manifest.json"))) {
  console.log(`No evidence pack: run node scripts/candour/gather.mjs ${ticker} first.`);
  process.exit(1);
}
const manifest = JSON.parse(readFileSync(join(packDir, "manifest.json"), "utf8"));
const annual = JSON.parse(readFileSync(join(packDir, "annual.json"), "utf8"));
const facts = JSON.parse(readFileSync(join(packDir, "facts.json"), "utf8"));
const docs = new Map(manifest.documents.map((d) => [d.id, d]));
const prepared = new Map();
const cited = [];
const counts = { quotes: 0, exact: 0, approximate: 0, ocr: 0, unchecked: 0, facts: 0 };

function checkEvidence(ev, where) {
  if (!ev || !nonEmpty(ev.doc) || !nonEmpty(ev.quote)) {
    problems.push(`${where}: each piece of evidence needs "doc" and "quote"`);
    return;
  }
  const doc = docs.get(ev.doc);
  if (!doc) {
    problems.push(`${where}: cites "${ev.doc}", which is not in the pack (ids: ${[...docs.keys()].join(", ")})`);
    return;
  }
  if (!cited.includes(ev.doc)) cited.push(ev.doc);
  counts.quotes++;
  if (ev.quote.trim().split(/\s+/).length > MAX_QUOTE_WORDS) problems.push(`${where}: quote longer than ${MAX_QUOTE_WORDS} words; quote less`);
  if (!doc.text) {
    problems.push(`${where}: "${ev.doc}" has no text to check the quote against`);
    return;
  }
  if (!prepared.has(ev.doc)) prepared.set(ev.doc, prepareText(readFileSync(join(packDir, doc.text), "utf8")));
  const hit = findQuote(prepared.get(ev.doc), ev.quote);
  delete ev.checked;
  delete ev.match;
  if (hit.found) {
    if (Number.isInteger(hit.page)) ev.page = hit.page;
    if ((doc.ocrPages ?? []).includes(hit.page)) {
      ev.match = "ocr";
      counts.ocr++;
    } else if (hit.mode === "approximate") {
      ev.match = "approximate";
      counts.approximate++;
    } else {
      counts.exact++;
    }
    return;
  }
  const garbled = doc.unreadablePages ?? [];
  if (Number.isInteger(ev.page) && garbled.includes(ev.page)) {
    ev.checked = false;
    counts.unchecked++;
    return;
  }
  const hint = garbled.length ? ` (if it is from a garbled page, give "page": one of ${garbled.slice(0, 12).join(", ")}${garbled.length > 12 ? "…" : ""})` : "";
  problems.push(`${where}: quote not found in ${ev.doc}${hint}: "${ev.quote.slice(0, 120)}${ev.quote.length > 120 ? "…" : ""}"`);
}

function checkFact(f, where) {
  const { concept, periodEnd, value } = f ?? {};
  // The latest filed value, and the first reported one when a later filing changed it: both are SEC data.
  let actual;
  let first;
  if (typeof concept === "string" && concept.startsWith("keyFigures.")) {
    const field = concept.slice("keyFigures.".length);
    const row = facts.keyFigures?.rows?.find((r) => r.periodEnd === periodEnd);
    actual = row?.[field];
    first = row?.firstReported?.[field];
  } else {
    actual = annual[concept]?.values?.[periodEnd]?.val;
    first = annual[concept]?.values?.[periodEnd]?.firstReported?.val;
  }
  counts.facts++;
  const same = (x) => typeof x === "number" && typeof value === "number" && Math.abs(x - value) <= 1e-9 * Math.max(1, Math.abs(x));
  if (actual === undefined || actual === null) {
    problems.push(`${where}: no value for ${concept} at ${periodEnd} in the pack (annual.json or facts.json keyFigures)`);
  } else if (!same(actual) && !same(first)) {
    problems.push(`${where}: ${concept} at ${periodEnd} is ${actual} in the pack${first !== undefined ? ` (first reported as ${first})` : ""}, not ${value}`);
  }
}

for (const q of QUESTIONS) {
  const ans = a.answers?.[q];
  const where = `answers.${q}`;
  if (!ans) {
    problems.push(`${where} is missing`);
    continue;
  }
  if (!VERDICTS.includes(ans.verdict)) problems.push(`${where}.verdict must be one of ${VERDICTS.join(", ")}`);
  if (!nonEmpty(ans.summary)) problems.push(`${where}.summary is empty`);
  const evidence = Array.isArray(ans.evidence) ? ans.evidence : [];
  if (ans.verdict !== "NOT_ENOUGH_EVIDENCE" && !evidence.length) problems.push(`${where}: a ${ans.verdict} verdict needs at least one quote`);
  if (ans.verdict === "NOT_ENOUGH_EVIDENCE" && !nonEmpty(ans.missing)) problems.push(`${where}: say what is missing ("missing")`);
  if (evidence.length > MAX_QUOTES_PER_ANSWER) problems.push(`${where}: ${evidence.length} quotes; keep the ${MAX_QUOTES_PER_ANSWER} that matter most`);
  evidence.forEach((ev, i) => checkEvidence(ev, `${where}.evidence[${i}]`));
}

const checks = Array.isArray(a.promiseChecks) ? a.promiseChecks : [];
if (checks.length > MAX_PROMISE_CHECKS) problems.push(`promiseChecks: ${checks.length} entries; keep the ${MAX_PROMISE_CHECKS} that matter most`);
checks.forEach((p, i) => {
  const where = `promiseChecks[${i}]`;
  if (!OUTCOMES.includes(p.outcome)) problems.push(`${where}.outcome must be one of ${OUTCOMES.join(", ")}`);
  // The year a promise was made is the year the document quoting it was published.
  const filed = docs.get(p.doc)?.filed;
  if (filed) p.madeIn = filed.slice(0, 4);
  if (!nonEmpty(p.madeIn) || !nonEmpty(p.target) || !nonEmpty(p.actual)) problems.push(`${where} needs madeIn, target and actual`);
  // The promise's own quote is checked like any evidence; its page and match flags go back on it.
  const ev = { doc: p.doc, quote: p.quote, page: p.page };
  checkEvidence(ev, where);
  delete p.match;
  delete p.checked;
  if (ev.page !== undefined) p.page = ev.page;
  if (ev.match) p.match = ev.match;
  if (ev.checked === false) p.checked = false;
  (p.actualEvidence ?? []).forEach((e, j) => checkEvidence(e, `${where}.actualEvidence[${j}]`));
  (p.actualFacts ?? []).forEach((f, j) => checkFact(f, `${where}.actualFacts[${j}]`));
  if (p.outcome !== "CANNOT_CHECK" && !(p.actualEvidence?.length || p.actualFacts?.length)) {
    problems.push(`${where}: an outcome of ${p.outcome} needs actualFacts or actualEvidence`);
  }
});
const promiseVerdict = a.answers?.promises?.verdict;
if (promiseVerdict && promiseVerdict !== "NOT_ENOUGH_EVIDENCE" && !checks.some((p) => p.outcome !== "CANNOT_CHECK")) {
  problems.push("answers.promises: a verdict other than NOT_ENOUGH_EVIDENCE needs at least one checked promise in promiseChecks");
}

const sentences = a.business?.howItMakesMoney;
if (!Array.isArray(sentences) || sentences.length !== 3 || !sentences.every(nonEmpty)) {
  problems.push("business.howItMakesMoney must be exactly three sentences");
}
if (!Array.isArray(a.business?.toUnderstand) || a.business.toUnderstand.length > 5) {
  problems.push("business.toUnderstand must list up to five things a reader needs to understand");
}

finish(counts, cited);

function finish(c, citedIds) {
  const unique = [...new Set(problems)];
  if (unique.length) {
    console.log(`${ticker}: ${unique.length} problem(s); nothing written.`);
    for (const p of unique) console.log(`  - ${p}`);
    process.exit(1);
  }
  a.documents = citedIds.map((id) => {
    const d = docs.get(id);
    return { id, title: d.title, form: d.form, filed: d.filed, url: d.url };
  });
  a.verification = { checkedAt: today, packBuiltAt: a.coverage === "NOT_COVERED" ? null : manifest.generatedAt, ...c };
  writeFileSync(file, `${JSON.stringify(a, null, 2)}\n`);
  console.log(
    `${ticker}: passed. ${c.quotes} quote(s): ${c.exact} found as written, ${c.approximate} with small glyph differences, ${c.ocr} on pages read by OCR, ${c.unchecked} from garbled pages (not machine-checked); ${c.facts} figure(s) matched.`,
  );
  process.exit(0);
}

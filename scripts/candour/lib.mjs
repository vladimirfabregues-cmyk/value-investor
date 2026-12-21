/**
 * Pure helpers for the management-candour evidence pack.
 *
 * They turn SEC filings into plain text, read XBRL contexts and facts, list
 * the setbacks a company's own filings record, and check that a quote really
 * appears in a document. No network and no file system here, so every piece
 * can be tested on small samples (see __tests__/candour/lib.test.mjs).
 */

// ─── text ────────────────────────────────────────────────────────────────────

const ENTITIES = {
  amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", ensp: " ", emsp: " ", thinsp: " ",
  rsquo: "’", lsquo: "‘", rdquo: "”", ldquo: "“", sbquo: "‚", bdquo: "„", prime: "′", Prime: "″",
  mdash: "—", ndash: "–", minus: "−", hellip: "…", bull: "•", middot: "·", dagger: "†", Dagger: "‡",
  copy: "©", reg: "®", trade: "™", sect: "§", para: "¶", deg: "°", cent: "¢", pound: "£", euro: "€",
  yen: "¥", times: "×", divide: "÷", frac12: "½", frac14: "¼", frac34: "¾", laquo: "«", raquo: "»",
  shy: "\u00ad", zwnj: "", zwj: "", lrm: "", rlm: "", iexcl: "¡", iquest: "¿",
  aacute: "á", agrave: "à", acirc: "â", auml: "ä", atilde: "ã", aring: "å", ccedil: "ç",
  eacute: "é", egrave: "è", ecirc: "ê", euml: "ë", iacute: "í", igrave: "ì", icirc: "î", iuml: "ï",
  ntilde: "ñ", oacute: "ó", ograve: "ò", ocirc: "ô", ouml: "ö", otilde: "õ", oslash: "ø",
  uacute: "ú", ugrave: "ù", ucirc: "û", uuml: "ü", yacute: "ý", szlig: "ß",
  Aacute: "Á", Agrave: "À", Auml: "Ä", Aring: "Å", Ccedil: "Ç", Eacute: "É", Egrave: "È",
  Iacute: "Í", Ntilde: "Ñ", Oacute: "Ó", Ouml: "Ö", Oslash: "Ø", Uacute: "Ú", Uuml: "Ü",
};

/** Windows-1252 characters that arrive as C1 control codes (U+0080–U+009F). */
const CP1252 = {
  0x80: "€", 0x82: "‚", 0x83: "ƒ", 0x84: "„", 0x85: "…", 0x86: "†", 0x87: "‡", 0x88: "ˆ", 0x89: "‰",
  0x8a: "Š", 0x8b: "‹", 0x8c: "Œ", 0x8e: "Ž", 0x91: "‘", 0x92: "’", 0x93: "“", 0x94: "”", 0x95: "•",
  0x96: "–", 0x97: "—", 0x98: "˜", 0x99: "™", 0x9a: "š", 0x9b: "›", 0x9c: "œ", 0x9e: "ž", 0x9f: "Ÿ",
};

/** C1 control codes never belong in prose: they are Windows-1252 quotes and dashes read wrongly. */
export function fixC1(s) {
  return s.replace(/[\u0080-\u009f]/g, (c) => CP1252[c.charCodeAt(0)] ?? "");
}

export function decodeEntities(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z][a-z0-9]*);/gi, (whole, e) => {
    if (e[0] === "#") {
      const code = e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
      if (!Number.isFinite(code) || code <= 0 || code > 0x10ffff) return whole;
      return code >= 0x80 && code <= 0x9f ? (CP1252[code] ?? "") : String.fromCodePoint(code);
    }
    return Object.hasOwn(ENTITIES, e) ? ENTITIES[e] : whole;
  });
}

const CELL = "\u0001";

/** Collapse spacing line by line, keep page breaks (\f) as their own lines. */
export function tidy(s) {
  return s
    .normalize("NFKC")
    .replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g, "")
    .split("\f")
    .map((page) =>
      page
        .split("\n")
        .map((line) =>
          line
            .split(CELL)
            .map((cell) => cell.replace(/[ \t\u00a0]+/g, " ").trim())
            .filter(Boolean)
            .join(" | "),
        )
        .join("\n")
        .replace(/\n{3,}/g, "\n\n")
        .trim(),
    )
    .join("\n\f\n");
}

/** CSS that starts a printed page: the old page-break-* properties and the newer break-* ones. */
const BREAK_VALUE = String.raw`\s*:\s*(?:always|page|left|right|recto|verso|all)\b`;
const BREAK_BEFORE = new RegExp(String.raw`(?:^|[^\w-])(?:page-)?break-before${BREAK_VALUE}`, "i");
const BREAK_AFTER = new RegExp(String.raw`(?:^|[^\w-])(?:page-)?break-after${BREAK_VALUE}`, "i");
const VOID_ELEMENTS = new Set(["area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta", "source", "track", "wbr"]);

/**
 * Offset just past the element whose opening tag ends at `afterOpen`: past its
 * closing tag, or past the opening tag itself when it is void or never closes
 * within a page's worth of markup.
 */
function endOfElement(html, name, tag, afterOpen) {
  if (VOID_ELEMENTS.has(name.toLowerCase()) || /\/\s*>$/.test(tag)) return afterOpen;
  const re = new RegExp(String.raw`<(/?)${name.replace(/\./g, "\\.")}\b[^>]*>`, "gi");
  re.lastIndex = afterOpen;
  let depth = 1;
  for (let m = re.exec(html); m && m.index - afterOpen < 2_000_000; m = re.exec(html)) {
    if (m[1]) {
      if (--depth === 0) return re.lastIndex;
    } else if (!/\/\s*>$/.test(m[0])) {
      depth++;
    }
  }
  return afterOpen;
}

/**
 * Put \f where the printed document starts a new page: before an element styled
 * to break before it, after an element styled to break after it. Filing agents
 * use either form, and some wrap each whole page in a break-after element.
 */
function markPageBreaks(html) {
  const at = [];
  const tagRe = /<([a-zA-Z][\w:.-]*)\b[^>]*>/g;
  for (let m = tagRe.exec(html); m; m = tagRe.exec(html)) {
    const tag = m[0];
    if (!/break-(?:before|after)/i.test(tag)) continue;
    if (BREAK_BEFORE.test(tag)) at.push(m.index);
    if (BREAK_AFTER.test(tag)) at.push(endOfElement(html, m[1], tag, tagRe.lastIndex));
  }
  if (!at.length) return html;
  at.sort((a, b) => a - b);
  let out = "";
  let last = 0;
  for (const i of at) {
    out += `${html.slice(last, i)}\f`;
    last = i;
  }
  return out + html.slice(last);
}

/**
 * Plain text of an SEC HTML document. Drops the hidden inline-XBRL header,
 * scripts and styles; ends blocks with line breaks, separates table cells
 * with " | " and marks printed page breaks with \f so quotes can be paged.
 */
export function htmlToText(html) {
  let s = html
    .replace(/<ix:header\b[\s\S]*?<\/ix:header\s*>/gi, " ")
    .replace(/<(script|style|head|title|noscript)\b[\s\S]*?<\/\1\s*>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
  s = markPageBreaks(s);
  s = s
    .replace(/<\s*br\b[^>]*>/gi, "\n")
    .replace(/<\s*\/?(?:p|div|tr|li|ul|ol|h[1-6]|table|tbody|thead|tfoot|section|article|blockquote|center|hr|dt|dd)\b[^>]*>/gi, "\n")
    .replace(/<\s*\/t[dh]\s*>/gi, CELL)
    .replace(/<[^>]*>/g, "");
  return tidy(fixC1(decodeEntities(s)));
}

/** Fragments that give away a font which maps "fi" to Ä and "fl" to Å. */
const LIGATURE_TELLS = /Ärst|Änanc|beneÄt|deÄn|proÄt|signiÄc|speciÄc|Ägure|Åow|reÅect|inÅat|conÅict/g;

/**
 * Clean pdftotext output. Repairs Windows-1252 quotes and, only when the
 * document shows the tell-tale words, the fi/fl glyphs some typesetters'
 * fonts export as Ä and Å.
 */
export function cleanPdfText(raw) {
  let s = fixC1(raw).replace(/[\x00-\x08\x0b\x0e-\x1f\x7f]/g, " ");
  if ((s.match(LIGATURE_TELLS) ?? []).length >= 3) s = s.replace(/Ä/g, "fi").replace(/Å/g, "fl");
  return tidy(s);
}

export function wordCount(s) {
  return (s.match(/[A-Za-z0-9][A-Za-z0-9'’.,-]*/g) ?? []).length;
}

/**
 * Number of pages before the Form 10-K (or 20-F) cover inside a glossy annual
 * report: the shareholder letter and highlights. Null when the report has no
 * such cover or starts with it.
 */
export function frontMatterPages(text) {
  const pages = text.split("\f");
  const cover = pages.findIndex(
    (p) =>
      /SECURITIES\s+AND\s+EXCHANGE\s+COMMISSION/i.test(p) &&
      (/FORM\s+(10\W?K|20\W?F|40\W?F)\b/i.test(p) || /ANNUAL\s+REPORT\s+PURSUANT\s+TO\s+SECTION\s+13/i.test(p)),
  );
  return cover > 0 ? cover : null;
}

/**
 * How a letter to shareholders opens. "Dear ..." can stand anywhere; the other
 * forms only as a heading or opening line of their own, since in running text
 * they are ordinary phrases ("long-term returns to our shareholders").
 */
const SALUTATION = new RegExp(
  [
    String.raw`\bdear\s+(fellow\s+)?(share|stock)holders`,
    String.raw`\bdear\s+(fellow\s+)?(owners|partners|investors)`,
    String.raw`^[ \t]*(my\s+)?fellow\s+(share|stock)holders\s*[:,]`,
    String.raw`^[ \t]*(to|for)\s+our\s+(fellow\s+)?(share|stock)holders\b[^\n]{0,45}$`,
    String.raw`^[ \t]*to\s+the\s+(share|stock)holders\s+of\s[^\n]{1,80}[:,][ \t]*$`,
    String.raw`^[ \t]*([\p{L}’'.]+\s+){0,3}letter\s+(to|for)\s+(our\s+)?(fellow\s+)?(share|stock)holders[ \t]*$`,
  ].join("|"),
  "imu",
);
const SIGN_OFF = /\b(sincerely|respectfully(\s+submitted)?|(best|warm|warmest|kind)\s+regards|with\s+(gratitude|appreciation|thanks))\b/i;
const SOFT_SIGN_OFF = /\bthank\s+you\s+for\s+your\s+(continued\s+)?(support|trust|confidence|investment|partnership)\b/i;

/**
 * Pages of the shareholder letter: from the first salutation in the opening
 * pages to the sign-off, never past the Form 10-K cover. endFound is false
 * when no sign-off was found, and then the range is a guess to check.
 */
export function findLetter(text, { searchPages = 30, maxLength = 20 } = {}) {
  const pages = text.split("\f");
  const start = pages.findIndex((p, i) => i < searchPages && SALUTATION.test(p));
  if (start < 0) return null;
  const cover = frontMatterPages(text);
  const limit = cover && cover > start ? Math.min(cover, start + maxLength) : start + maxLength;
  const window = pages.slice(start, limit);
  for (const re of [SIGN_OFF, SOFT_SIGN_OFF]) {
    const end = window.findIndex((p) => re.test(p));
    if (end >= 0) return { startPage: start + 1, endPage: start + end + 1, endFound: true };
  }
  return { startPage: start + 1, endPage: Math.min(pages.length, limit, start + 8), endFound: false };
}

/** The fifty most frequent letter pairs in English. */
const TOP_BIGRAMS = new Set(
  "th he in er an re on at en nd ti es or te of ed is it al ar st to nt ng se ha as ou io le ve co me de hi ri ro ic ne ea ra ce li ch ll be ma si om ur".split(" "),
);
const ODD_CHAR = /[^\x20-\x7e’‘“”–—•…®©™§¶°€£¥½¼¾×]/;

/**
 * Share of tokens that are none of: a word, a single letter (spaced-out
 * titles), a figure ($1,625.82M, 1@100%, (12.4)%), leaders, bullets, dashes or
 * table separators. Glyph soup such as "0 1 2 ÿ 7ÿ ! # $ %" scores 0.57–0.80;
 * on the 9,500 readable pages of seven companies' filings it never passed 0.26.
 */
function soupShare(tokens) {
  const soup = tokens.filter(
    (t) =>
      !/\p{L}{2,}/u.test(t) &&
      !/^\p{L}[.,;:)]?$/u.test(t) &&
      !((t.match(/\d/g)?.length ?? 0) >= 2 && /^[\x21-\x7e€£¥]+$/.test(t) && (t.match(/\p{L}/gu)?.length ?? 0) <= 2) &&
      !/^[.·•…_|*°¢§¶†‡—–-]+$/u.test(t),
  ).length;
  return soup / tokens.length;
}

/** Pairs of adjacent letters within words, lower case. */
function letterPairs(s) {
  const pairs = [];
  for (const w of s.match(/\p{L}{2,}/gu) ?? []) {
    const lower = w.toLowerCase();
    for (let i = 0; i < lower.length - 1; i++) pairs.push(lower.slice(i, i + 2));
  }
  return pairs;
}

/** Characters from U+0080 to U+036F that English filings do not use (accented letters and common signs aside), and ‹ ›. */
const ODD_IN_LINE = /[\u0080-\u036f\u2039\u203a]/u;
const FINE_IN_LINE = /[éèêëàâäáãåçôöóòõùûüúîïíìñÉÈÊÀÂÇÔÖÜÎÑ°£®©§¶½¼¾×¥¢µ\u00a0]/u;

/** A word with ~ | { } ^ or ` among its letters ("mzrk~t", "|y|l~sG"): a shifted glyph, never English. */
const SHIFTED_WORD = /\p{L}[~|{}^`]|[~|{}^`]\p{L}/u;

/**
 * Whether one line came out garbled: many characters English text never uses
 * ("8œi ›£ [Ì Ƃ 3 ˆÃ Õ ̃}iÀÜÀˆÌˆ ̃}"), words with stray symbols among their
 * letters ("highFquzlity ~zrnings z|ross mzrk~t"), or a long line whose letter
 * pairs are not English (a font that shifts every letter: "ad chrsqhatsdc").
 */
function garbledLine(line) {
  const tokens = line.match(/\S+/g) ?? [];
  if (tokens.length < 4) return false;
  if (tokens.filter((t) => SHIFTED_WORD.test(t)).length >= 2) return true;
  const chars = [...line];
  const letters = chars.filter((c) => /\p{L}/u.test(c)).length;
  const odd = chars.filter((c) => ODD_IN_LINE.test(c) && !FINE_IN_LINE.test(c)).length;
  if (letters >= 8 && odd / letters > 0.15) return true;
  const pairs = letterPairs(line);
  return pairs.length >= 30 && pairs.filter((p) => TOP_BIGRAMS.has(p)).length / pairs.length < 0.2;
}

/**
 * Share of a page's lines (of four words or more) that came out garbled: a
 * second font without a character map can spoil one line in six of a letter
 * that otherwise reads well. 0 unless at least two of five or more lines are.
 */
function garbledLineShare(page) {
  const lines = page.split("\n").filter((l) => (l.match(/\S+/g) ?? []).length >= 4);
  if (lines.length < 5) return 0;
  const bad = lines.filter(garbledLine).length;
  return bad >= 2 ? bad / lines.length : 0;
}

/**
 * Whether a page's text came out garbled (fonts without a character map).
 * In English, prose and table labels alike, about half of all letter pairs
 * are among the fifty commonest; garbled glyphs give 0.07–0.13. Glyphs that
 * came out as digits and symbols are caught by their share of tokens that
 * are neither words nor figures, pages with hardly any letters by their
 * share of stray symbols, and pages garbled only in part by their share of
 * garbled lines (a tenth or more: on the 9,500 pages of seven companies'
 * filings, only the two that lose whole sentences reach it).
 */
export function garbledPage(page) {
  const tokens = page.match(/\S+/g) ?? [];
  if (tokens.length < 40) return false;
  if (soupShare(tokens) > 0.45) return true;
  const pairs = letterPairs(page);
  if (pairs.length >= 30) {
    if (pairs.filter((p) => TOP_BIGRAMS.has(p)).length / pairs.length < 0.25) return true;
  } else if (tokens.filter((t) => ODD_CHAR.test(t)).length / tokens.length > 0.2) {
    return true;
  }
  return garbledLineShare(page) >= 0.1;
}

/** 1-based numbers of the garbled pages in text whose pages are separated by \f. */
export function unreadablePages(text) {
  return text
    .split("\f")
    .map((p, i) => (garbledPage(p) ? i + 1 : 0))
    .filter(Boolean);
}

/** [3,4,5,9] → "3-5, 9". */
export function pageRanges(pages) {
  const out = [];
  for (let i = 0; i < pages.length; i++) {
    let j = i;
    while (j + 1 < pages.length && pages[j + 1] === pages[j] + 1) j++;
    out.push(i === j ? `${pages[i]}` : `${pages[i]}-${pages[j]}`);
    i = j;
  }
  return out.join(", ");
}

/**
 * Some PDFs embed fonts without a character map, so pdftotext writes glyph
 * numbers instead of letters: every character shifted by a fixed amount
 * (29 in the common case, where the space comes out as \x03). Returns that
 * shift, read from the most frequent control character, or null.
 */
export function shiftedGlyphOffset(s) {
  const counts = new Map();
  for (const m of s.matchAll(/[\x01-\x08\x0e-\x1f]/g)) counts.set(m[0], (counts.get(m[0]) ?? 0) + 1);
  const top = [...counts].sort((a, b) => b[1] - a[1])[0];
  if (!top || top[1] < 20) return null;
  const offset = 0x20 - top[0].charCodeAt(0);
  return offset > 0 ? offset : null;
}

/**
 * Undo the shift in one page of text. Only runs of characters that contain a
 * control character are touched, so pages that mix good and bad fonts keep
 * their good text. A \f inside the page is a shifted ")" here, not a page
 * break: call this on single pages.
 */
export function repairShiftedGlyphs(page, offset) {
  return page.replace(/[^\t\n\r \u00a0]*[\x01-\x08\x0b-\x0c\x0e-\x1f][^\t\n\r \u00a0]*/g, (run) =>
    [...run]
      .map((c) => {
        const to = c.charCodeAt(0) + offset;
        return to >= 0x20 && to <= 0x7e ? String.fromCharCode(to) : c;
      })
      .join(""),
  );
}

// ─── EDGAR filing index ──────────────────────────────────────────────────────

/** Documents listed on an EDGAR "-index.htm" page. */
export function parseFilingIndex(html) {
  const docs = [];
  for (const table of html.match(/<table[^>]*class="tableFile"[\s\S]*?<\/table>/gi) ?? []) {
    for (const row of table.match(/<tr[\s\S]*?<\/tr>/gi) ?? []) {
      const cells = [...row.matchAll(/<td[^>]*>([\s\S]*?)<\/td>/gi)].map((m) =>
        decodeEntities(m[1].replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim(),
      );
      const href = row.match(/href="([^"]+)"/i)?.[1];
      if (cells.length < 4 || !href) continue;
      const path = href.replace(/^\/ix\?doc=/, "");
      docs.push({
        seq: cells[0],
        description: cells[1],
        document: cells[2].replace(/\s*iXBRL$/i, "").trim(),
        type: cells[3],
        size: Number(cells[4]) || null,
        url: path.startsWith("http") ? path : `https://www.sec.gov${path}`,
      });
    }
  }
  return docs;
}

// ─── XBRL ────────────────────────────────────────────────────────────────────

const NS = String.raw`(?:[\w.-]+:)?`;

/**
 * Contexts of an XBRL instance or inline-XBRL document, with or without the
 * xbrli: prefix: id → { start, end, instant, dims: [{ dimension, member }] }.
 */
export function xbrlContexts(xml) {
  const out = new Map();
  const ctxRe = new RegExp(String.raw`<${NS}context\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/${NS}context\s*>`, "g");
  const perRe = new RegExp(String.raw`<${NS}(startDate|endDate|instant)>\s*([^<\s]+)\s*<`, "g");
  const dimRe = new RegExp(String.raw`<${NS}explicitMember\b[^>]*\bdimension="([^"]+)"[^>]*>\s*([^<\s]+)\s*<`, "g");
  for (const m of xml.matchAll(ctxRe)) {
    const period = {};
    for (const p of m[2].matchAll(perRe)) period[p[1]] = p[2];
    out.set(m[1], {
      start: period.startDate ?? null,
      end: period.endDate ?? period.instant ?? null,
      instant: Boolean(period.instant),
      dims: [...m[2].matchAll(dimRe)].map((d) => ({ dimension: d[1], member: d[2] })),
    });
  }
  return out;
}

/** "wtm:HGGlobalSegmentMember" → "HG Global". */
export function memberLabel(qname) {
  const local = qname.includes(":") ? qname.slice(qname.indexOf(":") + 1) : qname;
  const core = local.replace(/(?:Segment)?Member$/, "") || local;
  return core.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2").trim();
}

const DAY = 86_400_000;

/**
 * Business segments a filing reports for its own year end and, when it shows
 * comparatives, for the prior year end, from contexts on the
 * StatementBusinessSegmentsAxis. A prior-year list that matches the current
 * one while last year's filing showed something else means prior years were
 * recast.
 */
export function segmentMembers(contexts, periodEnd) {
  const byEnd = new Map();
  for (const c of contexts.values()) {
    if (!c.end) continue;
    for (const d of c.dims) {
      if (!/StatementBusinessSegmentsAxis$/.test(d.dimension)) continue;
      if (!byEnd.has(c.end)) byEnd.set(c.end, new Set());
      byEnd.get(c.end).add(d.member);
    }
  }
  const target = Date.parse(periodEnd);
  let priorEnd = null;
  for (const end of byEnd.keys()) {
    const days = (target - Date.parse(end)) / DAY;
    if (days >= 330 && days <= 400 && (!priorEnd || end > priorEnd)) priorEnd = end;
  }
  const list = (end) => [...(byEnd.get(end) ?? [])].sort().map((qname) => ({ qname, label: memberLabel(qname) }));
  return { current: list(periodEnd), priorEnd, prior: priorEnd ? list(priorEnd) : [] };
}

function attrs(s) {
  return Object.fromEntries([...s.matchAll(/([\w:-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
}

/** Facts of one element in an XBRL instance: [{ value, contextRef, unitRef }]. */
export function xbrlFacts(xml, name) {
  const esc = name.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const re = new RegExp(String.raw`<${esc}\b([^>]*?)(?:\/>|>([\s\S]*?)<\/${esc}\s*>)`, "g");
  return [...xml.matchAll(re)].map((m) => {
    const a = attrs(m[1]);
    return { value: m[2] ?? "", contextRef: a.contextRef, unitRef: a.unitRef ?? null };
  });
}

/** Text of an XBRL text fact (often escaped HTML). */
export function factText(value) {
  return decodeEntities(decodeEntities(value).replace(/<[^>]*>/g, " ")).replace(/\s+/g, " ").trim();
}

const PVP_NUMBERS = {
  peoTotalComp: "ecd:PeoTotalCompAmt",
  peoCompActuallyPaid: "ecd:PeoActuallyPaidCompAmt",
  otherNeoAvgTotalComp: "ecd:NonPeoNeoAvgTotalCompAmt",
  otherNeoAvgCompActuallyPaid: "ecd:NonPeoNeoAvgCompActuallyPaidAmt",
  tsr: "ecd:TotalShareholderRtnAmt",
  peerTsr: "ecd:PeerGroupTotalShareholderRtnAmt",
  coSelectedMeasure: "ecd:CoSelectedMeasureAmt",
  netIncome: "us-gaap:NetIncomeLoss",
};

/**
 * The pay-versus-performance disclosure a proxy statement tags in XBRL: the
 * company-selected measure, the "most important" measures list, and per year
 * the CEO's reported and "actually paid" pay, total shareholder return
 * against the peer group, and net income.
 */
export function payVersusPerformance(xml) {
  const contexts = xbrlContexts(xml);
  const texts = (name) => [...new Set(xbrlFacts(xml, name).map((f) => factText(f.value)).filter(Boolean))];
  const years = new Map();
  for (const [key, name] of Object.entries(PVP_NUMBERS)) {
    for (const f of xbrlFacts(xml, name)) {
      const c = contexts.get(f.contextRef);
      const value = Number(f.value.replace(/[,\s]/g, ""));
      if (!c?.end || !Number.isFinite(value)) continue;
      // Net income outside the table (other contexts) is not part of the disclosure.
      if (key === "netIncome" && (c.dims.length || !c.start)) continue;
      const who = c.dims.find((d) => /IndividualAxis$/.test(d.dimension));
      if (c.dims.length && !who) continue;
      if (!years.has(c.end)) years.set(c.end, { periodEnd: c.end });
      const row = years.get(c.end);
      const entry = { who: who ? memberLabel(who.member) : null, value };
      row[key] = row[key] ?? [];
      if (!row[key].some((e) => e.who === entry.who && e.value === entry.value)) row[key].push(entry);
    }
  }
  const measures = xbrlFacts(xml, "ecd:MeasureName")
    .map((f) => ({ name: factText(f.value), member: contexts.get(f.contextRef)?.dims.find((d) => /MeasureAxis$/.test(d.dimension))?.member ?? "" }))
    .filter((m) => m.name)
    .sort((a, b) => a.member.localeCompare(b.member, "en", { numeric: true }))
    .map((m) => m.name);
  const tabular = texts("ecd:TabularListTableTextBlock")[0] ?? null;
  return {
    peoNames: texts("ecd:PeoName"),
    coSelectedMeasureName: texts("ecd:CoSelectedMeasureName")[0] ?? null,
    mostImportantMeasures: [...new Set(measures)],
    tabularListText: tabular ? tabular.slice(0, 2500) : null,
    years: [...years.values()].sort((a, b) => b.periodEnd.localeCompare(a.periodEnd)),
  };
}

// ─── company facts ───────────────────────────────────────────────────────────

const ANNUAL_FORMS = /^(10-K|20-F|40-F)(\/A)?$/;

/** Whether a date falls within a week of the fiscal year end "MMDD" (52/53-week years drift). */
export function nearYearEnd(date, fiscalYearEnd) {
  const t = Date.parse(date);
  const year = Number(date.slice(0, 4));
  const mm = fiscalYearEnd.slice(0, 2);
  const dd = fiscalYearEnd.slice(2, 4);
  return [year - 1, year, year + 1].some((y) => Math.abs(t - Date.parse(`${y}-${mm}-${dd}`)) <= 7 * DAY);
}

/**
 * Annual values from the SEC company-facts file, keyed "taxonomy:Concept"
 * (plus "|unit" when a concept has several units), then by period end. Full
 * years only (350–380 days) or year-end balances; for each period the latest
 * filing wins, so restated figures replace the originals.
 */
export function annualFacts(companyFacts, { fiscalYearEnd, keep = 7 } = {}) {
  const out = {};
  for (const [taxonomy, concepts] of Object.entries(companyFacts?.facts ?? {})) {
    for (const [name, concept] of Object.entries(concepts)) {
      const units = Object.entries(concept.units ?? {});
      for (const [unit, items] of units) {
        const byEnd = new Map();
        for (const it of items) {
          if (!ANNUAL_FORMS.test(it.form ?? "") || !it.end) continue;
          if (it.start) {
            const days = (Date.parse(it.end) - Date.parse(it.start)) / DAY;
            if (days < 350 || days > 380) continue;
          } else if (fiscalYearEnd && !nearYearEnd(it.end, fiscalYearEnd)) {
            continue;
          }
          const prev = byEnd.get(it.end);
          if (!prev) byEnd.set(it.end, { latest: it, first: it });
          else {
            if (it.filed > prev.latest.filed) prev.latest = it;
            if (it.filed < prev.first.filed) prev.first = it;
          }
        }
        if (!byEnd.size) continue;
        const ends = [...byEnd.keys()].sort().slice(-keep);
        const key = units.length > 1 ? `${taxonomy}:${name}|${unit}` : `${taxonomy}:${name}`;
        out[key] = {
          label: concept.label ?? name,
          unit,
          values: Object.fromEntries(
            ends.map((end) => {
              const { latest: it, first } = byEnd.get(end);
              const v = { val: it.val, form: it.form, filed: it.filed, accn: it.accn };
              // A later filing restated the figure, or re-tagged it wrongly in a comparative column: keep both.
              if (first.val !== it.val) v.firstReported = { val: first.val, filed: first.filed, accn: first.accn };
              return [end, v];
            }),
          ),
        };
      }
    }
  }
  return out;
}

function firstSeries(annual, concepts) {
  for (const c of concepts) {
    const hit = Object.keys(annual).find((k) => k === c || k.startsWith(`${c}|`));
    if (hit) return { concept: hit, values: annual[hit].values };
  }
  return null;
}

const KEY_SERIES = {
  revenue: ["us-gaap:Revenues", "us-gaap:RevenueFromContractWithCustomerExcludingAssessedTax", "us-gaap:PremiumsEarnedNet", "ifrs-full:Revenue"],
  netIncome: ["us-gaap:NetIncomeLoss", "us-gaap:ProfitLoss", "ifrs-full:ProfitLossAttributableToOwnersOfParent", "ifrs-full:ProfitLoss"],
  dilutedEps: ["us-gaap:EarningsPerShareDiluted", "ifrs-full:DilutedEarningsLossPerShare"],
  equity: ["us-gaap:StockholdersEquity", "ifrs-full:EquityAttributableToOwnersOfParent"],
  sharesOutstanding: ["us-gaap:CommonStockSharesOutstanding", "dei:EntityCommonStockSharesOutstanding"],
  dividendsPerShare: ["us-gaap:CommonStockDividendsPerShareDeclared", "us-gaap:CommonStockDividendsPerShareCashPaid"],
  buybacks: ["us-gaap:PaymentsForRepurchaseOfCommonStock"],
};

/**
 * A short table of headline figures by year end, each with the concept it
 * came from. Book value per share and return on equity are computed here
 * and say so.
 */
export function keyFigures(annual) {
  const series = Object.fromEntries(Object.entries(KEY_SERIES).map(([k, c]) => [k, firstSeries(annual, c)]));
  const ends = [...new Set(Object.values(series).flatMap((s) => (s ? Object.keys(s.values) : [])))].sort();
  const val = (k, end) => series[k]?.values[end]?.val ?? null;
  const rows = ends.map((end, i) => {
    const row = { periodEnd: end };
    for (const k of Object.keys(KEY_SERIES)) row[k] = val(k, end);
    const first = Object.fromEntries(
      Object.keys(KEY_SERIES)
        .map((k) => [k, series[k]?.values[end]?.firstReported?.val])
        .filter(([, v]) => v !== undefined),
    );
    if (Object.keys(first).length) row.firstReported = first;
    const eq = val("equity", end);
    const sh = val("sharesOutstanding", end);
    row.bookValuePerShare = eq !== null && sh ? Math.round((eq / sh) * 100) / 100 : null;
    const prevEq = i > 0 ? val("equity", ends[i - 1]) : null;
    const ni = val("netIncome", end);
    row.returnOnEquityPct = ni !== null && eq !== null && prevEq !== null && eq + prevEq > 0 ? Math.round((ni / ((eq + prevEq) / 2)) * 1000) / 10 : null;
    return row;
  });
  return {
    sources: Object.fromEntries(Object.entries(series).map(([k, s]) => [k, s?.concept ?? null])),
    computed: {
      bookValuePerShare: "equity ÷ shares outstanding at the year end",
      returnOnEquityPct: "net income ÷ average of opening and closing equity",
    },
    rows,
  };
}

// ─── setbacks the filings record ─────────────────────────────────────────────

export const NOTABLE_8K_ITEMS = {
  "1.03": "Bankruptcy or receivership",
  "1.05": "Material cybersecurity incident",
  "2.05": "Costs of exit or disposal activities",
  "2.06": "Material impairment",
  "3.01": "Notice of delisting or failure to meet a listing rule",
  "4.01": "Change of auditor",
  "4.02": "Earlier financial statements should no longer be relied on (restatement)",
};

const LOSS_IF_NEGATIVE = {
  "us-gaap:NetIncomeLoss": "Net loss",
  "us-gaap:IncomeLossFromDiscontinuedOperationsNetOfTax": "Loss from discontinued operations",
  "us-gaap:IncomeLossFromDiscontinuedOperationsNetOfTaxAttributableToReportingEntity": "Loss from discontinued operations",
};

const CHARGE_IF_POSITIVE = {
  "us-gaap:GoodwillImpairmentLoss": "Goodwill impairment",
  "us-gaap:ImpairmentOfIntangibleAssetsExcludingGoodwill": "Intangible asset impairment",
  "us-gaap:ImpairmentOfIntangibleAssetsIndefinitelivedExcludingGoodwill": "Intangible asset impairment",
  "us-gaap:AssetImpairmentCharges": "Asset impairment",
  "us-gaap:ImpairmentOfLongLivedAssetsHeldForUse": "Long-lived asset impairment",
  "us-gaap:ImpairmentOfLongLivedAssetsToBeDisposedOf": "Impairment of assets to be disposed of",
  "us-gaap:RestructuringCharges": "Restructuring charges",
  "us-gaap:LiabilityForClaimsAndClaimsAdjustmentExpenseIncurredClaimsPriorYears": "Adverse development on prior years' claims (reserves strengthened)",
};

/**
 * Setbacks a company's own filings record: notable 8-K items, losses,
 * impairments, restructuring, adverse reserve development, dividend cuts and
 * dilution. These are facts to check the letter against, not a verdict.
 */
export function recordedSetbacks({ events = [], annual = {} }) {
  const out = [];
  for (const e of events) {
    for (const item of e.items ?? []) {
      if (NOTABLE_8K_ITEMS[item]) out.push({ source: "8-K", date: e.filed, item, what: NOTABLE_8K_ITEMS[item], url: e.indexUrl });
    }
  }
  const scan = (map, test) => {
    for (const [concept, what] of Object.entries(map)) {
      for (const [end, v] of Object.entries(annual[concept]?.values ?? {})) {
        if (test(v.val)) out.push({ source: "XBRL", date: end, concept, what, value: v.val, accn: v.accn });
      }
    }
  };
  scan(LOSS_IF_NEGATIVE, (v) => v < 0);
  scan(CHARGE_IF_POSITIVE, (v) => v > 0);
  const steps = (concept, test, what) => {
    const s = firstSeries(annual, [concept]);
    if (!s) return;
    const ends = Object.keys(s.values).sort();
    for (let i = 1; i < ends.length; i++) {
      const before = s.values[ends[i - 1]].val;
      const after = s.values[ends[i]].val;
      if (test(before, after)) out.push({ source: "XBRL", date: ends[i], concept: s.concept, what, value: after, previous: before, accn: s.values[ends[i]].accn });
    }
  };
  // A goodwill impairment larger than the goodwill on the books at the start of the year is a mis-tagged figure.
  const goodwill = firstSeries(annual, ["us-gaap:Goodwill"]);
  for (const s of out) {
    if (s.concept !== "us-gaap:GoodwillImpairmentLoss" || !goodwill) continue;
    const before = Object.keys(goodwill.values).filter((end) => end < s.date).sort().pop();
    const opening = before ? goodwill.values[before].val : null;
    if (opening !== null && s.value > opening * 1.01) {
      s.what += ` larger than the goodwill on the books at ${before} (${opening}), so the tag is probably wrong: check the 10-K`;
    }
  }
  steps("us-gaap:CommonStockDividendsPerShareDeclared", (a, b) => a > 0 && b < a * 0.995, "Dividend per share lower than the year before");
  steps("us-gaap:CommonStockSharesOutstanding", (a, b) => a > 0 && b > a * 1.05, "Shares outstanding up more than 5% in a year");
  return out.sort((a, b) => b.date.localeCompare(a.date));
}

// ─── quote checking ──────────────────────────────────────────────────────────

/** Lower case, NFKC, plain quotes and dashes, no soft hyphens, words re-joined across line breaks. */
export function normalizeLoose(s) {
  return fixC1(s)
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\u200b-\u200f\u2060\ufeff\u00ad]/g, "")
    .replace(/[‘’‚′`´]/g, "'")
    .replace(/[“”„″]/g, '"')
    .replace(/[‐‑‒–—−]/g, "-")
    .replace(/(\w)-\s*\n\s*(\w)/g, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Letters and digits only, with a map back to offsets in the original text.
 * NFKC can change lengths, so it walks the original one code point at a time.
 */
function alnumIndex(s) {
  const parts = [];
  const map = [];
  let offset = 0;
  for (const ch of s) {
    for (const c of fixC1(ch).normalize("NFKC").toLowerCase()) {
      if ((c >= "a" && c <= "z") || (c >= "0" && c <= "9")) {
        parts.push(c);
        map.push(offset);
      }
    }
    offset += ch.length;
  }
  return { chars: parts.join(""), map };
}

/** A document made ready for many quote checks. */
export function prepareText(text) {
  return { text, loose: normalizeLoose(text), ...alnumIndex(text) };
}

/** Fewest edits that turn `pattern` into some substring of `text` (Sellers). */
function bestSubstringDistance(pattern, text) {
  let prev = new Array(text.length + 1).fill(0);
  let cur = new Array(text.length + 1);
  for (let i = 1; i <= pattern.length; i++) {
    cur[0] = i;
    for (let j = 1; j <= text.length; j++) {
      const cost = pattern[i - 1] === text[j - 1] ? 0 : 1;
      cur[j] = Math.min(prev[j - 1] + cost, prev[j] + 1, cur[j - 1] + 1);
    }
    [prev, cur] = [cur, prev];
  }
  let best = Infinity;
  let at = -1;
  for (let j = 0; j <= text.length; j++) if (prev[j] < best) [best, at] = [prev[j], j];
  return { distance: best, end: at };
}

/** 1-based page of an offset in text whose pages are separated by \f. */
export function pageAt(text, offset) {
  let page = 1;
  for (let i = text.indexOf("\f"); i !== -1 && i < offset; i = text.indexOf("\f", i + 1)) page++;
  return page;
}

/**
 * Whether `quote` appears in `text`: exactly once spacing, case, quote marks
 * and dashes are evened out; else letters and digits alone; else with a few
 * edits (at most 3% of the quote), which absorbs glyphs a PDF exported
 * wrongly but not a reworded sentence. Returns the mode and the page.
 */
export function findQuote(doc, quote, { maxEditRatio = 0.03 } = {}) {
  const { text, loose: hay, chars, map } = typeof doc === "string" ? prepareText(doc) : doc;
  const loose = normalizeLoose(quote);
  const q = alnumIndex(quote).chars;
  if (loose.length < 12 || q.length < 10) return { found: false, reason: "quote too short to check" };
  const direct = chars.indexOf(q);
  const exact = hay.includes(loose);
  if (direct >= 0) return { found: true, mode: exact ? "exact" : "letters-and-digits", edits: 0, page: pageAt(text, map[direct]) };
  if (q.length < 30) return exact ? { found: true, mode: "exact", edits: 0, page: null } : { found: false, reason: "not in the document" };
  const k = Math.max(2, Math.floor(q.length * maxEditRatio));
  // With at most k edits, one of k + 1 pieces of the quote must appear unchanged.
  const pieceLen = Math.floor(q.length / (k + 1));
  let best = { distance: Infinity, start: -1 };
  for (let p = 0; p <= k; p++) {
    const piece = q.slice(p * pieceLen, p * pieceLen + pieceLen);
    let hits = 0;
    for (let at = chars.indexOf(piece); at !== -1 && hits < 50; at = chars.indexOf(piece, at + 1), hits++) {
      const start = Math.max(0, at - p * pieceLen - k);
      const window = chars.slice(start, at - p * pieceLen + q.length + k);
      const { distance, end } = bestSubstringDistance(q, window);
      if (distance < best.distance) best = { distance, start: Math.max(start, start + end - q.length) };
    }
  }
  const page = best.distance <= k ? pageAt(text, map[best.start] ?? 0) : null;
  // A quote can match in full only after accents are normalised; it is exact, and the search above found its page.
  if (exact) return { found: true, mode: "exact", edits: 0, page };
  if (best.distance <= k) return { found: true, mode: "approximate", edits: best.distance, page };
  return { found: false, reason: "not in the document" };
}

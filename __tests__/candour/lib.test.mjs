import { describe, expect, it } from "vitest";

import {
  annualFacts,
  cleanPdfText,
  findLetter,
  findQuote,
  garbledPage,
  htmlToText,
  keyFigures,
  memberLabel,
  nearYearEnd,
  pageRanges,
  parseFilingIndex,
  payVersusPerformance,
  recordedSetbacks,
  repairShiftedGlyphs,
  segmentMembers,
  shiftedGlyphOffset,
  xbrlContexts,
} from "../../scripts/candour/lib.mjs";

const PROSE =
  "Book value per share grew 25% this year, and we returned capital to shareholders when the shares traded below our estimate of intrinsic value. ";

describe("htmlToText", () => {
  it("drops the hidden XBRL header and scripts, decodes entities and keeps table cells apart", () => {
    const html = `<html><head><title>x</title></head><body>
      <div style="display:none"><ix:header><ix:resources>hidden facts</ix:resources></ix:header></div>
      <script>var x = 1;</script>
      <p>Dear Fellow Shareholders&#58; it was a &#147;good&#148; year &amp; we&rsquo;re pleased.</p>
      <table><tr><td>Net income</td><td>$</td><td>1,106.4</td></tr></table>
      <hr style="page-break-after:always"/>
      <p>Page two.</p></body></html>`;
    const text = htmlToText(html);
    expect(text).not.toContain("hidden facts");
    expect(text).not.toContain("var x");
    expect(text).toContain("Dear Fellow Shareholders: it was a “good” year & we’re pleased.");
    expect(text).toContain("Net income | $ | 1,106.4");
    expect(text.split("\f")).toHaveLength(2);
    expect(text.split("\f")[1]).toContain("Page two.");
  });

  it("starts a page before break-before elements, in either CSS spelling", () => {
    const html = `<div><p>Cover</p></div>
      <div style="break-before: page; margin-top: 6pt">Dear Fellow Shareholders:</div>
      <div style="page-break-before:always"><p>Contents</p></div>
      <div style="page-break-inside:avoid; break-after:avoid">Same page</div>`;
    const pages = htmlToText(html).split("\f");
    expect(pages).toHaveLength(3);
    expect(pages[1]).toContain("Dear Fellow Shareholders:");
    expect(pages[2]).toContain("Contents");
    expect(pages[2]).toContain("Same page");
  });

  it("ends the page after a whole page wrapped in a break-after element", () => {
    const html = `<div style="page-break-after: always"><div><p>Page one</p></div><p>still one</p></div>
      <div style="break-after: page"><p>Page two</p></div><p>Page three</p>`;
    const pages = htmlToText(html).split("\f");
    expect(pages).toHaveLength(3);
    expect(pages[0]).toContain("still one");
    expect(pages[1]).toContain("Page two");
    expect(pages[2]).toContain("Page three");
  });
});

describe("parseFilingIndex", () => {
  it("lists documents with absolute links, unwrapping the inline-XBRL viewer", () => {
    const html = `<table class="tableFile" summary="Document Format Files">
      <tr><th>Seq</th><th>Description</th><th>Document</th><th>Type</th><th>Size</th></tr>
      <tr><td>1</td><td>10-K</td><td><a href="/ix?doc=/Archives/edgar/data/1/000000000126000001/a-20251231.htm">a-20251231.htm</a> &nbsp;iXBRL</td><td>10-K</td><td>7372998</td></tr>
      <tr><td>52</td><td>EXTRACTED XBRL INSTANCE DOCUMENT</td><td><a href="/Archives/edgar/data/1/000000000126000001/a_htm.xml">a_htm.xml</a></td><td>XML</td><td>202636</td></tr>
    </table>`;
    expect(parseFilingIndex(html)).toEqual([
      { seq: "1", description: "10-K", document: "a-20251231.htm", type: "10-K", size: 7372998, url: "https://www.sec.gov/Archives/edgar/data/1/000000000126000001/a-20251231.htm" },
      { seq: "52", description: "EXTRACTED XBRL INSTANCE DOCUMENT", document: "a_htm.xml", type: "XML", size: 202636, url: "https://www.sec.gov/Archives/edgar/data/1/000000000126000001/a_htm.xml" },
    ]);
  });
});

describe("XBRL segments", () => {
  const ctx = (id, end, member, prefix = "xbrli:") =>
    `<${prefix}context id="${id}"><${prefix}entity><${prefix}identifier scheme="x">1</${prefix}identifier>` +
    (member ? `<${prefix}segment><xbrldi:explicitMember dimension="us-gaap:StatementBusinessSegmentsAxis">${member}</xbrldi:explicitMember></${prefix}segment>` : "") +
    `</${prefix}entity><${prefix}period><${prefix}startDate>${end.slice(0, 4)}-01-01</${prefix}startDate><${prefix}endDate>${end}</${prefix}endDate></${prefix}period></${prefix}context>`;

  it("reads contexts with or without the xbrli prefix and lists this year's and last year's segments", () => {
    const xml =
      ctx("c1", "2025-12-31", "wtm:HGGlobalSegmentMember") +
      ctx("c2", "2025-12-31", "wtm:KuduMember", "") +
      ctx("c3", "2024-12-31", "wtm:BAMSegmentMember") +
      ctx("c4", "2025-12-31", null);
    const contexts = xbrlContexts(xml);
    expect(contexts.size).toBe(4);
    expect(contexts.get("c4")).toEqual({ start: "2025-01-01", end: "2025-12-31", instant: false, dims: [] });
    const seg = segmentMembers(contexts, "2025-12-31");
    expect(seg.current.map((m) => m.label)).toEqual(["HG Global", "Kudu"]);
    expect(seg.priorEnd).toBe("2024-12-31");
    expect(seg.prior.map((m) => m.label)).toEqual(["BAM"]);
  });

  it("turns member names into labels", () => {
    expect(memberLabel("wtm:ArkInsuranceHoldingsLimitedWMOutriggerReSegmentMember")).toBe("Ark Insurance Holdings Limited WM Outrigger Re");
    expect(memberLabel("esnt:MortgageInsuranceMember")).toBe("Mortgage Insurance");
  });
});

describe("payVersusPerformance", () => {
  it("reads the company-selected measure, the measures list and the table by year", () => {
    const c = (id, end, dims = "") =>
      `<context id="${id}"><entity><identifier scheme="x">1</identifier>${dims ? `<segment>${dims}</segment>` : ""}</entity><period><startDate>${end.slice(0, 4)}-01-01</startDate><endDate>${end}</endDate></period></context>`;
    const m = (n) => `<xbrldi:explicitMember dimension="ecd:MeasureAxis">ecd:Measure${n}Member</xbrldi:explicitMember>`;
    const xml = [
      c("c0", "2025-12-31"),
      c("c1", "2024-12-31"),
      c("m1", "2025-12-31", m(1)),
      c("m2", "2025-12-31", m(2)),
      c("adj", "2025-12-31", `<xbrldi:explicitMember dimension="ecd:AdjToCompAxis">x:EquityMember</xbrldi:explicitMember>`),
      `<ecd:CoSelectedMeasureName contextRef="c0">Growth in book value per share</ecd:CoSelectedMeasureName>`,
      `<ecd:MeasureName contextRef="m2">Return on equity</ecd:MeasureName>`,
      `<ecd:MeasureName contextRef="m1">Growth in book value per share</ecd:MeasureName>`,
      `<ecd:PeoName contextRef="c0">Mr. Smith</ecd:PeoName>`,
      `<ecd:PeoTotalCompAmt contextRef="c0" unitRef="usd" decimals="0">8064309</ecd:PeoTotalCompAmt>`,
      `<ecd:PeoTotalCompAmt contextRef="c0" unitRef="usd" decimals="0">8064309</ecd:PeoTotalCompAmt>`,
      `<ecd:PeoTotalCompAmt contextRef="c1" unitRef="usd" decimals="0">7422958</ecd:PeoTotalCompAmt>`,
      `<ecd:PeoTotalCompAmt contextRef="adj" unitRef="usd" decimals="0">-1</ecd:PeoTotalCompAmt>`,
      `<ecd:TotalShareholderRtnAmt contextRef="c0" unitRef="usd" decimals="2">208.42</ecd:TotalShareholderRtnAmt>`,
      `<us-gaap:NetIncomeLoss contextRef="c0" unitRef="usd" decimals="-5">1106400000</us-gaap:NetIncomeLoss>`,
    ].join("\n");
    const pvp = payVersusPerformance(xml);
    expect(pvp.coSelectedMeasureName).toBe("Growth in book value per share");
    expect(pvp.mostImportantMeasures).toEqual(["Growth in book value per share", "Return on equity"]);
    expect(pvp.peoNames).toEqual(["Mr. Smith"]);
    expect(pvp.years.map((y) => y.periodEnd)).toEqual(["2025-12-31", "2024-12-31"]);
    expect(pvp.years[0].peoTotalComp).toEqual([{ who: null, value: 8064309 }]);
    expect(pvp.years[0].tsr).toEqual([{ who: null, value: 208.42 }]);
    expect(pvp.years[0].netIncome).toEqual([{ who: null, value: 1106400000 }]);
  });
});

describe("company facts", () => {
  const cf = {
    facts: {
      "us-gaap": {
        NetIncomeLoss: {
          label: "Net Income (Loss)",
          units: {
            USD: [
              { start: "2024-01-01", end: "2024-12-31", val: 100, form: "10-K", filed: "2025-02-20", accn: "a" },
              { start: "2024-01-01", end: "2024-12-31", val: 90, form: "10-K", filed: "2026-02-20", accn: "b" },
              { start: "2025-01-01", end: "2025-12-31", val: -50, form: "10-K", filed: "2026-02-20", accn: "b" },
              { start: "2025-10-01", end: "2025-12-31", val: 7, form: "10-K", filed: "2026-02-20", accn: "b" },
              { start: "2025-01-01", end: "2025-06-30", val: 3, form: "10-Q", filed: "2025-08-01", accn: "q" },
            ],
          },
        },
        StockholdersEquity: {
          label: "Equity",
          units: {
            USD: [
              { end: "2024-12-31", val: 1000, form: "10-K", filed: "2026-02-20", accn: "b" },
              { end: "2025-12-31", val: 1100, form: "10-K", filed: "2026-02-20", accn: "b" },
              { end: "2025-03-31", val: 1050, form: "10-K", filed: "2026-02-20", accn: "b" },
            ],
          },
        },
        CommonStockSharesOutstanding: {
          label: "Shares",
          units: { shares: [{ end: "2025-12-31", val: 100, form: "10-K", filed: "2026-02-20", accn: "b" }] },
        },
        GoodwillImpairmentLoss: {
          label: "Goodwill impairment",
          units: { USD: [{ start: "2025-01-01", end: "2025-12-31", val: 25, form: "10-K", filed: "2026-02-20", accn: "b" }] },
        },
        CommonStockDividendsPerShareDeclared: {
          label: "Dividends per share",
          units: {
            "USD/shares": [
              { start: "2024-01-01", end: "2024-12-31", val: 1.0, form: "10-K", filed: "2026-02-20", accn: "b" },
              { start: "2025-01-01", end: "2025-12-31", val: 0.5, form: "10-K", filed: "2026-02-20", accn: "b" },
            ],
          },
        },
      },
    },
  };
  const annual = annualFacts(cf, { fiscalYearEnd: "1231" });

  it("keeps full years and year-end balances, with restated figures replacing the originals, which are kept as first reported", () => {
    expect(annual["us-gaap:NetIncomeLoss"].values).toEqual({
      "2024-12-31": { val: 90, form: "10-K", filed: "2026-02-20", accn: "b", firstReported: { val: 100, filed: "2025-02-20", accn: "a" } },
      "2025-12-31": { val: -50, form: "10-K", filed: "2026-02-20", accn: "b" },
    });
    expect(Object.keys(annual["us-gaap:StockholdersEquity"].values)).toEqual(["2024-12-31", "2025-12-31"]);
  });

  it("computes book value per share and return on equity, and says how", () => {
    const k = keyFigures(annual);
    const last = k.rows.at(-1);
    expect(last.bookValuePerShare).toBe(11);
    expect(last.returnOnEquityPct).toBe(-4.8);
    expect(k.sources.netIncome).toBe("us-gaap:NetIncomeLoss");
    expect(k.computed.bookValuePerShare).toMatch(/equity/);
    expect(k.rows[0].firstReported).toEqual({ netIncome: 100 });
    expect(last.firstReported).toBeUndefined();
  });

  it("flags a goodwill impairment larger than the goodwill left on the books as a probable mis-tag", () => {
    const tagged = {
      "us-gaap:Goodwill": { values: { "2022-12-31": { val: 0, accn: "x" } } },
      "us-gaap:GoodwillImpairmentLoss": { values: { "2023-12-31": { val: 92000000, accn: "y" } } },
    };
    const [s] = recordedSetbacks({ annual: tagged });
    expect(s.what).toMatch(/^Goodwill impairment larger than the goodwill on the books at 2022-12-31 \(0\), so the tag is probably wrong/);
  });

  it("lists the setbacks the filings record", () => {
    const setbacks = recordedSetbacks({
      events: [{ filed: "2025-05-01", items: ["4.02", "9.01"], indexUrl: "https://www.sec.gov/x" }],
      annual,
    });
    expect(setbacks.map((s) => s.what)).toEqual([
      "Net loss",
      "Goodwill impairment",
      "Dividend per share lower than the year before",
      "Earlier financial statements should no longer be relied on (restatement)",
    ]);
  });

  it("treats a 52/53-week year end as the year end", () => {
    expect(nearYearEnd("2025-02-01", "0131")).toBe(true);
    expect(nearYearEnd("2025-12-28", "0102")).toBe(true);
    expect(nearYearEnd("2025-06-30", "1231")).toBe(false);
  });
});

describe("findQuote", () => {
  const text = `${PROSE.repeat(3)}\f“Why in the world did you agree to follow that guy as CEO?” To which I answer, I love a good chal-\nlenge! ${PROSE}`;

  it("finds a quote despite curly quotes, spacing and a word broken across lines, and gives its page", () => {
    expect(findQuote(text, '"Why in the world did you agree to follow that guy as CEO?"')).toMatchObject({ found: true, mode: "exact", page: 2 });
    expect(findQuote(text, "To which I answer, I love a good challenge!")).toMatchObject({ found: true, page: 2 });
  });

  it("absorbs a glyph error from a PDF but not a reworded sentence", () => {
    const pdf = text.replace("agree to follow", "agree to Äollow");
    expect(findQuote(pdf, "Why in the world did you agree to follow that guy as CEO?")).toMatchObject({ found: true, mode: "approximate", edits: 1 });
    expect(findQuote(text, "Why on earth did you agree to succeed that man as chief executive?")).toMatchObject({ found: false });
    expect(findQuote(text, "grew 25%")).toMatchObject({ found: false, reason: "quote too short to check" });
  });
});

describe("PDF text repairs", () => {
  it("turns Windows-1252 control characters into quotes and dashes", () => {
    expect(cleanPdfText("Manning\u0092s letter \u0097 \u0093plain\u0094")).toBe("Manning’s letter — “plain”");
  });

  it("repairs fi and fl glyphs only when the document shows the tell-tale words", () => {
    expect(cleanPdfText("the Ärst Änancial year and its cash Åow")).toBe("the first financial year and its cash flow");
    expect(cleanPdfText("Ärzte in Österreich")).toBe("Ärzte in Österreich");
  });

  it("undoes fonts that write glyph numbers instead of letters", () => {
    const shifted = ":KLWH\x030RXQWDLQV\x03,QVXUDQFH\x03*URXS\x0f\x03/WG\x11".repeat(8);
    const offset = shiftedGlyphOffset(shifted);
    expect(offset).toBe(29);
    expect(repairShiftedGlyphs(shifted, offset).slice(0, 37)).toBe("White Mountains Insurance Group, Ltd.");
    expect(repairShiftedGlyphs("Plain words stay as they are.", offset)).toBe("Plain words stay as they are.");
  });

  it("tells garbled pages from prose and from tables of figures", () => {
    expect(garbledPage(PROSE.repeat(3))).toBe(false);
    expect(garbledPage("Net investment income | 1,234 | 1,100\nTotal revenues | 5,678 | 5,001\n".repeat(10))).toBe(false);
    expect(garbledPage("^HZ VUL VM [OL ILZ[ `LHYZ VU YLJVYK H[ >OP[L 4V\\U[HPUZ ".repeat(6))).toBe(true);
  });

  it("tells glyphs that came out as digits and symbols from figures, leaders and spaced-out titles", () => {
    // From a 2022 annual report whose fonts map letters to digits and punctuation.
    expect(garbledPage("0 1 2 3 4 1 5 6 4 5 7 8 3 ÿ 7 8 ÿ 42 ÿ 3 52 ÿ 7ÿ 1 5 33 ÿ 5 8 3 1 ! 2 ÿ 8 \" 2 1 ÿ ÿ 3 5 8 # ! 2 ÿ $ 7 ! 5 6 % & ".repeat(3))).toBe(true);
    // A reinsurance tower, a table with dot leaders and a letter-spaced cover stay readable.
    expect(garbledPage("Millions $1,625.82M Layer 6 FL/SE 100% of $145M xs $765M 1@100% $1,480.82M $1,415.82M Layer 5 FL/SE 100% of $155M xs $610M ".repeat(3))).toBe(false);
    expect(garbledPage("Gross RIF by State CA . . . . . . . . . . . . . . . . 12.4% 12.8% FL . . . . . . . . . . . . . . . . 7.1% 7.4% ".repeat(3))).toBe(false);
    expect(garbledPage("A M E R I C A N C O A S T A L I N S U R A N C E C O R P O R A T I O N 2 0 2 3 A N N U A L R E P O R T ".repeat(2))).toBe(false);
  });

  it("catches a page that reads well except for the lines set in a font without a character map", () => {
    // Lines of a 2025 shareholder letter: most came out fine, one in six did not.
    const good = "During 2025, American Coastal continued to demonstrate that we are a unique, high-performing specialty underwriter";
    const bad = ["8œi ›£ [Ì Ƃ 3 ˆÃ Õ ̃}iÀÜÀˆÌˆ ̃} «ÀœwÌ[iˆˆÌÞ° Ƃ“iÀˆs[ ̃ œ[ÃÌ[ 3 ̃ÃÕÀ[ ̃si œ“«[ ̃Þ", "ad chrsqhatsdc dpt`kkx `lnmf ntq dloknxddr+ dwbktchmf ntq m`ldc dwdbtshud neƂbdqr+ hm sgd"];
    const page = [good, good, bad[0], good, good, good, good, bad[1], good, good, good, good].join("\n");
    expect(garbledPage(page)).toBe(true);
    // Letters swapped for ASCII symbols, from another 2025 letter, are caught too.
    const shifted = "highFquzlity ~zrnings z|ross mzrk~t |y|l~sG and to our shzr~hol}~rsG";
    expect(garbledPage([good, shifted, good, good, good, good, shifted, good, good, good, good, good].join("\n"))).toBe(true);
    // One odd line, accented names or short labels whose letters pair unusually do not make a page garbled.
    expect(garbledPage([good, good, bad[0], good, good, good, good, good, good, good, good, good].join("\n"))).toBe(false);
    expect(garbledPage(Array(12).fill("PassportCard/DavidShield | 170.0 | 5.7 | Société Générale and Zürich Re | 150.0").join("\n"))).toBe(false);
  });

  it("writes page lists as ranges", () => {
    expect(pageRanges([3, 4, 5, 9, 11, 12])).toBe("3-5, 9, 11-12");
  });
});

describe("findLetter", () => {
  it("runs from the salutation to the sign-off", () => {
    const pages = ["Annual report 2025", `Dear Fellow Shareholders: ${PROSE}`, PROSE, `${PROSE} Respectfully submitted, Jane Doe`, "Operating principles"];
    expect(findLetter(pages.join("\f"))).toEqual({ startPage: 2, endPage: 4, endFound: true });
  });

  it("stops at the Form 10-K cover when there is no sign-off", () => {
    const pages = [`A LETTER TO SHAREHOLDERS\n${PROSE}`, PROSE, "UNITED STATES SECURITIES AND EXCHANGE COMMISSION FORM 10-K ANNUAL REPORT", PROSE, PROSE];
    expect(findLetter(pages.join("\f"))).toEqual({ startPage: 1, endPage: 2, endFound: false });
  });

  it("finds nothing in a bare 10-K", () => {
    expect(findLetter(["UNITED STATES SECURITIES AND EXCHANGE COMMISSION FORM 10-K", PROSE].join("\f"))).toBeNull();
  });

  it("takes headings only on a line of their own, not the same words in running text", () => {
    const riskFactor = "toward products and geographies that maximize long-term returns to our shareholders, and we may not achieve the return\nto our shareholders, partners and policyholders that we expect from our investments in technology and new markets.";
    expect(findLetter(["UNITED STATES SECURITIES AND EXCHANGE COMMISSION FORM 10-K", riskFactor, "see the letter to shareholders on page 3"].join("\f"))).toBeNull();
    expect(findLetter(["Annual report", `TO OUR SHAREHOLDERS:\n${PROSE}\nSincerely,`].join("\f"))).toEqual({ startPage: 2, endPage: 2, endFound: true });
    expect(findLetter([`To the Shareholders of Example Holdings, Inc.:\n${PROSE}\nSincerely,`].join("\f"))).toEqual({ startPage: 1, endPage: 1, endFound: true });
  });
});

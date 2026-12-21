import { describe, expect, it } from "vitest";

import { candourLabel, documentLabel, verificationText } from "@/lib/candour/display";
import { summarizeCandour, type CandourSummary } from "@/lib/candour/summary";
import type { CandourAssessment } from "@/lib/candour/schema";
import { makeTranslator } from "@/lib/i18n/translate";

const en = makeTranslator("en");
const fr = makeTranslator("fr");

const covered: CandourSummary = {
  coverage: "SEC_FILINGS",
  ticker: "XYZ",
  company: "XYZ Corp",
  assessedAt: "2026-12-21",
  verdicts: {
    letter: "YES",
    mistakes: "PARTLY",
    promises: "NO",
    consistency: "NOT_ENOUGH_EVIDENCE",
    pay: "YES",
    business: "PARTLY",
  },
};

const verification = { checkedAt: "2026-12-21", packBuiltAt: null, quotes: 41, exact: 37, approximate: 0, ocr: 4, unchecked: 0, facts: 3 };

describe("candourLabel", () => {
  it("names each question with its own verdict, in question order, and adds nothing up", () => {
    expect(candourLabel(covered, en)).toBe(
      "Management candour. Shareholder letter: Yes · Mistakes named: Partly · Promises kept: No · " +
        "Consistent measures: Not enough evidence · Pay and perks: Yes · Business explained: Partly",
    );
    expect(candourLabel(covered, fr)).toBe(
      "Franchise de la direction. Lettre aux actionnaires: Oui · Erreurs reconnues: En partie · Promesses tenues: Non · " +
        "Indicateurs constants: Pas assez de preuves · Rémunération et avantages: Oui · Activité expliquée: En partie",
    );
  });

  it("says why a company is not covered", () => {
    const notCovered: CandourSummary = { coverage: "NOT_COVERED", ticker: "ABC.L", company: "ABC plc", assessedAt: "2026-12-21" };
    expect(candourLabel(notCovered, en)).toMatch(/not covered.*does not file with the SEC/);
  });
});

describe("verificationText", () => {
  it("counts the quotes by how they were matched, leaving out the empty kinds", () => {
    expect(verificationText(verification, en)).toBe(
      "41 quotes checked against the filings: 37 word for word, 4 on pages read by OCR. 3 figures matched against the company's XBRL data.",
    );
    expect(verificationText(verification, fr)).toBe(
      "41 citations vérifiées dans les documents : 37 mot pour mot, 4 sur des pages lues par OCR. 3 chiffres concordent avec les données XBRL de la société.",
    );
  });

  it("uses the singular for one, and says nothing of figures when none was cited", () => {
    const one = { ...verification, quotes: 1, exact: 0, ocr: 0, unchecked: 1, facts: 0 };
    expect(verificationText(one, en)).toBe("1 quote checked against the filing: 1 from pages that could not be machine-checked.");
    expect(verificationText({ ...verification, facts: 1 }, en)).toMatch(/ 1 figure matched against/);
  });
});

describe("documentLabel", () => {
  const day = (ymd: string) => `<${ymd}>`;
  it("adds the filing date to the title", () => {
    expect(documentLabel({ title: "Annual report to shareholders for fiscal 2025 (ARS)", filed: "2026-03-26" }, day)).toBe(
      "Annual report to shareholders for fiscal 2025 (ARS) · <2026-03-26>",
    );
  });
  it("does not repeat a date the title already gives", () => {
    expect(documentLabel({ title: "Proxy statement filed 2026-03-26 (DEF 14A)", filed: "2026-03-26" }, day)).toBe(
      "Proxy statement filed 2026-03-26 (DEF 14A)",
    );
    expect(documentLabel({ title: "Results release", filed: null }, day)).toBe("Results release");
  });
});

describe("summarizeCandour", () => {
  it("keeps only the six verdicts of a covered assessment", () => {
    const answer = { verdict: "YES" as const, summary: "s", evidence: [] };
    const a = {
      schemaVersion: 1,
      ticker: "XYZ",
      company: "XYZ Corp",
      coverage: "SEC_FILINGS",
      assessedAt: "2026-12-21",
      headline: "h",
      answers: { letter: answer, mistakes: answer, promises: answer, consistency: answer, pay: answer, business: answer },
      promiseChecks: [],
      business: { howItMakesMoney: ["a", "b", "c"], toUnderstand: [] },
      documents: [],
      verification,
    } as unknown as CandourAssessment;
    expect(summarizeCandour(a)).toEqual({
      coverage: "SEC_FILINGS",
      ticker: "XYZ",
      company: "XYZ Corp",
      assessedAt: "2026-12-21",
      verdicts: { letter: "YES", mistakes: "YES", promises: "YES", consistency: "YES", pay: "YES", business: "YES" },
    });
  });
});

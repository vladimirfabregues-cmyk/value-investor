import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

import {
  checkFigureText,
  checkNoteText,
  checkPeriodText,
  checksByPass,
  flaggedChecks,
  formatCheckValue,
  isShortRecord,
  summarizeChecklist,
} from "@/lib/checklist/display";
import { CHECK_ORDER, evaluateChecklist } from "@/lib/checklist/evaluate";
import { CHECKLIST_FILTERS, isChecklistFilter, isProfileFilter, PROFILE_FILTERS } from "@/lib/checklist/filters";
import type { CheckResult } from "@/lib/checklist/types";
import { lookup, makeTranslator } from "@/lib/i18n/translate";
import { translations } from "@/lib/i18n/translations";
import { context, qualityYears } from "./fixtures";

const en = makeTranslator("en");
const fr = makeTranslator("fr");
const check = (over: Partial<CheckResult> & Pick<CheckResult, "id">): CheckResult => ({ pass: 2, status: "pass", ...over });
const row = (over: Partial<Parameters<typeof summarizeChecklist>[0]> = {}) => ({
  checklistOutcome: "PASS",
  checklistPassed: 17,
  checklistAssessed: 18,
  checklistReason: null,
  checklistYears: 10,
  checklistSource: "SEC",
  ...over,
});

describe("formatCheckValue", () => {
  it("adds each unit, and a sign to rates of change", () => {
    expect(formatCheckValue(check({ id: "capital_intensity", value: 22, unit: "pct" }), en, "en")).toBe("22%");
    expect(formatCheckValue(check({ id: "share_count", value: 1.2, unit: "pct" }), en, "en")).toBe("+1.2%");
    expect(formatCheckValue(check({ id: "share_count", value: -2.5, unit: "pct" }), en, "en")).toBe("-2.5%");
    expect(formatCheckValue(check({ id: "cash_conversion", value: 1.25, unit: "x" }), en, "en")).toBe("1.25×");
    expect(formatCheckValue(check({ id: "debt_load", value: 1.2, unit: "years" }), en, "en")).toBe("1.2 years");
    expect(formatCheckValue(check({ id: "loss_years", value: 2, unit: "count", outOf: 10 }), en, "en")).toBe("2");
    expect(formatCheckValue(check({ id: "working_capital", value: 2.1, unit: "pct" }), en, "en")).toBe("+2.1 pts");
    expect(formatCheckValue(check({ id: "debt_load", note: "net_cash" }), en, "en")).toBeNull();
  });

  it("follows French number typography", () => {
    expect(formatCheckValue(check({ id: "capital_intensity", value: 12.5, unit: "pct" }), fr, "fr")).toBe("12,5 %");
    expect(formatCheckValue(check({ id: "debt_load", value: 1.5, unit: "years" }), fr, "fr")).toBe("1,5 ans");
  });
});

describe("check wording", () => {
  it("names the measure the engine used", () => {
    const roe = check({ id: "returns_on_capital", value: 14.2, unit: "pct", note: "roe", figures: { min: 9.1, max: 18 } });
    expect(checkFigureText(roe, en, "en")).toBe("Median return on equity (ROE): 14.2% (low 9.1%, high 18%)");
    const payouts = check({ id: "payouts_covered", value: 85, unit: "pct", note: "vs_earnings" });
    expect(checkFigureText(payouts, en, "en")).toBe("Dividends + buybacks ÷ net income: 85%");
    expect(checkNoteText(payouts, en)).toBeNull();
    const wc = check({ id: "working_capital", value: 4, unit: "pct", note: "with_inventory" });
    expect(checkFigureText(wc, fr, "fr")).toBe("Croissance des créances clients et stocks moins croissance du chiffre d'affaires : +4 pts par an");
  });

  it("explains missing data rather than leaving it blank", () => {
    expect(checkNoteText(check({ id: "debt_load", status: "insufficient" }), en)).toBe("Not enough reported figures.");
    expect(checkNoteText(check({ id: "retained_earnings", status: "insufficient", note: "short_record" }), en)).toBe(
      "Needs at least five annual reports.",
    );
    expect(checkNoteText(check({ id: "sales_trend", status: "fail", severity: "minor", note: "short_record" }), en)).toMatch(/^Short record/);
    expect(checkNoteText(check({ id: "debt_load", status: "na", note: "bank" }), en)).toBe("Does not apply to banks and insurers.");
  });

  it("dates trends by fiscal year and leaves the filing checks to their own window", () => {
    expect(checkPeriodText(check({ id: "sales_trend", from: "2016-12-31", to: "2025-12-31" }), en)).toBe("fiscal 2016–2025");
    expect(checkPeriodText(check({ id: "pension", to: "2025-06-30" }), en)).toBe("fiscal 2025");
    expect(checkPeriodText(check({ id: "restatement", pass: 1, from: "2021-12-05", to: "2026-12-05" }), en)).toBeNull();
  });

  it("lists flags most severe first and groups checks by pass", () => {
    const checks = [
      check({ id: "loss_years", pass: 1, status: "fail", severity: "minor" }),
      check({ id: "stock_pay", pass: 4, status: "fail", severity: "major" }),
      check({ id: "restatement", pass: 1, status: "fail", severity: "critical" }),
      check({ id: "writedowns", pass: 4, status: "fail", severity: "major" }),
      check({ id: "sales_trend", pass: 6 }),
    ];
    expect(flaggedChecks(checks).map((c) => c.id)).toEqual(["restatement", "stock_pay", "writedowns", "loss_years"]);
    expect(checksByPass(checks).map((g) => g.pass)).toEqual([1, 4, 6]);
  });
});

describe("summarizeChecklist", () => {
  it("shows outcome, checks passed and the main flag", () => {
    const s = summarizeChecklist(row({ checklistOutcome: "FAIL", checklistPassed: 9, checklistAssessed: 15, checklistReason: "debt_load", checklistYears: 4, checklistSource: "YAHOO" }), en);
    expect(s).toMatchObject({ label: "Fail", fraction: "9/15", detail: "Debt load · 4-yr record" });
    expect(s.title).toContain("main flag: Debt load");
    expect(s.title).toContain("Yahoo Finance statements");
  });

  it("does not name a flag for a pass, and grades nothing for funds or rows not yet assessed", () => {
    expect(summarizeChecklist(row({ checklistReason: "stock_pay" }), en)).toMatchObject({ label: "Pass", fraction: "17/18", detail: null });
    expect(summarizeChecklist(row({ checklistOutcome: "NA", checklistPassed: 0, checklistAssessed: 0 }), en)).toMatchObject({ fraction: null, detail: null });
    expect(summarizeChecklist(row({ checklistOutcome: null }), fr)).toMatchObject({ label: "Pas encore évaluée", fraction: null });
    expect(isShortRecord(4)).toBe(true);
    expect(isShortRecord(5)).toBe(false);
    expect(isShortRecord(null)).toBe(false);
  });
});

describe("checklist translations", () => {
  const has = (key: string) => lookup(translations.en, key) !== undefined;

  it("covers every check, outcome, filter, profile and pass", () => {
    for (const id of CHECK_ORDER) {
      for (const part of ["label", "value", "rule"]) expect(has(`screen.checklist.checks.${id}.${part}`), `${id}.${part}`).toBe(true);
    }
    for (const o of ["PASS", "MIXED", "FAIL", "INSUFFICIENT", "NA"]) {
      expect(has(`screen.checklist.outcomes.${o}`) && has(`screen.checklist.outcomeDefs.${o}`), o).toBe(true);
    }
    for (const f of CHECKLIST_FILTERS) expect(has(`screen.checklist.filters.${f}`), f).toBe(true);
    for (const p of PROFILE_FILTERS) expect(has(`screen.checklist.profiles.${p}.label`) && has(`screen.checklist.profiles.${p}.text`), p).toBe(true);
    for (const pass of [1, 2, 3, 4, 5, 6]) expect(has(`screen.checklist.passes.${pass}`), String(pass)).toBe(true);
    for (const s of ["SEC", "YAHOO", "SEC+YAHOO"]) expect(has(`screen.checklist.sources.${s}`), s).toBe(true);
    for (const e of ["non_reliance", "auditor_change", "late_annual", "late_quarterly"]) expect(has(`screen.checklist.events.${e}`), e).toBe(true);
  });

  it("has wording for every note the engine can write", () => {
    const source = ["checks.ts", "evaluate.ts"].map((f) => readFileSync(join(process.cwd(), "lib/checklist", f), "utf8")).join("\n");
    const notWords = new Set<string>([...CHECK_ORDER, "pass", "fail", "insufficient", "na", "minor", "major", "critical", "pct", "x", "years", "count"]);
    const notes = new Set(["bank", "reit", "utility"]);
    for (const line of source.split("\n").filter((l) => /\bnote\b/.test(l))) {
      for (const m of line.matchAll(/"([a-z_]+)"/g)) if (!notWords.has(m[1])) notes.add(m[1]);
    }
    expect(notes.size).toBeGreaterThan(20);
    for (const n of notes) {
      expect(has(`screen.checklist.notes.${n}`) || has(`screen.checklist.metrics.${n}`), n).toBe(true);
    }
  });

  it("never shows a raw key for a real result", () => {
    const rows = qualityYears();
    const results = [
      evaluateChecklist(rows, context(), "SEC"),
      evaluateChecklist(rows.slice(-4), context({ events: null, kind: "bank" }), "YAHOO"),
      evaluateChecklist(rows, context({ kind: "reit", prices: null }), "SEC+YAHOO"),
      evaluateChecklist(rows.map((r) => ({ ...r, netIncome: -10, operatingCashFlow: -5 })), context({ kind: "utility" }), "SEC"),
    ];
    for (const t of [en, fr]) {
      for (const r of results) {
        for (const c of r.checks) {
          const text = [checkFigureText(c, t, "en"), checkNoteText(c, t), checkPeriodText(c, t)].join(" ");
          expect(text, c.id).not.toContain("screen.checklist");
        }
      }
    }
  });
});

describe("checklist filters", () => {
  it("knows outcomes from profiles", () => {
    expect(isChecklistFilter("mixed")).toBe(true);
    expect(isChecklistFilter("buy")).toBe(false);
    expect(isProfileFilter("value_trap")).toBe(true);
    expect(isProfileFilter("pass")).toBe(false);
    expect(isProfileFilter(undefined)).toBe(false);
  });
});

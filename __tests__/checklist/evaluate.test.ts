import { describe, expect, it } from "vitest";

import { CHECK_ORDER, companyKind, decideOutcome, evaluateChecklist } from "@/lib/checklist/evaluate";
import { checklistProfile, profileWhere } from "@/lib/checklist/profile";
import type { CheckId, CheckResult, Severity } from "@/lib/checklist/types";
import { context, qualityYears } from "./fixtures";

const PASS_NUM: Record<string, CheckResult["pass"]> = { restatement: 1, late_filing: 1, debt_load: 1, loss_years: 1, returns_on_capital: 2 };
const check = (id: CheckId, status: CheckResult["status"], severity?: Severity): CheckResult => ({
  id, pass: PASS_NUM[id] ?? 4, status, ...(severity ? { severity } : {}),
});
/** Every check passing, then the given overrides. */
const allPass = (...overrides: CheckResult[]) =>
  CHECK_ORDER.map((id) => overrides.find((o) => o.id === id) ?? check(id, "pass"));

describe("decideOutcome", () => {
  it("passes a clean record with up to two minor flaws", () => {
    expect(decideOutcome(allPass()).outcome).toBe("PASS");
    const twoMinor = decideOutcome(allPass(check("share_count", "fail", "minor"), check("stock_pay", "fail", "minor")));
    expect(twoMinor).toMatchObject({ outcome: "PASS", passed: 17, assessed: 19, reason: null });
    expect(decideOutcome(allPass(check("share_count", "fail", "minor"), check("stock_pay", "fail", "minor"), check("writedowns", "fail", "minor"))).outcome).toBe("MIXED");
  });

  it("never passes without confirmed returns on capital", () => {
    expect(decideOutcome(allPass(check("returns_on_capital", "fail", "minor"))).outcome).toBe("MIXED");
    expect(decideOutcome(allPass(check("returns_on_capital", "insufficient"))).outcome).toBe("MIXED");
    expect(decideOutcome(allPass(check("returns_on_capital", "na"))).outcome).toBe("PASS");
  });

  it("fails on one critical, two kill-screen majors or three majors anywhere", () => {
    expect(decideOutcome(allPass(check("restatement", "fail", "critical")))).toMatchObject({ outcome: "FAIL", reason: "restatement" });
    expect(decideOutcome(allPass(check("late_filing", "fail", "major"), check("debt_load", "fail", "major"))).outcome).toBe("FAIL");
    expect(decideOutcome(allPass(check("share_count", "fail", "major"), check("stock_pay", "fail", "major"))).outcome).toBe("MIXED");
    expect(decideOutcome(allPass(check("share_count", "fail", "major"), check("stock_pay", "fail", "major"), check("writedowns", "fail", "major"))).outcome).toBe("FAIL");
  });

  it("names the most severe failure, earliest in the checklist on a tie", () => {
    const r = decideOutcome(allPass(check("writedowns", "fail", "minor"), check("stock_pay", "fail", "major"), check("loss_years", "fail", "minor")));
    expect(r).toMatchObject({ outcome: "MIXED", reason: "stock_pay" });
  });

  it("is insufficient when too little could be assessed, unless a failure is already decisive", () => {
    const sparse = CHECK_ORDER.map((id, i) => (i < 5 ? check(id, "pass") : check(id, "insufficient")));
    expect(decideOutcome(sparse)).toMatchObject({ outcome: "INSUFFICIENT", assessed: 5, applicable: 19 });
    const sparseWithRestatement = sparse.map((c) => (c.id === "restatement" ? check("restatement", "fail", "critical") : c));
    expect(decideOutcome(sparseWithRestatement).outcome).toBe("FAIL");
    // Not-applicable checks do not count against coverage.
    const fewApply = CHECK_ORDER.map((id, i) => (i < 8 ? check(id, "pass") : check(id, "na")));
    expect(decideOutcome(fewApply)).toMatchObject({ outcome: "PASS", applicable: 8 });
  });
});

describe("evaluateChecklist", () => {
  it("passes a steady high-return business and records its window", () => {
    const prices = { start: "2015-01", closes: Array.from({ length: 144 }, (_, i) => 20 + i) };
    const r = evaluateChecklist(qualityYears(), context({ prices }), "SEC");
    expect(r.outcome).toBe("PASS");
    expect(r).toMatchObject({ years: 10, source: "SEC", from: "2016-12-31", to: "2025-12-31", eventsChecked: true, version: 1 });
    expect(r.checks.map((c) => c.id)).toEqual(CHECK_ORDER);
    expect(r.checks.filter((c) => c.status === "fail")).toEqual([]);
  });

  it("fails the same business once it restates its accounts", () => {
    const ctx = context({ events: { list: [{ kind: "non_reliance", date: "2025-03-01", form: "8-K", accession: "x" }], coveredFrom: "2015-01-01" } });
    expect(evaluateChecklist(qualityYears(), ctx, "SEC")).toMatchObject({ outcome: "FAIL", reason: "restatement" });
  });

  it("fails a shrinking, loss-making business", () => {
    const rows = qualityYears().map((r, i) => ({
      ...r,
      revenue: 1000 * 0.92 ** i,
      operatingIncome: i % 3 === 0 ? -50 : 20,
      netIncome: i % 3 === 0 ? -60 : 10,
      operatingCashFlow: 30,
      capex: 40,
    }));
    const r = evaluateChecklist(rows, context(), "SEC");
    expect(r.outcome).toBe("FAIL");
    expect(r.checks.find((c) => c.id === "sales_trend")).toMatchObject({ status: "fail", severity: "major" });
  });

  it("skips the SEC checks outside the US and the checks that do not fit banks", () => {
    const r = evaluateChecklist(qualityYears(4, 2022), context({ events: null, kind: "bank" }), "YAHOO");
    expect(r.eventsChecked).toBe(false);
    const na = r.checks.filter((c) => c.status === "na").map((c) => c.id);
    expect(na).toEqual(expect.arrayContaining(["restatement", "late_filing", "auditor_change", "debt_load", "capital_intensity", "cash_conversion"]));
  });

  it("does not grade closed-end funds", () => {
    const r = evaluateChecklist(qualityYears(), context({ kind: "fund" }), "YAHOO");
    expect(r).toMatchObject({ outcome: "NA", assessed: 0 });
    expect(r.checks.every((c) => c.status === "na")).toBe(true);
  });
});

describe("companyKind", () => {
  it("reads banks, insurers, REITs and utilities by their economics", () => {
    expect(companyKind({ sector: "Financials", industry: "Banks - Diversified", isFund: false })).toBe("bank");
    expect(companyKind({ sector: "Financials", industry: "Insurance - Property & Casualty", isFund: false })).toBe("bank");
    expect(companyKind({ sector: "Financials", industry: "Insurance Brokers", isFund: false })).toBe("operating");
    expect(companyKind({ sector: "Financials", industry: "Financial Data & Stock Exchanges", isFund: false })).toBe("operating");
    expect(companyKind({ sector: "Real Estate", industry: "REIT - Retail", isFund: false })).toBe("reit");
    expect(companyKind({ sector: "Real Estate", industry: "Real Estate - Development", isFund: false })).toBe("operating");
    expect(companyKind({ sector: "Utilities", industry: "Utilities - Regulated Electric", isFund: false })).toBe("utility");
    expect(companyKind({ sector: "Information Technology", industry: "Semiconductors", isFund: false })).toBe("operating");
    expect(companyKind({ sector: "Financials", industry: "Asset Management", isFund: true })).toBe("fund");
  });
});

describe("checklistProfile", () => {
  it("reads the checklist against the price verdict", () => {
    expect(checklistProfile("PASS", "BUY")).toBe("quality_value");
    expect(checklistProfile("PASS", "HOLD")).toBe("quality_wait");
    expect(checklistProfile("MIXED", "STRONG_BUY")).toBe("cheap_flagged");
    expect(checklistProfile("MIXED", "HOLD")).toBeNull();
    expect(checklistProfile("FAIL", "WATCH")).toBe("value_trap");
    expect(checklistProfile("FAIL", "AVOID")).toBeNull();
    expect(checklistProfile("INSUFFICIENT", "BUY")).toBeNull();
    expect(checklistProfile(null, "BUY")).toBeNull();
    expect(checklistProfile("PASS", "UNKNOWN")).toBeNull();
  });

  it("turns each profile into the matching database filter", () => {
    expect(profileWhere("value_trap")).toEqual({ checklistOutcome: "FAIL", verdictLabel: { in: ["STRONG_BUY", "BUY", "WATCH"] } });
    expect(profileWhere("quality_wait")).toEqual({ checklistOutcome: "PASS", verdictLabel: { notIn: ["STRONG_BUY", "BUY", "UNKNOWN"] } });
  });
});

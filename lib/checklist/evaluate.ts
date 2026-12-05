/**
 * Run the checklist and turn its results into one outcome.
 *
 * No weights: the outcome rests on how many checks failed and how badly, the
 * way the source document reads — a kill-screen failure ends the analysis
 * however cheap the shares; one or two small flaws do not.
 *
 *  FAIL          a critical failure, two major kill-screen failures, or three
 *                major failures anywhere
 *  INSUFFICIENT  fewer than six checks could be assessed, or under half of
 *                those that apply
 *  PASS          no major failure, at most two minor ones, returns on capital
 *                confirmed (where they apply) and at least 70% of the checks
 *                that apply assessed
 *  MIXED         everything in between
 *  NA            closed-end funds and investment trusts, valued on their assets
 */

import {
  checkAuditorChange, checkCapitalIntensity, checkCashConversion, checkDebtLoad, checkLateFiling, checkLossYears,
  checkMarginStability, checkNearTermDebt, checkPayoutsCovered, checkPension, checkRecurringCharges, checkRestatement,
  checkRetainedEarnings, checkReturnsOnCapital, checkSalesTrend, checkShareCount, checkStockPay, checkWorkingCapital,
  checkWritedowns, PASS_OF,
} from "@/lib/checklist/checks";
import {
  CHECKLIST_VERSION, type AnnualRow, type CheckId, type CheckResult, type ChecklistContext, type ChecklistOutcome,
  type ChecklistResult, type ChecklistSource, type CompanyKind,
} from "@/lib/checklist/types";

/** Checks whose ratios mean something else for balance-sheet businesses, REITs and regulated utilities. */
const NOT_FOR: Record<Exclude<CompanyKind, "fund">, readonly CheckId[]> = {
  operating: [],
  bank: ["debt_load", "margin_stability", "capital_intensity", "cash_conversion", "working_capital", "near_term_debt"],
  reit: ["debt_load", "returns_on_capital", "capital_intensity", "share_count", "working_capital", "near_term_debt"],
  utility: ["debt_load", "capital_intensity", "near_term_debt"],
};

const RUNNERS: Array<[CheckId, (rows: AnnualRow[], ctx: ChecklistContext) => CheckResult]> = [
  ["restatement", (_r, c) => checkRestatement(c)],
  ["late_filing", (_r, c) => checkLateFiling(c)],
  ["auditor_change", (_r, c) => checkAuditorChange(c)],
  ["debt_load", (r) => checkDebtLoad(r)],
  ["loss_years", (r) => checkLossYears(r)],
  ["returns_on_capital", checkReturnsOnCapital],
  ["margin_stability", (r) => checkMarginStability(r)],
  ["capital_intensity", (r) => checkCapitalIntensity(r)],
  ["share_count", (r) => checkShareCount(r)],
  ["payouts_covered", checkPayoutsCovered],
  ["stock_pay", checkStockPay],
  ["retained_earnings", checkRetainedEarnings],
  ["writedowns", (r) => checkWritedowns(r)],
  ["cash_conversion", (r) => checkCashConversion(r)],
  ["working_capital", (r) => checkWorkingCapital(r)],
  ["recurring_charges", (r) => checkRecurringCharges(r)],
  ["sales_trend", (r) => checkSalesTrend(r)],
  ["near_term_debt", (r) => checkNearTermDebt(r)],
  ["pension", checkPension],
];

export const CHECK_ORDER: readonly CheckId[] = RUNNERS.map(([id]) => id);

const SEVERITY_RANK = { critical: 3, major: 2, minor: 1 } as const;

export function decideOutcome(checks: CheckResult[]): Pick<ChecklistResult, "outcome" | "passed" | "assessed" | "applicable" | "reason"> {
  const applicable = checks.filter((c) => c.status !== "na");
  const fails = checks.filter((c) => c.status === "fail");
  const passed = checks.filter((c) => c.status === "pass").length;
  const assessed = passed + fails.length;

  // Most severe failure first; ties go to the earlier pass of the checklist.
  const worst = [...fails].sort(
    (a, b) => SEVERITY_RANK[b.severity!] - SEVERITY_RANK[a.severity!] || CHECK_ORDER.indexOf(a.id) - CHECK_ORDER.indexOf(b.id),
  )[0];
  const count = (sev: string, pass?: number) => fails.filter((c) => c.severity === sev && (pass === undefined || c.pass === pass)).length;

  let outcome: ChecklistOutcome;
  if (count("critical") > 0 || count("major", 1) >= 2 || count("major") >= 3) outcome = "FAIL";
  else if (assessed < 6 || assessed < 0.5 * applicable.length) outcome = "INSUFFICIENT";
  else {
    const returns = checks.find((c) => c.id === "returns_on_capital");
    const returnsOk = !returns || returns.status === "pass" || returns.status === "na";
    outcome = count("major") === 0 && count("minor") <= 2 && returnsOk && assessed >= 0.7 * applicable.length ? "PASS" : "MIXED";
  }
  return { outcome, passed, assessed, applicable: applicable.length, reason: outcome === "FAIL" || outcome === "MIXED" ? worst?.id ?? null : null };
}

export function evaluateChecklist(rows: AnnualRow[], ctx: ChecklistContext, source: ChecklistSource | null): ChecklistResult {
  const base = {
    version: CHECKLIST_VERSION,
    years: rows.length,
    source,
    from: rows[0]?.end ?? null,
    to: rows.at(-1)?.end ?? null,
    eventsChecked: ctx.events !== null,
  };
  if (ctx.kind === "fund") {
    const checks = CHECK_ORDER.map((id): CheckResult => ({ id, pass: PASS_OF[id], status: "na", note: "fund" }));
    return { ...base, outcome: "NA", passed: 0, assessed: 0, applicable: 0, reason: null, checks };
  }
  const skip = new Set(NOT_FOR[ctx.kind]);
  const checks = RUNNERS.map(([id, run]): CheckResult =>
    skip.has(id) ? { id, pass: PASS_OF[id], status: "na", note: ctx.kind } : run(rows, ctx),
  );
  return { ...base, ...decideOutcome(checks), checks };
}

/** Read a company's economics as a bank, REIT, utility, fund or ordinary operating business. */
export function companyKind(input: { sector?: string | null; industry?: string | null; isFund: boolean }): CompanyKind {
  if (input.isFund) return "fund";
  const sector = input.sector ?? "";
  const industry = input.industry ?? "";
  if (sector === "Utilities") return "utility";
  if (sector === "Real Estate") return industry.startsWith("REIT") || industry === "" ? "reit" : "operating";
  if (sector === "Financials") {
    // Insurance brokers, exchanges, data and payment networks are capital-light operating businesses.
    const balanceSheet = /^(Banks|Insurance -|Insurance—|Mortgage Finance|Capital Markets|Credit Services|Financial Conglomerates)/;
    return industry === "" || balanceSheet.test(industry) ? "bank" : "operating";
  }
  return "operating";
}

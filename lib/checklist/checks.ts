/**
 * The checklist's individual tests. Each is a pure function of the annual
 * table (oldest year first) and the company context, and returns pass, fail
 * (with a severity), insufficient (data missing) or na (does not apply).
 *
 * Thresholds follow the source document's own markers of a Buffett-quality
 * business: high returns on capital without heavy debt, stable margins, little
 * capital needed to grow, earnings that turn into cash, shareholders not
 * diluted, retained earnings that create at least as much market value.
 * Severity says how far a result is from that standard. "minor" is worth a
 * look, "major" is a real weakness, "critical" ends the analysis (Buffett's
 * kill screen).
 */

import type {
  AnnualRow, CheckId, CheckResult, CheckStatus, ChecklistContext, ChecklistPass, FilingEvent, MonthlyCloses, Severity,
} from "@/lib/checklist/types";

export const PASS_OF: Record<CheckId, ChecklistPass> = {
  restatement: 1, late_filing: 1, auditor_change: 1, debt_load: 1, loss_years: 1,
  returns_on_capital: 2, margin_stability: 2, capital_intensity: 2,
  share_count: 4, payouts_covered: 4, stock_pay: 4, retained_earnings: 4, writedowns: 4,
  cash_conversion: 5, working_capital: 5, recurring_charges: 5,
  sales_trend: 6, near_term_debt: 6, pension: 6,
};

// ── helpers ──────────────────────────────────────────────────────────────────

const YEAR_MS = 365.25 * 86_400_000;
const yearsApart = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / YEAR_MS;
const round = (v: number, dp = 1) => Number(v.toFixed(dp));
const sum = (xs: number[]) => xs.reduce((s, x) => s + x, 0);
const mean = (xs: number[]) => sum(xs) / xs.length;

export function median(xs: number[]): number {
  const s = [...xs].sort((a, b) => a - b);
  const m = s.length >> 1;
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
}

export const freeCashFlow = (r: AnnualRow) =>
  r.operatingCashFlow !== null && r.capex !== null ? r.operatingCashFlow - r.capex : null;

function minusYears(ymd: string, years: number): string {
  const d = new Date(`${ymd}T00:00:00Z`);
  d.setUTCFullYear(d.getUTCFullYear() - years);
  return d.toISOString().slice(0, 10);
}

const result = (id: CheckId, status: CheckStatus, extra: Partial<CheckResult> = {}): CheckResult => ({
  id,
  pass: PASS_OF[id],
  status,
  ...extra,
});
const fail = (id: CheckId, severity: Severity, extra: Partial<CheckResult> = {}) => result(id, "fail", { severity, ...extra });

/** pass when `ok`, minor when `soft`, major otherwise. */
const graded = (id: CheckId, ok: boolean, soft: boolean, extra: Partial<CheckResult>) =>
  ok ? result(id, "pass", extra) : fail(id, soft ? "minor" : "major", extra);

const span = (rows: AnnualRow[]) => ({ from: rows[0]?.end, to: rows.at(-1)?.end });

/** Compound annual growth between two positive values `years` apart, as a fraction. */
const cagr = (first: number, last: number, years: number) => (last / first) ** (1 / years) - 1;

/**
 * With fewer than five annual reports (Yahoo's four outside the US) a trend
 * can be one disposal or one bad year, so trend tests then fail at most as
 * "minor". Five reports span four fiscal years.
 */
const SHORT_RECORD_YEARS = 3.5;
const capIfShort = (r: CheckResult, years: number): CheckResult =>
  years >= SHORT_RECORD_YEARS ? r : { ...r, note: r.note ?? "short_record", ...(r.status === "fail" ? { severity: "minor" as const } : {}) };

// ── Pass 1 · kill screen ─────────────────────────────────────────────────────

export function checkRestatement(ctx: ChecklistContext): CheckResult {
  if (!ctx.events) return result("restatement", "na", { note: "us_only" });
  const since = minusYears(ctx.asOf, 5);
  const from = since > ctx.events.coveredFrom ? since : ctx.events.coveredFrom;
  const hits = ctx.events.list.filter((e) => e.kind === "non_reliance" && e.date >= since);
  return hits.length > 0
    ? fail("restatement", "critical", { value: hits.length, unit: "count", evidence: hits, from, to: ctx.asOf })
    : result("restatement", "pass", { value: 0, unit: "count", from, to: ctx.asOf });
}

export function checkLateFiling(ctx: ChecklistContext): CheckResult {
  if (!ctx.events) return result("late_filing", "na", { note: "us_only" });
  const since = minusYears(ctx.asOf, 3);
  const from = since > ctx.events.coveredFrom ? since : ctx.events.coveredFrom;
  const hits = ctx.events.list.filter((e) => (e.kind === "late_annual" || e.kind === "late_quarterly") && e.date >= since);
  if (hits.length === 0) return result("late_filing", "pass", { value: 0, unit: "count", from, to: ctx.asOf });
  const annual = hits.some((e) => e.kind === "late_annual");
  return fail("late_filing", annual ? "major" : "minor", {
    value: hits.length, unit: "count", evidence: hits, from, to: ctx.asOf, note: annual ? "annual" : "quarterly",
  });
}

/**
 * Auditors rotate for ordinary reasons, so a change alone is a prompt to read
 * the 8-K. An auditor leaving within a year of a late filing or a restatement
 * is the classic warning pattern and counts as a major failure.
 */
export function checkAuditorChange(ctx: ChecklistContext): CheckResult {
  if (!ctx.events) return result("auditor_change", "na", { note: "us_only" });
  const since = minusYears(ctx.asOf, 3);
  const from = since > ctx.events.coveredFrom ? since : ctx.events.coveredFrom;
  const changes = ctx.events.list.filter((e) => e.kind === "auditor_change" && e.date >= since);
  if (changes.length === 0) return result("auditor_change", "pass", { value: 0, unit: "count", from, to: ctx.asOf });
  const near = (a: FilingEvent, b: FilingEvent) => Math.abs(Date.parse(a.date) - Date.parse(b.date)) <= 366 * 86_400_000;
  const related = ctx.events.list.filter(
    (e) => e.kind !== "auditor_change" && changes.some((c) => near(c, e)),
  );
  return fail("auditor_change", related.length > 0 ? "major" : "minor", {
    value: changes.length, unit: "count", evidence: [...changes, ...related], from, to: ctx.asOf,
    note: related.length > 0 ? "with_late_or_restated" : undefined,
  });
}

/** Could the business repay its net debt from a few years of free cash flow? */
export function checkDebtLoad(rows: AnnualRow[]): CheckResult {
  const last = rows.at(-1);
  if (!last || last.totalDebt === null) return result("debt_load", "insufficient");
  const netDebt = last.totalDebt - (last.cash ?? 0);
  if (netDebt <= 0) return result("debt_load", "pass", { note: "net_cash", to: last.end });
  const recent = rows.slice(-3).map(freeCashFlow).filter((v): v is number => v !== null);
  if (recent.length < 2) return result("debt_load", "insufficient");
  const avg = mean(recent);
  if (avg <= 0) return fail("debt_load", "major", { note: "no_fcf", to: last.end });
  const years = netDebt / avg;
  return graded("debt_load", years <= 4, years <= 8, { value: round(years), unit: "years", to: last.end });
}

export function checkLossYears(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.netIncome !== null);
  if (ys.length < 3) return result("loss_years", "insufficient");
  const losses = ys.filter((r) => r.netIncome! < 0).length;
  return graded("loss_years", losses === 0, losses / ys.length <= 0.25, {
    value: losses, unit: "count", outOf: ys.length, ...span(ys),
  });
}

// ── Pass 2 · business and moat ───────────────────────────────────────────────

interface YearValue { end: string; v: number }

/** Return on invested capital: after-tax operating profit over equity + debt − cash (average of the year's opening and closing). */
export function roicSeries(rows: AnnualRow[]): YearValue[] {
  const ic = (r: AnnualRow | undefined) =>
    r && r.equity !== null && r.totalDebt !== null ? r.equity + r.totalDebt - (r.cash ?? 0) : null;
  const out: YearValue[] = [];
  rows.forEach((r, i) => {
    if (r.operatingIncome === null) return;
    const close = ic(r);
    if (close === null) return;
    const open = ic(rows[i - 1]);
    const capital = open !== null ? (open + close) / 2 : close;
    if (capital <= 0) return;
    const tax =
      r.pretaxIncome !== null && r.pretaxIncome > 0 && r.incomeTax !== null
        ? Math.min(0.35, Math.max(0, r.incomeTax / r.pretaxIncome))
        : 0.21;
    out.push({ end: r.end, v: ((r.operatingIncome * (1 - tax)) / capital) * 100 });
  });
  return out;
}

/** Return on equity: net income over average equity, skipping years with no positive equity. */
export function roeSeries(rows: AnnualRow[]): YearValue[] {
  const out: YearValue[] = [];
  rows.forEach((r, i) => {
    if (r.netIncome === null || r.equity === null) return;
    const prev = rows[i - 1]?.equity ?? null;
    const equity = prev !== null ? (prev + r.equity) / 2 : r.equity;
    if (equity <= 0) return;
    out.push({ end: r.end, v: (r.netIncome / equity) * 100 });
  });
  return out;
}

/**
 * High and consistent returns on capital, Buffett's clearest sign of a moat.
 * Operating companies: ROIC (ROE when debt data is missing). Banks, insurers
 * and utilities run on borrowed or regulated capital, so ROE is the measure
 * and their bars are lower.
 */
export function checkReturnsOnCapital(rows: AnnualRow[], ctx: ChecklistContext): CheckResult {
  const judge = (series: YearValue[], note: string, passMedian: number, passMin: number, minorMedian: number) => {
    const values = series.map((s) => s.v);
    const m = median(values);
    const min = Math.min(...values);
    return graded("returns_on_capital", m >= passMedian && min >= passMin, m >= minorMedian, {
      value: round(m), unit: "pct", note, figures: { min: round(min), max: round(Math.max(...values)) },
      from: series[0].end, to: series.at(-1)!.end, outOf: series.length,
    });
  };
  if (ctx.kind === "bank" || ctx.kind === "utility") {
    const roe = roeSeries(rows);
    if (roe.length < 3) return result("returns_on_capital", "insufficient", { note: "roe" });
    return ctx.kind === "bank" ? judge(roe, "roe", 12, 8, 9) : judge(roe, "roe", 10, 7, 8);
  }
  const roic = roicSeries(rows);
  if (roic.length >= 3) return judge(roic, "roic", 15, 10, 10);
  const roe = roeSeries(rows);
  if (roe.length >= 3) return judge(roe, "roe", 15, 10, 10);
  return result("returns_on_capital", "insufficient");
}

/** Stable margins point to pricing power; wide swings to a commodity or a cyclical business. */
export function checkMarginStability(rows: AnnualRow[]): CheckResult {
  const marginOf = (pick: (r: AnnualRow) => number | null) =>
    rows
      .filter((r) => pick(r) !== null && r.revenue !== null && r.revenue > 0)
      .map((r) => ({ end: r.end, v: (pick(r)! / r.revenue!) * 100 }));
  let series = marginOf((r) => r.operatingIncome);
  let note = "operating";
  if (series.length < 3) {
    series = marginOf((r) => r.grossProfit);
    note = "gross";
  }
  if (series.length < 3) return result("margin_stability", "insufficient");
  const values = series.map((s) => s.v);
  const m = median(values);
  const min = Math.min(...values);
  const max = Math.max(...values);
  const extra = { value: round(m), unit: "pct" as const, note, figures: { min: round(min), max: round(max) }, from: series[0].end, to: series.at(-1)!.end };
  if (m <= 0) return fail("margin_stability", "major", extra);
  const spread = (max - min) / m;
  return graded("margin_stability", spread <= 0.35, spread <= 0.75, extra);
}

/** How much of the cash a business generates must go back into plant and equipment. */
export function checkCapitalIntensity(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.capex !== null && r.operatingCashFlow !== null);
  if (ys.length < 3) return result("capital_intensity", "insufficient");
  const ocf = sum(ys.map((r) => r.operatingCashFlow!));
  if (ocf <= 0) return fail("capital_intensity", "major", { note: "negative_ocf", ...span(ys) });
  const ratio = sum(ys.map((r) => r.capex!)) / ocf;
  return graded("capital_intensity", ratio <= 0.35, ratio <= 0.65, { value: round(ratio * 100, 0), unit: "pct", ...span(ys) });
}

// ── Pass 4 · alignment and capital allocation ───────────────────────────────

const SPLIT_RATIOS = [2, 3, 4, 5, 10, 20];

/**
 * A year-on-year jump of almost exactly 2×, 3×, 4×… is more likely a split the
 * figures were not restated for than real issuance. (SEC counts are restated by
 * chaining filings and Yahoo's arrive restated, so this is only a safety net;
 * share issuance for an acquisition rarely lands within 2% of such a ratio.)
 */
export function looksLikeSplit(ratio: number): boolean {
  return SPLIT_RATIOS.some((c) => Math.abs(ratio / c - 1) < 0.02 || Math.abs(ratio * c - 1) < 0.02);
}

export function checkShareCount(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.dilutedShares !== null && r.dilutedShares > 0);
  if (ys.length < 3) return result("share_count", "insufficient");
  const years = yearsApart(ys[0].end, ys.at(-1)!.end);
  if (years < 2.5) return result("share_count", "insufficient");
  for (let i = 1; i < ys.length; i++) {
    if (looksLikeSplit(ys[i].dilutedShares! / ys[i - 1].dilutedShares!)) {
      return result("share_count", "insufficient", { note: "split_break", ...span(ys) });
    }
  }
  const growth = cagr(ys[0].dilutedShares!, ys.at(-1)!.dilutedShares!, years) * 100;
  return graded("share_count", growth <= 0.5, growth <= 2, { value: round(growth), unit: "pct", ...span(ys) });
}

/** Dividends and buybacks paid from cash the business produced, not from borrowing. */
export function checkPayoutsCovered(rows: AnnualRow[], ctx: ChecklistContext): CheckResult {
  const onEarnings = ctx.kind === "bank" || ctx.kind === "utility";
  const base = (r: AnnualRow) => (onEarnings ? r.netIncome : freeCashFlow(r));
  const ys = rows.filter((r) => r.dividends !== null && r.buybacks !== null && base(r) !== null);
  if (ys.length < 3) return result("payouts_covered", "insufficient");
  const paid = sum(ys.map((r) => r.dividends! + r.buybacks!));
  const note = onEarnings ? "vs_earnings" : "vs_fcf";
  if (paid === 0) return result("payouts_covered", "pass", { note: "no_payouts", ...span(ys) });
  const earned = sum(ys.map((r) => base(r)!));
  if (earned <= 0) return fail("payouts_covered", "major", { note: onEarnings ? "no_profit" : "no_fcf", ...span(ys) });
  const ratio = paid / earned;
  return graded("payouts_covered", ratio <= 1, ratio <= 1.3, { value: round(ratio * 100, 0), unit: "pct", note, ...span(ys) });
}

/** Stock pay is a real cost to owners, whether or not it is added back in "adjusted" figures. */
export function checkStockPay(rows: AnnualRow[], ctx: ChecklistContext): CheckResult {
  const onEarnings = ctx.kind !== "operating";
  const base = (r: AnnualRow) => (onEarnings ? r.netIncome : freeCashFlow(r));
  const ys = rows.filter((r) => r.sbc !== null && base(r) !== null);
  if (ys.length < 3) return result("stock_pay", "insufficient", { note: "not_reported" });
  const sbc = sum(ys.map((r) => r.sbc!));
  if (sbc === 0) return result("stock_pay", "pass", { value: 0, unit: "pct", note: onEarnings ? "vs_earnings" : "vs_fcf", ...span(ys) });
  const earned = sum(ys.map((r) => base(r)!));
  if (earned <= 0) return fail("stock_pay", "major", { note: onEarnings ? "no_profit" : "no_fcf", ...span(ys) });
  const ratio = sbc / earned;
  return graded("stock_pay", ratio <= 0.15, ratio <= 0.35, {
    value: round(ratio * 100, 0), unit: "pct", note: onEarnings ? "vs_earnings" : "vs_fcf", ...span(ys),
  });
}

/** Month-end close for the month a fiscal year ended in (the month before, for years ending in a month's first days). */
export function closeAt(prices: MonthlyCloses, end: string): number | null {
  const [sy, sm] = prices.start.split("-").map(Number);
  const d = new Date(`${end}T00:00:00Z`);
  let y = d.getUTCFullYear();
  let m = d.getUTCMonth() + 1;
  if (d.getUTCDate() < 15) {
    m -= 1;
    if (m === 0) {
      m = 12;
      y -= 1;
    }
  }
  const i = (y - sy) * 12 + (m - sm);
  for (const j of [i, i - 1]) {
    const v = prices.closes[j];
    if (j >= 0 && v !== null && v !== undefined && v > 0) return v;
  }
  return null;
}

/**
 * Buffett's market-value test, per share: over the record, has the share price
 * risen by at least as much as the earnings kept back (net income less
 * dividends)? Shares are put on one basis via the filings' own restated counts,
 * so splits and buybacks need no outside data.
 */
export function checkRetainedEarnings(rows: AnnualRow[], ctx: ChecklistContext): CheckResult {
  const { prices, marketCap, priceNow } = ctx;
  if (!prices || !marketCap || !priceNow || marketCap <= 0 || priceNow <= 0) {
    return result("retained_earnings", "insufficient", { note: "no_prices" });
  }
  const ys = rows.filter((r) => r.dilutedShares !== null && r.dilutedShares > 0);
  if (ys.length < 3) return result("retained_earnings", "insufficient");
  const first = ys[0];
  const last = ys.at(-1)!;
  const years = yearsApart(first.end, last.end);
  // Buffett applied the test over five years; over less, the share price is mostly mood.
  if (years < SHORT_RECORD_YEARS) return result("retained_earnings", "insufficient", { note: "short_record" });
  const pStart = closeAt(prices, first.end);
  const pEnd = closeAt(prices, last.end);
  if (pStart === null || pEnd === null) return result("retained_earnings", "insufficient", { note: "no_prices" });

  let retained = 0;
  for (const r of ys.slice(1)) {
    if (r.netIncome === null || r.dividends === null) return result("retained_earnings", "insufficient");
    retained += (r.netIncome - r.dividends) * (last.dilutedShares! / r.dilutedShares!);
  }
  retained *= ctx.fxToListing;
  const extra = { from: first.end, to: last.end };
  if (retained <= 0) return result("retained_earnings", "na", { note: "nothing_retained", ...extra });
  const sharesNow = marketCap / priceNow;
  const ratio = ((pEnd - pStart) * sharesNow) / retained;
  return graded("retained_earnings", ratio >= 1, ratio >= 0.5, { value: round(ratio, 2), unit: "x", ...extra });
}

/** Large write-downs are the accounting trace of acquisitions and investments that did not pay. */
export function checkWritedowns(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.netIncome !== null);
  if (ys.length < 3) return result("writedowns", "insufficient");
  const charges = sum(ys.map((r) => r.impairments ?? 0));
  if (charges === 0) return result("writedowns", "pass", { note: "none_reported", ...span(ys) });
  const profits = sum(ys.map((r) => Math.max(0, r.netIncome!)));
  if (profits <= 0) return fail("writedowns", "major", { note: "no_profit", ...span(ys) });
  const ratio = charges / profits;
  return graded("writedowns", ratio <= 0.05, ratio <= 0.2, { value: round(ratio * 100, 0), unit: "pct", ...span(ys) });
}

// ── Pass 5 · accounting quality ──────────────────────────────────────────────

/** Reported profit should arrive as cash; stock pay is taken out because it is a cost paid in shares. */
export function checkCashConversion(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.operatingCashFlow !== null && r.netIncome !== null);
  if (ys.length < 3) return result("cash_conversion", "insufficient");
  const ni = sum(ys.map((r) => r.netIncome!));
  if (ni <= 0) return result("cash_conversion", "na", { note: "no_profit", ...span(ys) });
  const sbcKnown = ys.some((r) => r.sbc !== null);
  const cash = sum(ys.map((r) => r.operatingCashFlow! - (r.sbc ?? 0)));
  const ratio = cash / ni;
  return graded("cash_conversion", ratio >= 1, ratio >= 0.75, {
    value: round(ratio, 2), unit: "x", note: sbcKnown ? undefined : "sbc_missing", ...span(ys),
  });
}

/** Receivables and stock piling up faster than sales can mean revenue booked before it is earned. */
export function checkWorkingCapital(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.receivables !== null && r.revenue !== null && r.revenue > 0);
  if (ys.length < 2) return result("working_capital", "insufficient");
  const first = ys[0];
  const last = ys.at(-1)!;
  const years = yearsApart(first.end, last.end);
  if (years < 2.5) return result("working_capital", "insufficient");
  const withInventory = first.inventory !== null && last.inventory !== null;
  const wc = (r: AnnualRow) => r.receivables! + (withInventory ? r.inventory! : 0);
  if (wc(first) <= 0 || wc(first) < 0.02 * first.revenue!) {
    return result("working_capital", "na", { note: "immaterial", from: first.end, to: last.end });
  }
  if (wc(last) <= 0) return result("working_capital", "pass", { from: first.end, to: last.end });
  const gap = (cagr(wc(first), wc(last), years) - cagr(first.revenue!, last.revenue!, years)) * 100;
  return capIfShort(
    graded("working_capital", gap <= 3, gap <= 7, {
      value: round(gap), unit: "pct", note: withInventory ? "with_inventory" : undefined, from: first.end, to: last.end,
    }),
    years,
  );
}

/**
 * "One-off" charges that come back most years are an ordinary cost presented
 * as an exception. A year counts when restructuring and impairment charges
 * exceed 5% of operating profit (1% of sales in a year without one).
 */
export function checkRecurringCharges(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.revenue !== null && r.revenue > 0).slice(-5);
  if (ys.length < 3) return result("recurring_charges", "insufficient");
  const material = (r: AnnualRow) =>
    r.operatingIncome !== null && r.operatingIncome > 0 ? 0.05 * r.operatingIncome : 0.01 * r.revenue!;
  const flagged = ys.filter((r) => (r.restructuring ?? 0) + (r.impairments ?? 0) > material(r)).length;
  const share = flagged / ys.length;
  return share >= 0.6
    ? fail("recurring_charges", share >= 0.8 ? "major" : "minor", { value: flagged, unit: "count", outOf: ys.length, ...span(ys) })
    : result("recurring_charges", "pass", { value: flagged, unit: "count", outOf: ys.length, ...span(ys) });
}

// ── Pass 6 · durability ──────────────────────────────────────────────────────

export function checkSalesTrend(rows: AnnualRow[]): CheckResult {
  const ys = rows.filter((r) => r.revenue !== null && r.revenue > 0);
  if (ys.length < 3) return result("sales_trend", "insufficient");
  const years = yearsApart(ys[0].end, ys.at(-1)!.end);
  if (years < 2.5) return result("sales_trend", "insufficient");
  const growth = cagr(ys[0].revenue!, ys.at(-1)!.revenue!, years) * 100;
  return capIfShort(graded("sales_trend", growth >= 2, growth >= -1, { value: round(growth), unit: "pct", ...span(ys) }), years);
}

/** Debt falling due within a year against the cash on hand plus a year of free cash flow. */
export function checkNearTermDebt(rows: AnnualRow[]): CheckResult {
  const last = rows.at(-1);
  if (!last) return result("near_term_debt", "insufficient");
  if (last.totalDebt === 0) return result("near_term_debt", "pass", { note: "no_debt", to: last.end });
  if (last.currentDebt === null) return result("near_term_debt", "insufficient");
  if (last.currentDebt <= 0) return result("near_term_debt", "pass", { note: "none_due", to: last.end });
  const cover = ((last.cash ?? 0) + Math.max(0, freeCashFlow(last) ?? 0)) / last.currentDebt;
  return graded("near_term_debt", cover >= 1, cover >= 0.5, { value: round(cover, 2), unit: "x", to: last.end });
}

export function checkPension(rows: AnnualRow[], ctx: ChecklistContext): CheckResult {
  const last = rows.at(-1);
  if (!last) return result("pension", "insufficient");
  const deficit = last.pensionDeficit;
  if (deficit === null || deficit <= 0) return result("pension", "pass", { note: "none_reported", to: last.end });
  if (!ctx.marketCap || ctx.marketCap <= 0) return result("pension", "insufficient");
  const ratio = (deficit * ctx.fxToListing) / ctx.marketCap;
  return graded("pension", ratio <= 0.05, ratio <= 0.15, { value: round(ratio * 100), unit: "pct", to: last.end });
}

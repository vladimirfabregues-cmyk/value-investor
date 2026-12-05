/**
 * Yahoo Finance annual statements → checklist rows (every market, ~4 years).
 *
 * The screener already downloads the three annual statement series for the
 * valuation model, and each row carries far more lines than the model reads:
 * stock-based pay, buybacks, dividends, impairments, receivables, pension
 * liabilities. This reuses those rows, so the checklist costs Yahoo nothing.
 *
 * Yahoo reports cash outflows as negative numbers; the checklist stores flows
 * as positive magnitudes. Share counts arrive already restated for splits.
 */

import { emptyRow, type AnnualField, type AnnualRow } from "@/lib/checklist/types";

type Raw = Record<string, unknown>;

export interface YahooStatementRows {
  financials: unknown[];
  balanceSheet: unknown[];
  cashFlow: unknown[];
}

/** Yahoo's polymorphic dates (Date, ISO string, epoch seconds or ms) → YYYY-MM-DD. */
export function toYmd(value: unknown): string | null {
  let d: Date | null = null;
  if (value instanceof Date) d = value;
  else if (typeof value === "string") d = new Date(value);
  else if (typeof value === "number" && Number.isFinite(value)) d = new Date(value < 1e12 ? value * 1000 : value);
  if (!d || Number.isNaN(d.getTime())) return null;
  return d.toISOString().slice(0, 10);
}

const DAY_MS = 86_400_000;
export const daysBetween = (a: string, b: string) => Math.abs(Date.parse(b) - Date.parse(a)) / DAY_MS;

function num(row: Raw | undefined, ...keys: string[]): number | null {
  if (!row) return null;
  for (const k of keys) {
    const v = row[k];
    if (typeof v === "number" && Number.isFinite(v)) return v;
  }
  return null;
}

const abs = (v: number | null) => (v === null ? null : Math.abs(v));

/**
 * Annual rows only, keyed by fiscal year end. Yahoo pads the oldest year with a
 * stub that holds a few stray lines but not the statement itself, so a row
 * counts only when it carries one of the statement's headline lines.
 */
function byDate(rows: unknown[], headline: string[]): Map<string, Raw> {
  const out = new Map<string, Raw>();
  for (const r of rows) {
    if (!r || typeof r !== "object") continue;
    const row = r as Raw;
    if (typeof row.periodType === "string" && row.periodType !== "12M") continue;
    const end = toYmd(row.date);
    if (!end || num(row, ...headline) === null) continue;
    out.set(end, row);
  }
  return out;
}

/** The row of `map` whose date lies within three weeks of `end` (fiscal calendars shift by a few days). */
function near(map: Map<string, Raw>, end: string): Raw | undefined {
  const exact = map.get(end);
  if (exact) return exact;
  for (const [d, row] of map) if (daysBetween(d, end) <= 21) return row;
  return undefined;
}

/**
 * Build the annual table, oldest first. Lines a statement leaves out are read
 * as zero only for one-off flows (buybacks, dividends, impairments,
 * restructuring) and only when that statement exists for the year: a cash-flow
 * statement without a buyback line means no buyback. Everything else stays
 * null, so a missing figure is never mistaken for a reported one.
 */
export function buildYahooAnnual(input: YahooStatementRows): AnnualRow[] {
  const fin = byDate(input.financials, ["totalRevenue", "operatingRevenue", "netIncome", "netIncomeCommonStockholders"]);
  const bs = byDate(input.balanceSheet, ["totalAssets", "stockholdersEquity", "commonStockEquity"]);
  const cf = byDate(input.cashFlow, ["operatingCashFlow", "cashFlowFromContinuingOperatingActivities"]);

  const ends: string[] = [];
  for (const d of [...fin.keys(), ...cf.keys(), ...bs.keys()].sort()) {
    if (!ends.some((e) => daysBetween(e, d) <= 21)) ends.push(d);
  }

  const rows: AnnualRow[] = [];
  for (const end of ends.sort()) {
    const f = near(fin, end);
    const c = near(cf, end);
    const b = near(bs, end);
    const row = emptyRow(end);
    const set = (field: AnnualField, v: number | null) => {
      row[field] = v;
    };

    set("revenue", num(f, "totalRevenue", "operatingRevenue"));
    set("grossProfit", num(f, "grossProfit"));
    set("operatingIncome", num(f, "operatingIncome", "EBIT"));
    set("netIncome", num(f, "netIncomeCommonStockholders", "netIncome", "netIncomeContinuousOperations"));
    set("pretaxIncome", num(f, "pretaxIncome"));
    set("incomeTax", num(f, "taxProvision"));
    set("depreciation", abs(num(f, "reconciledDepreciation")) ?? abs(num(c, "depreciationAndAmortization", "depreciationAmortizationDepletion")));
    set("sbc", abs(num(c, "stockBasedCompensation")));
    set("operatingCashFlow", num(c, "operatingCashFlow", "cashFlowFromContinuingOperatingActivities"));
    set("capex", abs(num(c, "capitalExpenditure", "purchaseOfPPE")));
    set("dilutedShares", num(f, "dilutedAverageShares") ?? num(b, "ordinarySharesNumber", "shareIssued"));

    set("equity", num(b, "stockholdersEquity", "commonStockEquity"));
    set("totalDebt", num(b, "totalDebt"));
    set("currentDebt", num(b, "currentDebt", "currentDebtAndCapitalLeaseObligation"));
    set("cash", num(b, "cashCashEquivalentsAndShortTermInvestments", "cashAndCashEquivalents"));
    set("receivables", num(b, "accountsReceivable", "receivables"));
    set("inventory", num(b, "inventory"));
    set("pensionDeficit", num(b, "nonCurrentPensionAndOtherPostretirementBenefitPlans"));

    if (c) {
      row.buybacks = abs(num(c, "repurchaseOfCapitalStock", "commonStockPayments")) ?? 0;
      row.dividends = abs(num(c, "cashDividendsPaid", "commonStockDividendPaid")) ?? 0;
    }
    if (f || c) {
      row.impairments = abs(num(f, "impairmentOfCapitalAssets")) ?? abs(num(c, "assetImpairmentCharge")) ?? 0;
      row.restructuring = abs(num(f, "restructuringAndMergernAcquisition")) ?? 0;
    }
    if (b) {
      // A balance sheet with no debt line at all is a debt-free company.
      const anyDebtLine = num(b, "totalDebt", "longTermDebt", "currentDebt", "longTermDebtAndCapitalLeaseObligation") !== null;
      if (!anyDebtLine && num(b, "totalAssets") !== null) {
        row.totalDebt = 0;
        row.currentDebt = 0;
      } else if (row.currentDebt === null && row.totalDebt !== null) {
        const lt = num(b, "longTermDebtAndCapitalLeaseObligation", "longTermDebt");
        if (lt !== null && Math.abs(lt - row.totalDebt) < 1) row.currentDebt = 0;
      }
      row.pensionDeficit ??= 0;
    }

    const hasCore = row.revenue !== null || row.netIncome !== null || row.operatingCashFlow !== null || row.equity !== null;
    if (hasCore) rows.push(row);
  }
  return rows;
}

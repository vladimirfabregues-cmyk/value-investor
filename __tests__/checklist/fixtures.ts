import { emptyRow, type AnnualRow, type ChecklistContext } from "@/lib/checklist/types";

/** One fiscal year; unspecified fields stay null. */
export function row(end: string, values: Partial<Omit<AnnualRow, "end">> = {}): AnnualRow {
  return { ...emptyRow(end), ...values };
}

/**
 * A steady, high-return business: sales +6% a year, 25% operating margin, no
 * debt, modest capex, shares shrinking, payouts within free cash flow.
 */
export function qualityYears(n = 10, firstYear = 2016): AnnualRow[] {
  return Array.from({ length: n }, (_, i) => {
    const revenue = 1000 * 1.06 ** i;
    const operatingIncome = revenue * 0.25;
    const netIncome = operatingIncome * 0.78;
    return row(`${firstYear + i}-12-31`, {
      revenue,
      grossProfit: revenue * 0.6,
      operatingIncome,
      pretaxIncome: operatingIncome,
      incomeTax: operatingIncome * 0.22,
      netIncome,
      depreciation: revenue * 0.03,
      sbc: netIncome * 0.03,
      operatingCashFlow: netIncome * 1.15,
      capex: netIncome * 0.2,
      buybacks: netIncome * 0.3,
      dividends: netIncome * 0.4,
      impairments: 0,
      restructuring: 0,
      dilutedShares: 100 * 0.99 ** i,
      equity: 1200 + 80 * i,
      totalDebt: 0,
      currentDebt: 0,
      cash: 300 + 20 * i,
      receivables: revenue * 0.12,
      inventory: revenue * 0.08,
      pensionDeficit: 0,
    });
  });
}

export function context(overrides: Partial<ChecklistContext> = {}): ChecklistContext {
  return {
    asOf: "2026-12-05",
    kind: "operating",
    marketCap: 10_000,
    priceNow: 100,
    fxToListing: 1,
    events: { list: [], coveredFrom: "2015-01-01" },
    prices: null,
    ...overrides,
  };
}

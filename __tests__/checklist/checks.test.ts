import { describe, expect, it } from "vitest";

import {
  checkAuditorChange, checkCapitalIntensity, checkCashConversion, checkDebtLoad, checkLateFiling, checkLossYears,
  checkMarginStability, checkNearTermDebt, checkPayoutsCovered, checkPension, checkRecurringCharges, checkRestatement,
  checkRetainedEarnings, checkReturnsOnCapital, checkSalesTrend, checkShareCount, checkStockPay, checkWorkingCapital,
  checkWritedowns, closeAt, looksLikeSplit, median,
} from "@/lib/checklist/checks";
import type { FilingEvent } from "@/lib/checklist/types";
import { context, qualityYears, row } from "./fixtures";

const ev = (kind: FilingEvent["kind"], date: string): FilingEvent => ({ kind, date, form: "8-K", accession: `${kind}-${date}` });
const withEvents = (...list: FilingEvent[]) => context({ events: { list, coveredFrom: "2015-01-01" } });

/** Years with the given values for one field (other fields null). */
const years = (field: string, values: Array<number | null>, firstYear = 2016) =>
  values.map((v, i) => row(`${firstYear + i}-12-31`, { [field]: v }));

describe("kill screen: SEC filing history", () => {
  it("fails a restatement in the last five years as critical, not an older one", () => {
    expect(checkRestatement(withEvents(ev("non_reliance", "2023-02-16")))).toMatchObject({ status: "fail", severity: "critical" });
    expect(checkRestatement(withEvents(ev("non_reliance", "2018-11-15"))).status).toBe("pass");
    expect(checkRestatement(context({ events: null }))).toMatchObject({ status: "na", note: "us_only" });
  });

  it("treats a late annual report as major and a late quarterly one as minor", () => {
    expect(checkLateFiling(withEvents(ev("late_annual", "2024-08-30")))).toMatchObject({ status: "fail", severity: "major" });
    expect(checkLateFiling(withEvents(ev("late_quarterly", "2026-12-04")))).toMatchObject({ status: "fail", severity: "minor" });
    expect(checkLateFiling(withEvents(ev("late_annual", "2022-01-10"))).status).toBe("pass");
  });

  it("escalates an auditor change near a late filing or restatement", () => {
    expect(checkAuditorChange(withEvents(ev("auditor_change", "2024-04-10")))).toMatchObject({ status: "fail", severity: "minor" });
    expect(checkAuditorChange(withEvents(ev("auditor_change", "2023-04-10"))).status).toBe("pass");
    const pattern = checkAuditorChange(withEvents(ev("auditor_change", "2024-10-30"), ev("late_annual", "2024-08-30")));
    expect(pattern).toMatchObject({ status: "fail", severity: "major", note: "with_late_or_restated" });
    expect(pattern.evidence).toHaveLength(2);
    expect(checkAuditorChange(withEvents()).status).toBe("pass");
  });

  it("reports how far back the filing history reaches", () => {
    const r = checkRestatement(context({ events: { list: [], coveredFrom: "2023-06-01" } }));
    expect(r).toMatchObject({ status: "pass", from: "2023-06-01", to: "2026-12-05" });
  });
});

describe("kill screen: balance sheet and losses", () => {
  const fcfYears = (fcf: number) => [0, 1, 2].map((i) => row(`${2023 + i}-12-31`, { operatingCashFlow: fcf + 10, capex: 10 }));

  it("grades net debt in years of free cash flow", () => {
    const at = (debt: number, cash: number, fcf: number) => {
      const rows = fcfYears(fcf);
      Object.assign(rows[2], { totalDebt: debt, cash });
      return checkDebtLoad(rows);
    };
    expect(at(100, 200, 50)).toMatchObject({ status: "pass", note: "net_cash" });
    expect(at(400, 0, 100)).toMatchObject({ status: "pass", value: 4 });
    expect(at(700, 0, 100)).toMatchObject({ status: "fail", severity: "minor" });
    expect(at(900, 0, 100)).toMatchObject({ status: "fail", severity: "major" });
    expect(at(100, 0, -5)).toMatchObject({ status: "fail", severity: "major", note: "no_fcf" });
    expect(checkDebtLoad([row("2025-12-31")]).status).toBe("insufficient");
  });

  it("counts loss years against the record's length", () => {
    expect(checkLossYears(years("netIncome", [1, 2, 3, 4])).status).toBe("pass");
    expect(checkLossYears(years("netIncome", [1, -2, 3, 4]))).toMatchObject({ severity: "minor", value: 1, outOf: 4 });
    expect(checkLossYears(years("netIncome", [1, -2, -3, 4]))).toMatchObject({ severity: "major" });
    expect(checkLossYears(years("netIncome", [1, 2])).status).toBe("insufficient");
  });
});

describe("business and moat", () => {
  it("passes high, steady returns on invested capital", () => {
    const r = checkReturnsOnCapital(qualityYears(), context());
    expect(r.status).toBe("pass");
    expect(r.note).toBe("roic");
    expect(r.value!).toBeGreaterThan(15);
  });

  it("falls back to ROE when debt is unknown and uses lower bars for banks and utilities", () => {
    const rows = qualityYears(5).map((r) => ({ ...r, totalDebt: null }));
    expect(checkReturnsOnCapital(rows, context()).note).toBe("roe");
    const roe = (pct: number) => [0, 1, 2, 3].map((i) => row(`${2022 + i}-12-31`, { netIncome: pct, equity: 100 }));
    expect(checkReturnsOnCapital(roe(13), context({ kind: "bank" })).status).toBe("pass");
    expect(checkReturnsOnCapital(roe(10), context({ kind: "bank" }))).toMatchObject({ severity: "minor" });
    expect(checkReturnsOnCapital(roe(10), context({ kind: "utility" })).status).toBe("pass");
    expect(checkReturnsOnCapital(roe(13), context())).toMatchObject({ severity: "minor" });
  });

  it("fails a poor year even when the median is high", () => {
    const rows = qualityYears(6);
    rows[3] = { ...rows[3], operatingIncome: rows[3].revenue! * 0.02 };
    expect(checkReturnsOnCapital(rows, context())).toMatchObject({ status: "fail", severity: "minor" });
  });

  it("grades how widely operating margins swing around their median", () => {
    const margins = (ms: number[]) => ms.map((m, i) => row(`${2016 + i}-12-31`, { revenue: 100, operatingIncome: m }));
    expect(checkMarginStability(margins([20, 22, 21, 24]))).toMatchObject({ status: "pass", value: 21.5 });
    expect(checkMarginStability(margins([10, 15, 18, 20]))).toMatchObject({ severity: "minor" });
    expect(checkMarginStability(margins([5, 25, 10, 20]))).toMatchObject({ severity: "major" });
    expect(checkMarginStability(margins([-5, -2, 1]))).toMatchObject({ severity: "major" });
    // No operating line: gross margin instead.
    const gross = [40, 41, 42].map((g, i) => row(`${2016 + i}-12-31`, { revenue: 100, grossProfit: g }));
    expect(checkMarginStability(gross)).toMatchObject({ status: "pass", note: "gross" });
  });

  it("measures capital intensity as capex over operating cash flow", () => {
    const at = (capex: number, ocf = 100) => checkCapitalIntensity([0, 1, 2].map((i) => row(`${2020 + i}-12-31`, { capex, operatingCashFlow: ocf })));
    expect(at(30).status).toBe("pass");
    expect(at(50)).toMatchObject({ severity: "minor" });
    expect(at(80)).toMatchObject({ severity: "major" });
    expect(at(10, -5)).toMatchObject({ severity: "major", note: "negative_ocf" });
  });
});

describe("alignment and capital allocation", () => {
  it("grades the yearly change in diluted shares", () => {
    expect(checkShareCount(years("dilutedShares", [100, 99, 98, 97])).status).toBe("pass");
    expect(checkShareCount(years("dilutedShares", [100, 101, 102, 103.5]))).toMatchObject({ severity: "minor" });
    expect(checkShareCount(years("dilutedShares", [100, 105, 110, 116]))).toMatchObject({ severity: "major" });
  });

  it("refuses to grade a series with what looks like an unrestated split", () => {
    expect(checkShareCount(years("dilutedShares", [100, 100, 400, 401]))).toMatchObject({ status: "insufficient", note: "split_break" });
    expect(looksLikeSplit(4.01)).toBe(true);
    expect(looksLikeSplit(0.5)).toBe(true);
    expect(looksLikeSplit(1.53)).toBe(false);
  });

  it("checks payouts against free cash flow (earnings for banks and utilities)", () => {
    const at = (paid: number, kind: "operating" | "bank" = "operating") =>
      checkPayoutsCovered(
        [0, 1, 2].map((i) => row(`${2020 + i}-12-31`, { operatingCashFlow: 120, capex: 20, netIncome: 50, dividends: paid / 2, buybacks: paid / 2 })),
        context({ kind }),
      );
    expect(at(90)).toMatchObject({ status: "pass", value: 90, note: "vs_fcf" });
    expect(at(120)).toMatchObject({ severity: "minor" });
    expect(at(140)).toMatchObject({ severity: "major" });
    expect(at(0)).toMatchObject({ status: "pass", note: "no_payouts" });
    expect(at(60, "bank")).toMatchObject({ severity: "minor", note: "vs_earnings" });
  });

  it("weighs stock pay against free cash flow and says when it is not reported", () => {
    const at = (sbc: number | null) => checkStockPay([0, 1, 2].map((i) => row(`${2020 + i}-12-31`, { operatingCashFlow: 110, capex: 10, sbc })), context());
    expect(at(10).status).toBe("pass");
    expect(at(0)).toMatchObject({ status: "pass", value: 0, note: "vs_fcf" });
    expect(at(30)).toMatchObject({ severity: "minor" });
    expect(at(50)).toMatchObject({ severity: "major" });
    expect(at(null)).toMatchObject({ status: "insufficient", note: "not_reported" });
  });

  it("compares write-downs with the profits of the period", () => {
    const at = (imp: number | null) => checkWritedowns([0, 1, 2].map((i) => row(`${2020 + i}-12-31`, { netIncome: 100, impairments: imp })));
    expect(at(null)).toMatchObject({ status: "pass", note: "none_reported" });
    expect(at(1)).toMatchObject({ status: "pass" });
    expect(at(10)).toMatchObject({ severity: "minor" });
    expect(at(30)).toMatchObject({ severity: "major" });
  });
});

describe("retained-earnings (market value) test", () => {
  const prices = { start: "2015-01", closes: Array.from({ length: 144 }, (_, i) => 10 + i) };

  it("reads the month-end close for a fiscal year end", () => {
    expect(closeAt(prices, "2015-01-31")).toBe(10);
    expect(closeAt(prices, "2016-12-31")).toBe(33);
    // A 52/53-week year ending on 2 January belongs to December's close.
    expect(closeAt(prices, "2017-01-02")).toBe(33);
    expect(closeAt({ start: "2020-01", closes: [5] }, "2016-12-31")).toBeNull();
  });

  /** Five years; net income 50, dividends 20 → 30 retained a year, 150 over the record. */
  const record = (shares: number[]) =>
    shares.map((s, i) => row(`${2016 + i}-12-31`, { netIncome: 50, dividends: 20, dilutedShares: s }));

  it("passes when the share price rose by more than the earnings kept per share", () => {
    // Price 33 → 81 (Dec 2016 → Dec 2020) = 48 a share; 10 shares now → 480 of value for 120 retained.
    const r = checkRetainedEarnings(record([10, 10, 10, 10, 10]), context({ prices, marketCap: 1000, priceNow: 100 }));
    expect(r).toMatchObject({ status: "pass", value: 4 });
  });

  it("puts retained earnings on today's share basis through the filings' own counts", () => {
    // Shares halve through buybacks: earlier years' retained earnings count for fewer of today's shares.
    const r = checkRetainedEarnings(record([20, 20, 20, 20, 10]), context({ prices, marketCap: 1000, priceNow: 100 }));
    expect(r.value).toBe(6.4);
  });

  it("needs prices and a five-year record, and skips companies that keep nothing", () => {
    expect(checkRetainedEarnings(record([1, 1, 1, 1, 1]), context())).toMatchObject({ status: "insufficient", note: "no_prices" });
    expect(checkRetainedEarnings(record([1, 1, 1]), context({ prices }))).toMatchObject({ status: "insufficient", note: "short_record" });
    const payout = record([1, 1, 1, 1, 1]).map((r) => ({ ...r, dividends: 60 }));
    expect(checkRetainedEarnings(payout, context({ prices }))).toMatchObject({ status: "na", note: "nothing_retained" });
  });

  it("fails when value created falls short of what was retained", () => {
    const falling = { start: "2015-01", closes: Array.from({ length: 144 }, (_, i) => 200 - i) };
    expect(checkRetainedEarnings(record([10, 10, 10, 10, 10]), context({ prices: falling, marketCap: 1000, priceNow: 100 })))
      .toMatchObject({ status: "fail", severity: "major" });
  });
});

describe("accounting quality", () => {
  it("checks that profits turn into cash after stock pay", () => {
    const at = (ocf: number, sbc: number | null = 0) =>
      checkCashConversion([0, 1, 2].map((i) => row(`${2020 + i}-12-31`, { netIncome: 100, operatingCashFlow: ocf, sbc })));
    expect(at(120, 10)).toMatchObject({ status: "pass", value: 1.1 });
    expect(at(90)).toMatchObject({ severity: "minor" });
    expect(at(60)).toMatchObject({ severity: "major" });
    expect(at(120, null).note).toBe("sbc_missing");
    const losses = [0, 1, 2].map((i) => row(`${2020 + i}-12-31`, { netIncome: -10, operatingCashFlow: 5 }));
    expect(checkCashConversion(losses)).toMatchObject({ status: "na", note: "no_profit" });
  });

  it("flags receivables and stock growing faster than sales", () => {
    const at = (wcGrowth: number, n = 6) =>
      checkWorkingCapital(Array.from({ length: n }, (_, i) => row(`${2016 + i}-12-31`, { revenue: 1000 * 1.05 ** i, receivables: 150 * wcGrowth ** i })));
    expect(at(1.05).status).toBe("pass");
    expect(at(1.1)).toMatchObject({ severity: "minor" });
    expect(at(1.15)).toMatchObject({ severity: "major" });
    // On a four-year record the same gap is only a minor failure.
    expect(at(1.15, 4)).toMatchObject({ severity: "minor", note: "short_record" });
    expect(checkWorkingCapital(years("revenue", [1, 2, 3]))).toMatchObject({ status: "insufficient" });
  });

  it("counts the years with material restructuring or impairment charges", () => {
    const at = (charges: number[]) =>
      checkRecurringCharges(charges.map((c, i) => row(`${2021 + i}-12-31`, { revenue: 1000, operatingIncome: 200, restructuring: c, impairments: 0 })));
    expect(at([0, 20, 0, 0, 0]).status).toBe("pass");
    expect(at([20, 20, 20, 0, 0])).toMatchObject({ severity: "minor", value: 3, outOf: 5 });
    expect(at([20, 20, 20, 20, 0])).toMatchObject({ severity: "major" });
    // Below 5% of operating profit a charge is not counted.
    expect(at([9, 9, 9, 9, 9]).status).toBe("pass");
  });
});

describe("durability", () => {
  it("grades sales growth over the record", () => {
    const at = (g: number, n = 10) => checkSalesTrend(Array.from({ length: n }, (_, i) => row(`${2016 + i}-12-31`, { revenue: 100 * g ** i })));
    expect(at(1.05).status).toBe("pass");
    expect(at(1.0)).toMatchObject({ severity: "minor" });
    expect(at(0.95)).toMatchObject({ severity: "major" });
    expect(at(0.95, 4)).toMatchObject({ severity: "minor", note: "short_record" });
  });

  it("covers debt due within a year with cash and a year of free cash flow", () => {
    const at = (values: Partial<Parameters<typeof row>[1]>) => checkNearTermDebt([row("2025-12-31", values)]);
    expect(at({ totalDebt: 0 })).toMatchObject({ status: "pass", note: "no_debt" });
    expect(at({ totalDebt: 100, currentDebt: 0 })).toMatchObject({ status: "pass", note: "none_due" });
    expect(at({ totalDebt: 100, currentDebt: 50, cash: 30, operatingCashFlow: 40, capex: 10 })).toMatchObject({ status: "pass", value: 1.2 });
    expect(at({ totalDebt: 100, currentDebt: 100, cash: 30, operatingCashFlow: 40, capex: 10 })).toMatchObject({ severity: "minor" });
    expect(at({ totalDebt: 100, currentDebt: 100, cash: 10 })).toMatchObject({ severity: "major" });
    expect(at({ totalDebt: 100 }).status).toBe("insufficient");
  });

  it("weighs a pension deficit against the market value, in one currency", () => {
    const at = (deficit: number | null, fxToListing = 1) => checkPension([row("2025-12-31", { pensionDeficit: deficit })], context({ marketCap: 1000, fxToListing }));
    expect(at(null)).toMatchObject({ status: "pass", note: "none_reported" });
    expect(at(40).status).toBe("pass");
    expect(at(100)).toMatchObject({ severity: "minor" });
    expect(at(100, 2)).toMatchObject({ severity: "major" });
  });
});

describe("helpers", () => {
  it("takes the median of odd and even samples", () => {
    expect(median([3, 1, 2])).toBe(2);
    expect(median([4, 1, 3, 2])).toBe(2.5);
  });
});

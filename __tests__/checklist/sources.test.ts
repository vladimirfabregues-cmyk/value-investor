import { describe, expect, it } from "vitest";

import { buildEdgarAnnual, chainShares, type EdgarFact } from "@/lib/checklist/edgar-annual";
import { filingUrl, parseSubmissions } from "@/lib/checklist/edgar-events";
import { mergeAnnual } from "@/lib/checklist/merge";
import { buildYahooAnnual, toYmd } from "@/lib/checklist/yahoo-annual";
import { row } from "./fixtures";

const fact = (start: string | undefined, end: string, val: number, accn: string, filed: string, form = "10-K"): EdgarFact => ({
  ...(start ? { start } : {}), end, val, accn, filed, form,
});

/** A minimal companyfacts document. */
const facts = (gaap: Record<string, Record<string, EdgarFact[]>>) => ({
  facts: { "us-gaap": Object.fromEntries(Object.entries(gaap).map(([c, units]) => [c, { units }])) },
});

describe("SEC company facts → annual rows", () => {
  it("reads one-year periods from annual reports and ignores quarters and 10-Qs", () => {
    const out = buildEdgarAnnual(facts({
      NetIncomeLoss: {
        USD: [
          fact("2023-01-01", "2023-12-31", 100, "a23", "2024-02-10"),
          fact("2024-01-01", "2024-12-31", 120, "a24", "2025-02-10"),
          fact("2024-10-01", "2024-12-31", 40, "a24", "2025-02-10"),
          fact("2025-01-01", "2025-06-30", 70, "q25", "2025-08-01", "10-Q"),
        ],
      },
    }));
    expect(out?.rows.map((r) => [r.end, r.netIncome])).toEqual([["2023-12-31", 100], ["2024-12-31", 120]]);
    expect(out?.currency).toBe("USD");
  });

  it("takes the most recently filed figure when a year was restated", () => {
    const out = buildEdgarAnnual(facts({
      Revenues: {
        USD: [
          fact("2023-01-01", "2023-12-31", 500, "a23", "2024-02-10"),
          fact("2023-01-01", "2023-12-31", 480, "a24", "2025-02-10"),
          fact("2024-01-01", "2024-12-31", 550, "a24", "2025-02-10"),
        ],
      },
    }));
    expect(out?.rows.map((r) => r.revenue)).toEqual([480, 550]);
  });

  it("falls back to the next tag year by year when a company switched tags", () => {
    const out = buildEdgarAnnual(facts({
      SalesRevenueNet: { USD: [fact("2016-01-01", "2016-12-31", 900, "a16", "2017-02-10")] },
      RevenueFromContractWithCustomerExcludingAssessedTax: { USD: [fact("2017-01-01", "2017-12-31", 950, "a17", "2018-02-10")] },
    }));
    expect(out?.rows.map((r) => r.revenue)).toEqual([900, 950]);
  });

  it("builds debt, cash and impairments from their parts", () => {
    const out = buildEdgarAnnual(facts({
      NetIncomeLoss: { USD: [fact("2024-01-01", "2024-12-31", 10, "a", "2025-02-01")] },
      LongTermDebtNoncurrent: { USD: [fact(undefined, "2024-12-31", 300, "a", "2025-02-01")] },
      LongTermDebtCurrent: { USD: [fact(undefined, "2024-12-31", 50, "a", "2025-02-01")] },
      ShortTermBorrowings: { USD: [fact(undefined, "2024-12-31", 20, "a", "2025-02-01")] },
      CashAndCashEquivalentsAtCarryingValue: { USD: [fact(undefined, "2024-12-31", 40, "a", "2025-02-01")] },
      ShortTermInvestments: { USD: [fact(undefined, "2024-12-31", 15, "a", "2025-02-01")] },
      GoodwillImpairmentLoss: { USD: [fact("2024-01-01", "2024-12-31", 8, "a", "2025-02-01")] },
      PaymentsForRepurchaseOfCommonStock: { USD: [fact("2024-01-01", "2024-12-31", 5, "a", "2025-02-01")] },
    }));
    const r = out!.rows[0];
    expect(r.totalDebt).toBe(370);
    expect(r.currentDebt).toBe(70);
    expect(r.cash).toBe(55);
    expect(r.impairments).toBe(8);
    expect(r.buybacks).toBe(5);
  });

  it("returns null for filers without US GAAP facts", () => {
    expect(buildEdgarAnnual({ facts: { "ifrs-full": {} } })).toBeNull();
    expect(buildEdgarAnnual({})).toBeNull();
  });
});

describe("chainShares", () => {
  it("restates counts filed before a split onto the latest basis using overlapping years", () => {
    const fyes = ["2020-12-31", "2021-12-31", "2022-12-31", "2023-12-31"];
    const d = (y: number) => [`${y}-01-01`, `${y}-12-31`] as const;
    const shares: EdgarFact[] = [
      // 10-K for 2021 (old basis): 2021, 2020
      fact(...d(2021), 100, "k21", "2022-02-01"), fact(...d(2020), 101, "k21", "2022-02-01"),
      // 10-K for 2022 (old basis): 2022, 2021
      fact(...d(2022), 99, "k22", "2023-02-01"), fact(...d(2021), 100, "k22", "2023-02-01"),
      // 4-for-1 split in 2023; the 10-K for 2023 restates 2022 only
      fact(...d(2023), 392, "k23", "2024-02-01"), fact(...d(2022), 396, "k23", "2024-02-01"),
    ];
    expect(chainShares(shares, fyes)).toEqual([404, 400, 396, 392]);
  });

  it("leaves a year it cannot bridge as filed", () => {
    expect(chainShares([fact("2020-01-01", "2020-12-31", 50, "x", "2021-02-01")], ["2020-12-31"])).toEqual([50]);
  });
});

describe("SEC filing index → warning events", () => {
  const subs = {
    filings: {
      recent: {
        form: ["10-Q", "NT 10-Q", "8-K/A", "8-K", "8-K", "10-K", "NT 10-K", "8-K", "10-K"],
        filingDate: ["2025-05-01", "2025-02-11", "2024-11-25", "2024-11-18", "2024-10-30", "2024-10-15", "2024-08-30", "2018-11-15", "2018-08-30"],
        items: ["", "", "4.01,9.01", "4.01,8.01", "2.02,9.01", "", "", "2.02,4.02", ""],
        accessionNumber: ["q", "ntq", "ka", "k1", "k2", "annual24", "ntk", "k3", "annual18"],
      },
    },
  };

  it("finds restatements, auditor changes and late filings, newest first", () => {
    const parsed = parseSubmissions(subs)!;
    expect(parsed.events.list.map((e) => [e.kind, e.date])).toEqual([
      ["late_quarterly", "2025-02-11"],
      ["auditor_change", "2024-11-18"],
      ["late_annual", "2024-08-30"],
      ["non_reliance", "2018-11-15"],
    ]);
    expect(parsed.events.coveredFrom).toBe("2018-08-30");
    expect(parsed.latestAnnual).toEqual({ accession: "annual24", date: "2024-10-15", form: "10-K" });
  });

  it("returns null for an empty index and builds filing links", () => {
    expect(parseSubmissions({})).toBeNull();
    expect(filingUrl("0001375365", "0001375365-24-000036")).toBe(
      "https://www.sec.gov/Archives/edgar/data/1375365/000137536524000036/",
    );
  });
});

describe("Yahoo annual statements → annual rows", () => {
  const input = {
    financials: [
      { date: "2021-12-31T00:00:00.000Z", periodType: "12M", dilutedEPS: 1 },
      { date: "2022-12-31T00:00:00.000Z", periodType: "12M", totalRevenue: 1000, operatingIncome: 200, netIncome: 150, dilutedAverageShares: 50 },
      { date: "2023-12-31T00:00:00.000Z", periodType: "12M", totalRevenue: 1100, operatingIncome: 230, netIncome: 170, dilutedAverageShares: 49 },
    ],
    balanceSheet: [
      { date: new Date("2022-12-31"), periodType: "12M", totalAssets: 2000, stockholdersEquity: 900 },
      { date: new Date("2023-12-31"), periodType: "12M", totalAssets: 2100, stockholdersEquity: 950, totalDebt: 300, currentDebt: 40 },
    ],
    cashFlow: [
      { date: "2021-12-31T00:00:00.000Z", periodType: "12M", saleOfInvestmentProperties: 3, netOtherFinancingCharges: 1, operatingGainsLosses: 2, proceedsFromStockOptionExercised: 4, changeInPayable: 5 },
      { date: "2022-12-31T00:00:00.000Z", periodType: "12M", operatingCashFlow: 180, capitalExpenditure: -40, cashDividendsPaid: -60 },
      { date: "2023-12-31T00:00:00.000Z", periodType: "12M", operatingCashFlow: 200, capitalExpenditure: -45, repurchaseOfCapitalStock: -30, cashDividendsPaid: -65 },
    ],
  };

  it("joins the three statements by year and skips Yahoo's stub year", () => {
    const rows = buildYahooAnnual(input);
    expect(rows.map((r) => r.end)).toEqual(["2022-12-31", "2023-12-31"]);
    expect(rows[1]).toMatchObject({ revenue: 1100, netIncome: 170, equity: 950, totalDebt: 300, currentDebt: 40, dilutedShares: 49 });
  });

  it("stores outflows as positive amounts and reads absent one-off flows as none", () => {
    const [y22, y23] = buildYahooAnnual(input);
    expect(y23).toMatchObject({ capex: 45, buybacks: 30, dividends: 65, impairments: 0, restructuring: 0 });
    expect(y22.buybacks).toBe(0);
    // A balance sheet with no debt line is a debt-free company; a missing SBC line stays unknown.
    expect(y22).toMatchObject({ totalDebt: 0, currentDebt: 0, sbc: null });
  });

  it("normalises Yahoo's date formats", () => {
    expect(toYmd(new Date("2024-06-30T00:00:00Z"))).toBe("2024-06-30");
    expect(toYmd(1719705600)).toBe("2024-06-30");
    expect(toYmd("nonsense")).toBeNull();
  });
});

describe("mergeAnnual", () => {
  it("keeps SEC figures, fills their gaps from Yahoo and appends a newer Yahoo year", () => {
    const sec = [row("2023-12-30", { revenue: 100, netIncome: 10, operatingCashFlow: 12 }), row("2024-12-28", { revenue: 110, netIncome: null, operatingCashFlow: 13 })];
    const yahoo = [row("2024-12-31", { revenue: 999, netIncome: 11, sbc: 2 }), row("2025-12-31", { revenue: 120, netIncome: 12, operatingCashFlow: 14 })];
    const out = mergeAnnual(sec, yahoo);
    expect(out.source).toBe("SEC+YAHOO");
    expect(out.rows.map((r) => [r.end, r.revenue, r.netIncome, r.sbc])).toEqual([
      ["2023-12-30", 100, 10, null],
      ["2024-12-28", 110, 11, 2],
      ["2025-12-31", 120, 12, null],
    ]);
    // Cash-flow statements exist, so absent buybacks and dividends read as none.
    expect(out.rows[0].buybacks).toBe(0);
  });

  it("uses Yahoo alone outside the US and keeps at most ten years", () => {
    const yahoo = Array.from({ length: 12 }, (_, i) => row(`${2014 + i}-12-31`, { revenue: i }));
    const out = mergeAnnual(null, yahoo);
    expect(out.source).toBe("YAHOO");
    expect(out.rows).toHaveLength(10);
    expect(out.rows[0].end).toBe("2016-12-31");
    expect(mergeAnnual([], []).source).toBeNull();
  });
});

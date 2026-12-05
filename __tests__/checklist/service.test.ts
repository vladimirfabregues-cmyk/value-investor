import { beforeEach, describe, expect, it, vi } from "vitest";

const db = vi.hoisted(() => ({ findUnique: vi.fn(), upsert: vi.fn() }));
const sec = vi.hoisted(() => ({ resolveCik: vi.fn(), secJson: vi.fn() }));
const yahoo = vi.hoisted(() => ({ fetchMonthlyCloses: vi.fn() }));

vi.mock("@/lib/db/client", () => ({ prisma: { companyChecklist: db } }));
vi.mock("@/lib/checklist/sec-client", () => ({
  resolveCik: sec.resolveCik,
  secJson: sec.secJson,
  submissionsUrl: (cik: string) => `subs/${cik}`,
  companyFactsUrl: (cik: string) => `facts/${cik}`,
}));
vi.mock("@/lib/finance/yahoo-provider", () => ({ fetchMonthlyCloses: yahoo.fetchMonthlyCloses }));

import { loadChecklistInputs, runChecklist, SEC_PARSER_VERSION } from "@/lib/checklist/service";
import type { NormalizedFinancialDataset } from "@/types/finance";

const NOW = new Date("2026-12-05T08:00:00Z");
const daysAgo = (d: number) => new Date(NOW.getTime() - d * 86_400_000);

const SUBMISSIONS = {
  filings: { recent: { form: ["10-K", "8-K"], filingDate: ["2026-02-10", "2025-06-01"], items: ["", "4.01"], accessionNumber: ["annual-2025", "k1"] } },
};
const FACTS = {
  facts: {
    "us-gaap": {
      NetIncomeLoss: { units: { USD: [2022, 2023, 2024, 2025].map((y) => ({ start: `${y}-01-01`, end: `${y}-12-31`, val: 100, accn: "a", form: "10-K", filed: `${y + 1}-02-01` })) } },
    },
  },
};

function secAnswers() {
  sec.secJson.mockImplementation(async (url: string) => (url.startsWith("subs/") ? SUBMISSIONS : FACTS));
}

beforeEach(() => {
  vi.clearAllMocks();
  db.upsert.mockResolvedValue({});
  sec.resolveCik.mockResolvedValue("0000000001");
  yahoo.fetchMonthlyCloses.mockResolvedValue({ start: "2015-01", closes: Array.from({ length: 144 }, (_, i) => 10 + i) });
});

describe("loadChecklistInputs", () => {
  it("does not call the SEC for listings outside the US", async () => {
    db.findUnique.mockResolvedValue(null);
    const inputs = await loadChecklistInputs("ULVR.L", NOW);
    expect(inputs).toMatchObject({ cik: null, secAnnual: null, events: null });
    expect(sec.secJson).not.toHaveBeenCalled();
  });

  it("downloads filings and figures the first time and records what it used", async () => {
    db.findUnique.mockResolvedValue(null);
    secAnswers();
    const inputs = await loadChecklistInputs("MCO", NOW);
    expect(sec.secJson.mock.calls.map((c) => c[0])).toEqual(["subs/0000000001", "facts/0000000001"]);
    expect(inputs.secAnnual).toHaveLength(4);
    expect(inputs.events?.list).toEqual([{ kind: "auditor_change", date: "2025-06-01", form: "8-K", accession: "k1" }]);
    expect(inputs.update).toMatchObject({ cik: "0000000001", secCheckedAt: NOW, secAnnualAccn: "annual-2025", secParser: SEC_PARSER_VERSION });
  });

  it("reuses a copy checked this week without asking the SEC again", async () => {
    db.findUnique.mockResolvedValue({ cik: "0000000001", secCheckedAt: daysAgo(2), secAnnual: [{ end: "2025-12-31" }], secEvents: { list: [], coveredFrom: "2020-01-01" } });
    const inputs = await loadChecklistInputs("MCO", NOW);
    expect(sec.secJson).not.toHaveBeenCalled();
    expect(inputs.secAnnual).toHaveLength(1);
    expect(inputs.events).toEqual({ list: [], coveredFrom: "2020-01-01" });
  });

  it("re-reads the filing index weekly but the figures only after a new annual report", async () => {
    db.findUnique.mockResolvedValue({
      cik: "0000000001", secCheckedAt: daysAgo(7), secAnnualAccn: "annual-2025", secParser: SEC_PARSER_VERSION,
      secAnnual: [{ end: "2025-12-31" }], secEvents: { list: [], coveredFrom: "2020-01-01" },
    });
    secAnswers();
    const inputs = await loadChecklistInputs("MCO", NOW);
    expect(sec.secJson.mock.calls.map((c) => c[0])).toEqual(["subs/0000000001"]);
    expect(inputs.update).not.toHaveProperty("secAnnual");
    expect(inputs.events?.list).toHaveLength(1);
  });

  it("falls back to the cached copy when the SEC cannot be reached", async () => {
    db.findUnique.mockResolvedValue({ cik: "0000000001", secCheckedAt: daysAgo(8), secAnnual: [{ end: "2025-12-31" }], secEvents: { list: [], coveredFrom: "2020-01-01" } });
    sec.secJson.mockRejectedValue(new Error("SEC 503"));
    const inputs = await loadChecklistInputs("MCO", NOW);
    expect(inputs.secAnnual).toHaveLength(1);
    expect(inputs.events).not.toBeNull();
    expect(inputs.update).toEqual({});
  });

  it("remembers tickers the SEC does not list", async () => {
    db.findUnique.mockResolvedValue(null);
    sec.resolveCik.mockResolvedValue(null);
    expect((await loadChecklistInputs("ZZZZ", NOW)).update).toEqual({ cik: null, secCheckedAt: NOW });
    db.findUnique.mockResolvedValue({ cik: null, secCheckedAt: daysAgo(3) });
    sec.resolveCik.mockClear();
    await loadChecklistInputs("ZZZZ", NOW);
    expect(sec.resolveCik).not.toHaveBeenCalled();
  });
});

describe("runChecklist", () => {
  const year = (y: number) => ({ date: `${y}-12-31T00:00:00.000Z`, periodType: "12M" });
  const dataset = {
    ticker: "AUTO.L",
    sector: "Communication Services",
    industry: "Internet Content & Information",
    price: 5.5,
    market_cap: 5_000,
    last_split: null,
    statements: {
      financials: [2022, 2023, 2024, 2025].map((y) => ({ ...year(y), totalRevenue: 1000, operatingIncome: 300, netIncome: 220, pretaxIncome: 290, taxProvision: 70, dilutedAverageShares: 900 })),
      balanceSheet: [2022, 2023, 2024, 2025].map((y) => ({ ...year(y), totalAssets: 2000, stockholdersEquity: 900, totalDebt: 50, currentDebt: 0, cashAndCashEquivalents: 60, accountsReceivable: 100 })),
      cashFlow: [2022, 2023, 2024, 2025].map((y) => ({ ...year(y), operatingCashFlow: 260, capitalExpenditure: -20, cashDividendsPaid: -90, repurchaseOfCapitalStock: -80, stockBasedCompensation: 10 })),
      currency: "GBP",
      fxToListing: 1,
    },
  } as unknown as NormalizedFinancialDataset;

  it("computes from Yahoo's statements outside the US and saves the result", async () => {
    db.findUnique.mockResolvedValue(null);
    const result = await runChecklist({ ticker: "AUTO.L", dataset, isFund: false, inputs: null, now: NOW });
    expect(result).toMatchObject({ outcome: "PASS", years: 4, source: "YAHOO", eventsChecked: false });
    expect(yahoo.fetchMonthlyCloses).toHaveBeenCalledWith("AUTO.L", 11);
    const saved = db.upsert.mock.calls[0][0];
    expect(saved.where).toEqual({ ticker: "AUTO.L" });
    expect(saved.create).toMatchObject({ ticker: "AUTO.L", computedAt: NOW, result: expect.objectContaining({ outcome: "PASS", cik: null }) });
  });

  it("keeps cached prices until a new year end or a split", async () => {
    const prices = { start: "2015-01", closes: Array.from({ length: 140 }, () => 5) }; // to 2026-08
    const cache = { cik: null, secCheckedAt: null, prices, pricesAt: daysAgo(30) };
    await runChecklist({ ticker: "AUTO.L", dataset, isFund: false, inputs: { cache, cik: null, secAnnual: null, events: null, update: {} } as never, now: NOW });
    expect(yahoo.fetchMonthlyCloses).not.toHaveBeenCalled();
    const split = { ...dataset, last_split: { at: daysAgo(5).toISOString(), ratio: 2 } } as NormalizedFinancialDataset;
    await runChecklist({ ticker: "AUTO.L", dataset: split, isFund: false, inputs: { cache, cik: null, secAnnual: null, events: null, update: {} } as never, now: NOW });
    expect(yahoo.fetchMonthlyCloses).toHaveBeenCalledTimes(1);
  });

  it("marks closed-end funds as not graded and never throws", async () => {
    db.findUnique.mockResolvedValue(null);
    expect(await runChecklist({ ticker: "FUND.L", dataset, isFund: true, inputs: null, now: NOW })).toMatchObject({ outcome: "NA" });
    db.findUnique.mockRejectedValue(new Error("db down"));
    db.upsert.mockRejectedValue(new Error("db down"));
    expect(await runChecklist({ ticker: "AUTO.L", dataset, isFund: false, inputs: null, now: NOW })).toMatchObject({ outcome: "PASS" });
    expect(await runChecklist({ ticker: "X", dataset: null as never, isFund: false, inputs: null, now: NOW })).toBeNull();
  });
});

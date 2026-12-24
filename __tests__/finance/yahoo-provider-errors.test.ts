import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const yf = vi.hoisted(() => ({ quoteSummary: vi.fn(), fundamentalsTimeSeries: vi.fn(), chart: vi.fn() }));
vi.mock("yahoo-finance2", () => ({
  default: class {
    quoteSummary = yf.quoteSummary;
    fundamentalsTimeSeries = yf.fundamentalsTimeSeries;
    chart = yf.chart;
  },
}));
vi.mock("@/lib/finance/edgar-supplement", () => ({ fetchEdgarSupplement: vi.fn().mockResolvedValue(null) }));

import { FinanceProviderError } from "@/lib/finance/provider";
import { YahooFinanceProvider } from "@/lib/finance/yahoo-provider";

const httpError = (status: number, text: string) => Object.assign(new Error(text), { name: "HTTPError", code: status });
const failure = (p: Promise<unknown>) => p.then(() => null, (e: unknown) => e);

beforeEach(() => {
  vi.clearAllMocks();
  yf.fundamentalsTimeSeries.mockResolvedValue([]);
});

describe("YahooFinanceProvider failures", () => {
  const provider = new YahooFinanceProvider();

  it("reports an unknown symbol as such", async () => {
    yf.quoteSummary.mockRejectedValue(new Error("Quote not found for symbol: ZZZZ"));
    const err = await failure(provider.getCompanySnapshot("zzzz"));
    expect(err).toBeInstanceOf(FinanceProviderError);
    expect(err).toMatchObject({ code: "UNSUPPORTED_TICKER", statusCode: 404 });
    expect((err as Error).message).toBe('No data found for "ZZZZ". Verify the ticker symbol and try again.');
  });

  it("reports throttling as Yahoo not answering, with Yahoo's reason", async () => {
    yf.quoteSummary.mockRejectedValue(httpError(429, "Too Many Requests"));
    const err = await failure(provider.getCompanySnapshot("AAPL"));
    expect(err).toMatchObject({ code: "UPSTREAM_UNAVAILABLE", statusCode: 503 });
    expect((err as Error).message).toContain("HTTP 429: Too Many Requests");
  });

  it("does not rate a company on empty statements when those requests are refused", async () => {
    yf.quoteSummary.mockResolvedValue({ price: { regularMarketPrice: 10, currency: "USD" } });
    yf.fundamentalsTimeSeries.mockRejectedValue(httpError(429, "Too Many Requests"));
    const err = await failure(provider.getCompanySnapshot("AAPL"));
    expect(err).toMatchObject({ code: "UPSTREAM_UNAVAILABLE" });
  });

  it("still reads other statement failures as no statements, as before", async () => {
    yf.quoteSummary.mockResolvedValue({ price: { regularMarketPrice: 10, currency: "USD" } });
    yf.fundamentalsTimeSeries.mockRejectedValue(new Error("No fundamentals data found for symbol: AAPL"));
    const err = await failure(provider.getCompanySnapshot("AAPL"));
    expect(err === null || !(err instanceof FinanceProviderError && err.code === "UPSTREAM_UNAVAILABLE")).toBe(true);
  });

  it("records when the price last traded, which the screener checks for staleness", async () => {
    // Yahoo's price module gives epoch seconds; the screener reads the ISO form.
    yf.quoteSummary.mockResolvedValue({ price: { regularMarketPrice: 10, currency: "USD", regularMarketTime: 1762462800 } });
    const dataset = await provider.getCompanySnapshot("ROKU");
    expect(dataset.provenance?.price_as_of).toBe("2025-11-06T21:00:00.000Z");
  });

  it("asks Yahoo for Berkshire's class B shares by Yahoo's spelling", async () => {
    yf.quoteSummary.mockRejectedValue(new Error("Quote not found for symbol"));
    for (const input of ["BRK-B", "brk.b", "BRK/B"]) {
      await failure(provider.getCompanySnapshot(input));
      expect(yf.quoteSummary).toHaveBeenLastCalledWith("BRK-B", expect.anything(), expect.anything());
    }
  });
});

describe("YahooFinanceProvider statement currency", () => {
  const provider = new YahooFinanceProvider();
  const notFound = (symbol: string) => new Error(`Quote not found for symbol: ${symbol}`);
  /** A London listing in pence whose statements are in `currency`, plus the FX pairs Yahoo keeps. */
  function london(ticker: string, currency: string, pairs: Record<string, number | (() => unknown)>) {
    yf.quoteSummary.mockImplementation(async (symbol: string) => {
      if (symbol === ticker) {
        return { price: { regularMarketPrice: 12220, currency: "GBp" }, financialData: { financialCurrency: currency, totalRevenue: 3_362_100 } };
      }
      const pair = pairs[symbol];
      if (typeof pair === "number") return { price: { regularMarketPrice: pair } };
      if (pair) throw pair();
      throw notFound(symbol);
    });
  }
  const askedFor = (symbol: string) => yf.quoteSummary.mock.calls.some((call) => call[0] === symbol);

  it("uses the reverse pair when Yahoo lists the cross only the other way round", async () => {
    // Lion Finance Group: listed in pence, reports in Georgian lari; Yahoo has GBPGEL=X but no GELGBP=X.
    london("BGEO.L", "GEL", { "GBPGEL=X": 3.3621 });
    const dataset = await provider.getCompanySnapshot("BGEO.L");
    expect(dataset.latest.revenue).toBeCloseTo(1_000_000, 0);
    expect(askedFor("GELGBP=X") && askedFor("GBPGEL=X")).toBe(true);
  });

  it("uses the direct pair when Yahoo has it", async () => {
    london("SHEL.L", "USD", { "USDGBP=X": 0.75, "GBPUSD=X": 1.25 });
    const dataset = await provider.getCompanySnapshot("SHEL.L");
    expect(dataset.latest.revenue).toBeCloseTo(3_362_100 * 0.75, 0);
    expect(askedFor("GBPUSD=X")).toBe(false);
  });

  it("does not take a refused rate request for a missing pair", async () => {
    london("KAP.L", "KZT", { "KZTGBP=X": () => httpError(429, "Too Many Requests"), "GBPKZT=X": 600 });
    const err = await failure(provider.getCompanySnapshot("KAP.L"));
    expect(err).toMatchObject({ code: 429 });
    expect(askedFor("GBPKZT=X")).toBe(false);
  });

  it("still fails loudly when Yahoo has the pair neither way", async () => {
    london("ZZZ.L", "XAF", {});
    const err = await failure(provider.getCompanySnapshot("ZZZ.L"));
    expect(err).toMatchObject({ code: "PROVIDER_CONFIGURATION_ERROR" });
    expect((err as Error).message).toContain("XAF→GBP");
  });
});

describe("YahooFinanceProvider frozen quotes", () => {
  const provider = new YahooFinanceProvider();
  const now = new Date("2026-12-21T15:00:00Z");
  const day = (iso: string) => new Date(`${iso}T08:00:00Z`);
  /** CIQ plc on 21 Dec 2026: Yahoo's quote stuck at 4 Dec (18.5p) while the daily history goes on to 18 Dec. */
  function frozenLondonQuote(bars: Array<{ date: Date; close: number | null; volume: number | null }>) {
    yf.quoteSummary.mockResolvedValue({
      price: {
        regularMarketPrice: 18.5,
        currency: "GBp",
        marketCap: 18_500_000,
        regularMarketTime: new Date("2026-12-04T16:25:00Z"),
        marketState: "CLOSED",
        exchangeTimezoneName: "Europe/London",
      },
      defaultKeyStatistics: { enterpriseValue: 25_000_000 },
    });
    yf.chart.mockResolvedValue({ quotes: bars });
  }

  beforeEach(() => {
    vi.useFakeTimers({ toFake: ["Date"] });
    vi.setSystemTime(now);
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("rates on the latest traded daily close when the quote stopped updating", async () => {
    frozenLondonQuote([
      { date: day("2026-12-04"), close: 18.5, volume: 21_337 },
      { date: day("2026-12-16"), close: 17, volume: 54_190 },
      { date: day("2026-12-18"), close: 19, volume: 230_485 },
      { date: day("2026-12-21"), close: null, volume: null },
    ]);
    const dataset = await provider.getCompanySnapshot("GFIN.L");
    expect(dataset.price).toBeCloseTo(0.19, 10);
    expect(dataset.provenance).toMatchObject({
      price_as_of: "2026-12-18T08:00:00.000Z",
      price_basis: "daily_close",
      quote_as_of: "2026-12-04T16:25:00.000Z",
      market_state: undefined,
    });
    // Market value and enterprise value move with the price: 18.5p → 19p.
    expect(dataset.market_cap).toBeCloseTo(19_000_000, 0);
    expect(dataset.enterprise_value).toBeCloseTo(25_500_000, 0);
    // Only the days after the quote are read, and never more than 30 days back.
    expect(yf.chart).toHaveBeenCalledWith("GFIN.L", { period1: "2026-12-04", interval: "1d" }, { validateResult: false });
  });

  it("keeps the quote of a company that stopped trading, so the screener can set it aside", async () => {
    // Yahoo fills the calendar after a delisting with zero-volume days (here in pounds, not pence).
    frozenLondonQuote([
      { date: day("2026-12-04"), close: 18.5, volume: 300_774 },
      { date: day("2026-12-07"), close: 0.185, volume: 0 },
      { date: day("2026-12-18"), close: 0.185, volume: 0 },
    ]);
    const dataset = await provider.getCompanySnapshot("TRB.L");
    expect(dataset.price).toBeCloseTo(0.185, 10);
    expect(dataset.provenance).toMatchObject({ price_as_of: "2026-12-04T16:25:00.000Z", market_state: "CLOSED" });
    expect(dataset.provenance?.price_basis).toBeUndefined();
  });

  it("keeps the quote when a later close looks like a unit slip rather than a move", async () => {
    frozenLondonQuote([{ date: day("2026-12-18"), close: 0.19, volume: 5_000 }]);
    const dataset = await provider.getCompanySnapshot("GFIN.L");
    expect(dataset.price).toBeCloseTo(0.185, 10);
    expect(dataset.provenance?.price_basis).toBeUndefined();
  });

  it("does not read the daily history for a recent quote", async () => {
    yf.quoteSummary.mockResolvedValue({ price: { regularMarketPrice: 10, currency: "USD", regularMarketTime: new Date("2026-12-18T21:00:00Z") } });
    await provider.getCompanySnapshot("AAPL");
    expect(yf.chart).not.toHaveBeenCalled();
  });

  it("reports a refused daily-history request as Yahoo not answering, so the screener asks again later", async () => {
    frozenLondonQuote([]);
    yf.chart.mockRejectedValue(httpError(429, "Too Many Requests"));
    const err = await failure(provider.getCompanySnapshot("GFIN.L"));
    expect(err).toMatchObject({ code: "UPSTREAM_UNAVAILABLE", statusCode: 503 });
  });

  it("keeps the quote when Yahoo has no daily history for the symbol", async () => {
    frozenLondonQuote([]);
    yf.chart.mockRejectedValue(new Error("No data found, symbol may be delisted"));
    const dataset = await provider.getCompanySnapshot("GFIN.L");
    expect(dataset.provenance?.price_as_of).toBe("2026-12-04T16:25:00.000Z");
  });
});

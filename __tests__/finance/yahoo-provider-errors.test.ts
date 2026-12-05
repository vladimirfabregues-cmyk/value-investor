import { beforeEach, describe, expect, it, vi } from "vitest";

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

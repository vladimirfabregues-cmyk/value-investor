import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const provider = vi.hoisted(() => ({ getCompanySnapshot: vi.fn() }));
const db = vi.hoisted(() => ({
  upsertScreenResult: vi.fn().mockResolvedValue(undefined),
  appendScreenSnapshot: vi.fn().mockResolvedValue(undefined),
  removeScreenResultsOutside: vi.fn().mockResolvedValue(3),
}));
vi.mock("@/lib/finance/mock-provider", () => ({ getFinanceProvider: () => provider }));
vi.mock("@/lib/db/screen-queries", () => db);
vi.mock("@/lib/checklist/service", () => ({ loadChecklistInputs: vi.fn(), runChecklist: vi.fn(), withTimeout: vi.fn() }));
vi.mock("@/lib/finance/scoring", () => ({
  calculateValueMetrics: () => ({
    suggested_verdict: "HOLD",
    composite_score: 50,
    valuation: { valuation_score: 50, pe: null, pb: null, ps: null, ev_ebitda: null, price_fcf: null, graham_number: null },
    financial_health: { health_score: 50 },
    business_quality: { quality_score: 50, moat_score: 50 },
    intrinsic_value: { margin_of_safety_pct: null, blended_intrinsic_value_per_share: null, intrinsic_method: "dcf" },
    diagnostics: { verdict_caps: [], security_type: "operating_company" },
  }),
}));

import { FinanceProviderError } from "@/lib/finance/provider";
import { pruneScreenResults, runScreenChunk, staleTradeDate } from "@/lib/screener/batch";

const companies = (n: number) => Array.from({ length: n }, (_, i) => ({ ticker: `T${i}`, sector: "Industrials" }));
const dataset = (ticker: string) => ({ ticker, company_name: ticker, currency: "USD", price: 10, market_cap: 1e9, sector: "Industrials" });
const throttled = () => new FinanceProviderError("UPSTREAM_UNAVAILABLE", "Yahoo Finance did not answer (HTTP 429: Too Many Requests)", 503);
const unknownTicker = () => new FinanceProviderError("UNSUPPORTED_TICKER", "No data found", 404);

/** Companies listed in `fails` throw that error on every attempt; the rest succeed. */
function answer(fails: Record<string, () => unknown>) {
  provider.getCompanySnapshot.mockImplementation(async (ticker: string) => {
    if (fails[ticker]) throw fails[ticker]();
    return dataset(ticker);
  });
}

async function run(n: number, stopWhenBlocked: boolean) {
  const p = runScreenChunk({ companies: companies(n), offset: 0, limit: 30, screenerIndex: "TEST", screenerAt: new Date(0), stopWhenBlocked });
  await vi.runAllTimersAsync(); // the per-company retry waits and the wave stagger
  return p;
}

const second = (make: () => unknown) => Object.fromEntries(["T6", "T7", "T8", "T9", "T10", "T11"].map((t) => [t, make]));

beforeAll(() => {
  process.env.CHECKLIST_DISABLED = "1";
});
beforeEach(() => {
  vi.useFakeTimers();
  vi.clearAllMocks();
});
afterEach(() => {
  vi.useRealTimers();
});

describe("runScreenChunk", () => {
  it("screens every company when the source answers", async () => {
    answer({});
    expect(await run(12, true)).toEqual({ processed: 12, errors: 0, stale: 0, retry: [], lastTicker: "T11", blocked: false });
    expect(db.appendScreenSnapshot).toHaveBeenCalledTimes(12);
  });

  it("stops before a wave the source refused entirely, so it can be retried", async () => {
    answer(second(throttled));
    // The refused wave is not counted: the caller resumes at it, so it is not offered for a retry either.
    expect(await run(12, true)).toEqual({ processed: 6, errors: 0, stale: 0, retry: [], lastTicker: "T5", blocked: true });
    // Raw library errors (e.g. from the FX lookup) count as the source not answering too.
    answer(second(() => Object.assign(new Error("Too Many Requests"), { name: "HTTPError", code: 429 })));
    expect(await run(12, true)).toMatchObject({ processed: 6, blocked: true });
  });

  it("keeps the old behaviour when not asked to stop", async () => {
    answer(second(throttled));
    expect(await run(12, false)).toMatchObject({ processed: 12, errors: 6, lastTicker: "T11", blocked: false });
  });

  it("does not read unknown tickers or a partly answered wave as a refusal", async () => {
    answer(second(unknownTicker));
    expect(await run(12, true)).toMatchObject({ processed: 12, errors: 6, blocked: false });
    answer({ T6: throttled, T7: throttled, T8: throttled, T9: throttled, T10: throttled });
    expect(await run(12, true)).toMatchObject({ processed: 12, errors: 5, blocked: false });
  });

  it("names the companies the source refused, so they can be screened again later", async () => {
    // A refusal that starts mid-wave: five of six refused, the sixth answered.
    answer({ T6: throttled, T7: throttled, T8: throttled, T9: throttled, T10: throttled });
    expect(await run(12, true)).toMatchObject({ errors: 5, retry: ["T6", "T7", "T8", "T9", "T10"] });
    // Without stopping, every refused company is named.
    answer(second(throttled));
    expect(await run(12, false)).toMatchObject({ retry: ["T6", "T7", "T8", "T9", "T10", "T11"] });
  });

  it("does not offer unknown tickers for a retry", async () => {
    answer({ T1: unknownTicker, T2: throttled });
    expect(await run(6, true)).toMatchObject({ errors: 2, stale: 0, retry: ["T2"] });
  });

  it("ignores a short final wave of one or two failures", async () => {
    answer({ T6: throttled, T7: throttled });
    expect(await run(8, true)).toMatchObject({ processed: 8, errors: 2, blocked: false });
  });

  it("keeps a failed company's row under the key its screened row uses", async () => {
    provider.getCompanySnapshot.mockRejectedValue(unknownTicker());
    const p = runScreenChunk({
      companies: [{ ticker: "BRK-B", sector: "Financials" }],
      offset: 0,
      limit: 30,
      screenerIndex: "SP500",
      screenerAt: new Date(0),
    });
    await vi.runAllTimersAsync();
    await p;
    expect(db.upsertScreenResult).toHaveBeenCalledWith(expect.objectContaining({ ticker: "BRK.B", errorMessage: "No data found" }));
  });
});

describe("prices that no longer trade", () => {
  const runAt = new Date("2026-12-07T18:00:00Z");
  const tradedOn = (iso: string) => ({ ...dataset("ROKU"), provenance: { price_as_of: iso } });

  async function screenOne(lastTrade: string) {
    provider.getCompanySnapshot.mockResolvedValue(tradedOn(lastTrade));
    const p = runScreenChunk({
      companies: [{ ticker: "ROKU", sector: "Communication Services" }],
      offset: 0,
      limit: 30,
      screenerIndex: "RUSSELLMID",
      screenerAt: runAt,
      stopWhenBlocked: true,
    });
    await vi.runAllTimersAsync();
    return p;
  }

  it("records a company whose last trade is weeks old as an error, not a rating", async () => {
    // Counted apart as no longer trading, and not worth a retry: asking again gives the same answer.
    expect(await screenOne("2026-11-06T21:00:00Z")).toMatchObject({ processed: 1, errors: 1, stale: 1, retry: [], blocked: false });
    expect(db.appendScreenSnapshot).not.toHaveBeenCalled();
    expect(db.upsertScreenResult).toHaveBeenCalledWith(
      expect.objectContaining({ ticker: "ROKU", errorMessage: expect.stringContaining("No trade on Yahoo Finance since 2026-11-06") }),
    );
  });

  it("rates a company that traded within the last two weeks", async () => {
    expect(await screenOne("2026-11-24T21:00:00Z")).toMatchObject({ processed: 1, errors: 0, stale: 0 });
    expect(db.appendScreenSnapshot).toHaveBeenCalledTimes(1);
  });

  it("judges only what the source recorded", () => {
    expect(staleTradeDate(dataset("X") as never, runAt)).toBeNull();
    expect(staleTradeDate(tradedOn("not a date") as never, runAt)).toBeNull();
    // Exactly two weeks old is still current; a moment more is not.
    expect(staleTradeDate(tradedOn("2026-11-23T18:00:00Z") as never, runAt)).toBeNull();
    expect(staleTradeDate(tradedOn("2026-11-23T17:59:59Z") as never, runAt)).toEqual(new Date("2026-11-23T17:59:59Z"));
  });
});

describe("pruneScreenResults", () => {
  it("keeps the list's companies, keyed as the screen stores them", async () => {
    const removed = await pruneScreenResults(
      [{ ticker: "AAPL", sector: "Information Technology" }, { ticker: "BRK-B", sector: "Financials" }, { ticker: "AAPL", sector: "Information Technology" }],
      "SP500",
    );
    expect(removed).toBe(3);
    expect(db.removeScreenResultsOutside).toHaveBeenCalledWith("SP500", ["AAPL", "BRK.B"]);
  });

  it("never reads an empty list as an index with no members", async () => {
    expect(await pruneScreenResults([], "SP500")).toBe(0);
    expect(db.removeScreenResultsOutside).not.toHaveBeenCalled();
  });
});

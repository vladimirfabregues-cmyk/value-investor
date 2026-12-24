import { loadChecklistInputs, runChecklist, withTimeout } from "@/lib/checklist/service";
import type { ChecklistResult } from "@/lib/checklist/types";
import { getFinanceProvider } from "@/lib/finance/mock-provider";
import { normalizeTickerInput } from "@/lib/finance/normalize";
import { FinanceProviderError } from "@/lib/finance/provider";
import { classifyYahooError } from "@/lib/finance/yahoo-errors";
import { calculateValueMetrics } from "@/lib/finance/scoring";
import { VALUATION_MODEL_VERSION } from "@/lib/finance/model-version";
import {
  appendScreenSnapshot,
  removeScreenResultsOutside,
  upsertScreenResult,
  type ChecklistColumns,
} from "@/lib/db/screen-queries";
import type { ScreenableCompany } from "@/lib/screener/cac40";
import type { NormalizedFinancialDataset } from "@/types/finance";

/**
 * The screen is run in bounded chunks, driven by the client, so each request
 * finishes well inside the serverless time limit and the whole universe
 * completes across many short calls rather than one long one that gets killed.
 */
export interface ChunkResult {
  processed: number;
  /** Companies that could not be rated, for any reason (`stale` ones included). */
  errors: number;
  /**
   * Of `errors`, companies not rated because they no longer trade: their last
   * trade is too old to rate them on that price (often a takeover).
   */
  stale: number;
  /**
   * Companies the data source did not answer for (throttled, down,
   * unreachable). The same request can work a few minutes later, so the
   * caller can screen just these again once it has gone through the list.
   */
  retry: string[];
  lastTicker: string;
  /**
   * The chunk stopped early because a whole wave failed with the data source
   * not answering. `processed` then ends before that wave, so the caller can
   * wait and resume from `offset + processed`.
   */
  blocked: boolean;
}

/**
 * A company's screening result: `transient` failures may succeed if retried
 * later; `stale` ones are companies that no longer trade.
 */
type ScreenOutcome = { ok: true } | { ok: false; transient: boolean; stale: boolean };

/** The company's last trade is too old to rate it on that price. */
class NoRecentTradeError extends FinanceProviderError {
  constructor(lastTrade: Date) {
    super(
      "UNSUPPORTED_TICKER",
      `No trade on Yahoo Finance since ${lastTrade.toISOString().slice(0, 10)}: the company may have been taken over, delisted or suspended, so its last price is not rated.`,
      404,
    );
  }
}

/**
 * Whether a failure came from the data source not answering (throttled, down,
 * unreachable) rather than from the company itself (unknown ticker, no price,
 * unusable figures).
 */
function isTransientFailure(err: unknown): boolean {
  if (err instanceof FinanceProviderError) return err.code === "UPSTREAM_UNAVAILABLE";
  return classifyYahooError(err).kind === "unavailable";
}

/**
 * Fewer failures than this in a row is not read as the source refusing
 * requests: a short final wave of one or two companies proves nothing.
 */
const MIN_BLOCKED_WAVE = 3;

/** How many companies are fetched at once within a chunk. */
const CONCURRENCY = 6;
/** A short stagger between waves keeps the upstream provider from throttling. */
const WAVE_STAGGER_MS = 150;

async function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function withRetry<T>(fn: () => Promise<T>, retries = 2, delayMs = 1200): Promise<T> {
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn();
    } catch (err) {
      if (attempt === retries) throw err;
      await sleep(delayMs * (attempt + 1));
    }
  }
  throw new Error("unreachable");
}

/**
 * A price whose last trade is older than this, measured from the run, is not
 * a current price: Yahoo goes on serving the last trade of a company that was
 * taken over, delisted or suspended. Two weeks leaves room for thinly traded
 * small caps and market holidays.
 */
const MAX_TRADE_AGE_DAYS = 14;
const DAY_MS = 86_400_000;

/**
 * When the company last traded, if that is too long before `at` to rate it on
 * that price; null when it traded recently or the source did not say when.
 */
export function staleTradeDate(dataset: NormalizedFinancialDataset, at: Date): Date | null {
  const recorded = dataset.provenance?.price_as_of;
  if (!recorded) return null;
  const traded = new Date(recorded);
  if (Number.isNaN(traded.getTime())) return null;
  return at.getTime() - traded.getTime() > MAX_TRADE_AGE_DAYS * DAY_MS ? traded : null;
}

/** The checklist's columns for a screened row; all null when it could not be run. */
function checklistColumns(c: ChecklistResult | null): ChecklistColumns {
  return {
    checklistOutcome: c?.outcome ?? null,
    checklistPassed: c ? c.passed : null,
    checklistAssessed: c ? c.assessed : null,
    checklistReason: c?.reason ?? null,
    checklistYears: c ? c.years : null,
    checklistSource: c?.source ?? null,
  };
}

/** The checklist reads live filings, so it runs with the live (Yahoo) provider only; CHECKLIST_DISABLED=1 turns it off. */
const checklistEnabled = () => process.env.FINANCE_PROVIDER === "yahoo" && process.env.CHECKLIST_DISABLED !== "1";
/**
 * How long a company waits for the SEC once Yahoo is done. A slow SEC must not
 * push a chunk past the serverless time limit: past this, the checklist uses
 * the cached SEC copy (or Yahoo alone) and the SEC is asked again next week.
 */
const SEC_WAIT_MS = 8_000;

/** Fetch, score and persist a single company. */
async function screenCompany(
  company: ScreenableCompany,
  screenerIndex: string,
  screenerAt: Date,
): Promise<ScreenOutcome> {
  const provider = getFinanceProvider();
  const { ticker, sector } = company;
  try {
    // SEC figures for the checklist download while Yahoo is being read; never throws.
    const checklistKey = normalizeTickerInput(ticker);
    const checklistInputs = checklistEnabled() ? loadChecklistInputs(checklistKey).catch(() => null) : null;
    const dataset = await withRetry(() => provider.getCompanySnapshot(ticker));
    const lastTrade = staleTradeDate(dataset, screenerAt);
    if (lastTrade) throw new NoRecentTradeError(lastTrade);
    const effectiveSector = dataset.sector ?? sector;
    const metrics = calculateValueMetrics(dataset, undefined, effectiveSector);
    const checklist = checklistInputs
      ? await runChecklist({
          ticker: checklistKey,
          dataset,
          isFund: metrics.diagnostics.security_type === "closed_end_fund",
          inputs: await withTimeout(checklistInputs, SEC_WAIT_MS),
        })
      : null;
    const checklistCols = checklistColumns(checklist);

    // The two writes are independent, so run them together.
    await Promise.all([
      upsertScreenResult({
        ticker: dataset.ticker,
        companyName: dataset.company_name,
        currency: dataset.currency,
        price: dataset.price,
        marketCap: dataset.market_cap > 0 ? dataset.market_cap : null,
        sector: dataset.sector ?? sector,
        screenerIndex,
        verdictLabel: metrics.suggested_verdict,
        compositeScore: metrics.composite_score,
        valuationScore: metrics.valuation.valuation_score,
        healthScore: metrics.financial_health.health_score,
        qualityScore: metrics.business_quality.quality_score,
        moatScore: metrics.business_quality.moat_score,
        marginOfSafety: metrics.intrinsic_value.margin_of_safety_pct,
        pe: metrics.valuation.pe,
        pb: metrics.valuation.pb,
        ps: metrics.valuation.ps,
        evEbitda: metrics.valuation.ev_ebitda,
        priceFcf: metrics.valuation.price_fcf,
        grahamNumber: metrics.valuation.graham_number,
        screenerAt,
        verdictCaps:
          metrics.diagnostics.verdict_caps.length > 0
            ? metrics.diagnostics.verdict_caps.join(",")
            : null,
        ...checklistCols,
        errorMessage: null,
      }),
      appendScreenSnapshot({
        ticker: dataset.ticker,
        screenerIndex,
        screenerAt,
        verdictLabel: metrics.suggested_verdict,
        compositeScore: metrics.composite_score,
        marginOfSafety: metrics.intrinsic_value.margin_of_safety_pct,
        price: dataset.price,
        currency: dataset.currency,
        sector: dataset.sector ?? sector ?? null,
        verdictCaps:
          metrics.diagnostics.verdict_caps.length > 0
            ? metrics.diagnostics.verdict_caps.join(",")
            : null,
        valuationScore: metrics.valuation.valuation_score,
        healthScore: metrics.financial_health.health_score,
        qualityScore: metrics.business_quality.quality_score,
        moatScore: metrics.business_quality.moat_score,
        fairValue: metrics.intrinsic_value.blended_intrinsic_value_per_share,
        valuationMethod: metrics.intrinsic_value.intrinsic_method,
        marketCap: dataset.market_cap > 0 ? dataset.market_cap : null,
        modelVersion: VALUATION_MODEL_VERSION,
        dividendYield: dataset.dividend_yield ?? null,
        lastSplitAt: dataset.last_split?.at ?? null,
        lastSplitRatio: dataset.last_split?.ratio ?? null,
        checklistOutcome: checklistCols.checklistOutcome,
        checklistPassed: checklistCols.checklistPassed,
        checklistAssessed: checklistCols.checklistAssessed,
        checklistVersion: checklist?.version ?? null,
      }),
    ]);
    return { ok: true };
  } catch (err) {
    const message = err instanceof Error ? err.message : String(err);
    await upsertScreenResult({
      // The key a screened row is stored under (dataset.ticker), so a company
      // that fails one week and is screened the next keeps a single row.
      ticker: normalizeTickerInput(ticker),
      companyName: ticker,
      currency: "EUR",
      price: 0,
      marketCap: null,
      sector,
      screenerIndex,
      verdictLabel: "UNKNOWN",
      compositeScore: 0,
      valuationScore: 0,
      healthScore: 0,
      qualityScore: 0,
      moatScore: 0,
      marginOfSafety: null,
      pe: null,
      pb: null,
      ps: null,
      evEbitda: null,
      priceFcf: null,
      grahamNumber: null,
      screenerAt,
      errorMessage: message,
    }).catch(() => {
      /* a failed error-row write must not abort the chunk */
    });
    return { ok: false, transient: isTransientFailure(err), stale: err instanceof NoRecentTradeError };
  }
}

/**
 * Delete the index's screen rows for companies no longer in its list, so the
 * screener shows current members only rather than the last rating of a company
 * that has left (often because it was taken over). Rows are matched by the key
 * the screen stores them under, so a row kept under another spelling of a
 * member's ticker goes too. Snapshots are never touched. Returns the number of
 * rows deleted.
 */
export async function pruneScreenResults(companies: ScreenableCompany[], screenerIndex: string): Promise<number> {
  const keep = [...new Set(companies.map((company) => normalizeTickerInput(company.ticker)))];
  // An empty list would delete the whole index: never read that as "no members".
  if (keep.length === 0) return 0;
  return removeScreenResultsOutside(screenerIndex, keep);
}

/**
 * Screen one bounded slice `[offset, offset + limit)` of a universe, fetching
 * `CONCURRENCY` companies at a time. `screenerAt` is supplied by the caller and
 * shared across every chunk of a run so the rows carry one consistent run time.
 *
 * With `stopWhenBlocked`, a wave in which every company failed because the
 * data source did not answer ends the chunk before that wave: pressing on only
 * turns the rest of the chunk into errors while the source keeps refusing.
 *
 * A refusal often starts in the middle of a wave, so the wave before a blocked
 * one is usually answered only in part. Its refused companies, and any other
 * the source did not answer for, come back in `retry` for a later attempt.
 */
export async function runScreenChunk(options: {
  companies: ScreenableCompany[];
  offset: number;
  limit: number;
  screenerIndex: string;
  screenerAt: Date;
  stopWhenBlocked?: boolean;
}): Promise<ChunkResult> {
  const { companies, offset, limit, screenerIndex, screenerAt, stopWhenBlocked = false } = options;
  const slice = companies.slice(offset, offset + limit);

  let processed = 0;
  let errors = 0;
  let stale = 0;
  const retry: string[] = [];
  let lastTicker = "";

  for (let i = 0; i < slice.length; i += CONCURRENCY) {
    const wave = slice.slice(i, i + CONCURRENCY);
    const outcomes = await Promise.all(
      wave.map(async (company) => ({ ...(await screenCompany(company, screenerIndex, screenerAt)), ticker: company.ticker })),
    );
    const blocked =
      stopWhenBlocked &&
      outcomes.length >= MIN_BLOCKED_WAVE &&
      outcomes.every((o) => !o.ok) &&
      outcomes.some((o) => !o.ok && o.transient);
    if (blocked) return { processed, errors, stale, retry, lastTicker, blocked: true };
    for (const outcome of outcomes) {
      processed++;
      if (!outcome.ok) {
        errors++;
        if (outcome.stale) stale++;
        if (outcome.transient) retry.push(outcome.ticker);
      }
      lastTicker = outcome.ticker;
    }
    if (i + CONCURRENCY < slice.length) await sleep(WAVE_STAGGER_MS);
  }

  return { processed, errors, stale, retry, lastTicker, blocked: false };
}

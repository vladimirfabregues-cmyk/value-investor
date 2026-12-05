/**
 * The checklist inside the weekly screener: fetch what is missing, reuse what
 * is cached, compute, and save — without ever failing the screener's row.
 *
 * Cost per company and week, after the first run:
 *  - US: one SEC filing-index request (~25 KB). The large company-facts file
 *    (up to ~0.5 MB) is downloaded again only when a new annual report appears.
 *  - Everywhere: no extra Yahoo request — the annual statements are the ones
 *    the valuation model already fetched. Month-end prices (one small request)
 *    are refreshed about once a year, after each new fiscal year end.
 */

import type { Prisma } from "@prisma/client";

import { prisma } from "@/lib/db/client";
import { buildEdgarAnnual, type CompanyFacts } from "@/lib/checklist/edgar-annual";
import { parseSubmissions, type Submissions } from "@/lib/checklist/edgar-events";
import { companyKind, evaluateChecklist } from "@/lib/checklist/evaluate";
import { mergeAnnual } from "@/lib/checklist/merge";
import { companyFactsUrl, resolveCik, secJson, submissionsUrl } from "@/lib/checklist/sec-client";
import { buildYahooAnnual } from "@/lib/checklist/yahoo-annual";
import type { AnnualRow, ChecklistResult, FilingEvents, MonthlyCloses } from "@/lib/checklist/types";
import { fetchMonthlyCloses } from "@/lib/finance/yahoo-provider";
import { isUSTicker } from "@/lib/finance/sector-profile";
import type { NormalizedFinancialDataset } from "@/types/finance";

/** Bump when the SEC parser changes, so cached annual tables are rebuilt. */
export const SEC_PARSER_VERSION = 1;

const DAY_MS = 86_400_000;
/** A company in several indices is screened several times in one weekly run: read the SEC once. */
const SEC_FRESH_MS = 5 * DAY_MS;
/** Beyond this, a cached filing history is too old to stand in for a failed download. */
const SEC_STALE_MS = 35 * DAY_MS;
/** How long "the SEC lists no such ticker" is believed before asking again. */
const NO_CIK_RECHECK_MS = 30 * DAY_MS;
const PRICE_REFRESH_MS = 200 * DAY_MS;
const PRICE_YEARS = 11;
const PRICE_WAIT_MS = 6_000;

/** Resolve to `promise`'s value, or to null once `ms` have passed. */
export function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | null> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const timeout = new Promise<null>((resolve) => {
    timer = setTimeout(() => resolve(null), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timer));
}

type CacheRow = Awaited<ReturnType<typeof prisma.companyChecklist.findUnique>>;

export interface ChecklistInputs {
  cache: CacheRow;
  cik: string | null;
  secAnnual: AnnualRow[] | null;
  events: FilingEvents | null;
  /** Fields to write back to CompanyChecklist. */
  update: Prisma.CompanyChecklistUncheckedUpdateInput;
}

const json = (v: unknown) => v as Prisma.InputJsonValue;
const asRows = (v: Prisma.JsonValue | null | undefined) => (Array.isArray(v) ? (v as unknown as AnnualRow[]) : null);
const asEvents = (v: Prisma.JsonValue | null | undefined) =>
  v && typeof v === "object" && !Array.isArray(v) && Array.isArray((v as { list?: unknown }).list) ? (v as unknown as FilingEvents) : null;

/**
 * Phase one, started alongside the Yahoo download: SEC figures and filing
 * history for US listings. Never throws; a failed download falls back to the
 * cached copy, or to none. `offline` reads the cache only.
 */
export async function loadChecklistInputs(ticker: string, now = new Date(), offline = false): Promise<ChecklistInputs> {
  const cache = await prisma.companyChecklist.findUnique({ where: { ticker } }).catch(() => null);
  const empty: ChecklistInputs = { cache, cik: null, secAnnual: null, events: null, update: {} };
  if (!isUSTicker(ticker)) return empty;

  const age = cache?.secCheckedAt ? now.getTime() - cache.secCheckedAt.getTime() : Infinity;
  const cached = {
    ...empty,
    cik: cache?.cik ?? null,
    secAnnual: asRows(cache?.secAnnual),
    events: age < SEC_STALE_MS ? asEvents(cache?.secEvents) : null,
  };
  if (offline) return cached;
  if (cache && cache.cik === null && age < NO_CIK_RECHECK_MS) return cached;
  if (cache?.cik && age < SEC_FRESH_MS) return cached;

  try {
    const cik = cache?.cik ?? (await resolveCik(ticker));
    if (!cik) return { ...empty, update: { cik: null, secCheckedAt: now } };

    const subs = parseSubmissions(await secJson<Submissions>(submissionsUrl(cik)));
    const latest = subs?.latestAnnual?.accession ?? null;
    let secAnnual = asRows(cache?.secAnnual);
    let annualUpdate: Prisma.CompanyChecklistUncheckedUpdateInput = {};
    const stale = !secAnnual || cache?.secAnnualAccn !== latest || cache?.secParser !== SEC_PARSER_VERSION;
    if (stale && latest) {
      try {
        secAnnual = buildEdgarAnnual(await secJson<CompanyFacts>(companyFactsUrl(cik), 20_000))?.rows ?? null;
        annualUpdate = { secAnnualAccn: latest, secParser: SEC_PARSER_VERSION, secAnnual: secAnnual ? json(secAnnual) : undefined };
      } catch {
        // Keep the cached figures; the accession stays old, so next week tries again.
      }
    }
    return {
      cache,
      cik,
      secAnnual,
      events: subs?.events ?? null,
      update: { cik, secCheckedAt: now, secEvents: subs ? json(subs.events) : undefined, ...annualUpdate },
    };
  } catch {
    return cached;
  }
}

/** Month-end prices for the market-value test: cached, refreshed after a new fiscal year end or a split. */
async function loadPrices(
  ticker: string,
  cache: CacheRow,
  latestYearEnd: string | null,
  lastSplitAt: string | null,
  now: Date,
): Promise<{ prices: MonthlyCloses | null; update: Prisma.CompanyChecklistUncheckedUpdateInput }> {
  const cached = cache?.prices as unknown as MonthlyCloses | null | undefined;
  const fetchedAt = cache?.pricesAt?.getTime() ?? 0;
  // The year-end month's close must be final: the copy has to reach past that month.
  const coversYearEnd = (p: MonthlyCloses) => {
    if (!latestYearEnd) return true;
    const [sy, sm] = p.start.split("-").map(Number);
    const last = new Date(Date.UTC(sy, sm - 1 + p.closes.length - 1, 1));
    return last.toISOString().slice(0, 7) > latestYearEnd.slice(0, 7);
  };
  const fresh =
    cached?.closes &&
    now.getTime() - fetchedAt < PRICE_REFRESH_MS &&
    coversYearEnd(cached) &&
    // Yahoo restates past prices after a split: a copy fetched before it is on the old basis.
    !(lastSplitAt && Date.parse(lastSplitAt) > fetchedAt);
  if (fresh) return { prices: cached, update: {} };
  try {
    const prices = await withTimeout(fetchMonthlyCloses(ticker, PRICE_YEARS), PRICE_WAIT_MS);
    if (prices) return { prices, update: { prices: json(prices), pricesAt: now } };
  } catch {
    /* fall through to the cached copy */
  }
  return { prices: cached?.closes ? cached : null, update: {} };
}

/**
 * Phase two, once the Yahoo snapshot is in: build the annual table, run the
 * checklist and save it. Returns null (and the screener writes nulls) only
 * when something unexpected broke.
 */
export async function runChecklist(params: {
  ticker: string;
  dataset: NormalizedFinancialDataset;
  isFund: boolean;
  /** From loadChecklistInputs; null (e.g. the SEC was too slow) falls back to the cached copy. */
  inputs: ChecklistInputs | null;
  now?: Date;
}): Promise<ChecklistResult | null> {
  const { ticker, dataset, isFund } = params;
  const now = params.now ?? new Date();
  try {
    const inputs = params.inputs ?? (await loadChecklistInputs(ticker, now, true));
    const st = dataset.statements;
    const yahoo = st ? buildYahooAnnual({ financials: st.financials, balanceSheet: st.balanceSheet, cashFlow: st.cashFlow }) : [];
    const merged = mergeAnnual(inputs.secAnnual, yahoo);
    const kind = companyKind({ sector: dataset.sector, industry: dataset.industry, isFund });

    const { prices, update: priceUpdate } =
      kind === "fund" || merged.rows.length === 0
        ? { prices: null, update: {} }
        : await loadPrices(ticker, inputs.cache, merged.rows.at(-1)?.end ?? null, dataset.last_split?.at ?? null, now);

    const result = evaluateChecklist(
      merged.rows,
      {
        asOf: now.toISOString().slice(0, 10),
        kind,
        marketCap: dataset.market_cap > 0 ? dataset.market_cap : null,
        priceNow: dataset.price > 0 ? dataset.price : null,
        fxToListing: st?.fxToListing ?? 1,
        events: inputs.events,
        prices,
      },
      merged.source,
    );

    const data = { ...inputs.update, ...priceUpdate, result: json({ ...result, cik: inputs.cik }), computedAt: now };
    await prisma.companyChecklist
      .upsert({
        where: { ticker },
        create: { ...(data as Omit<Prisma.CompanyChecklistUncheckedCreateInput, "ticker">), ticker },
        update: data,
      })
      .catch(() => {
        /* the result is still returned for the screener row */
      });
    return result;
  } catch {
    return null;
  }
}

/** The stored detail for the screener's company dialog. */
export async function getChecklistDetail(ticker: string): Promise<(ChecklistResult & { cik: string | null; computedAt: string }) | null> {
  const row = await prisma.companyChecklist.findUnique({ where: { ticker }, select: { result: true, computedAt: true } });
  if (!row?.result || !row.computedAt) return null;
  return { ...(row.result as unknown as ChecklistResult & { cik: string | null }), computedAt: row.computedAt.toISOString() };
}

import type { Prisma } from "@prisma/client";

import type { ChecklistFilter } from "@/lib/checklist/filters";
import { profileWhere } from "@/lib/checklist/profile";
import { prisma } from "@/lib/db/client";

export { CHECKLIST_FILTERS, isChecklistFilter, type ChecklistFilter } from "@/lib/checklist/filters";

export interface ScreenResultRecord {
  id: string;
  ticker: string;
  companyName: string;
  currency: string;
  price: number;
  marketCap: number | null;
  sector: string | null;
  verdictLabel: string;
  compositeScore: number;
  valuationScore: number;
  healthScore: number;
  qualityScore: number;
  moatScore: number;
  marginOfSafety: number | null;
  pe: number | null;
  pb: number | null;
  ps: number | null;
  evEbitda: number | null;
  priceFcf: number | null;
  grahamNumber: number | null;
  screenerIndex: string;
  screenerAt: Date;
  verdictCaps: string | null;
  checklistOutcome: string | null;
  checklistPassed: number | null;
  checklistAssessed: number | null;
  checklistReason: string | null;
  checklistYears: number | null;
  checklistSource: string | null;
  errorMessage: string | null;
  createdAt: Date;
  updatedAt: Date;
}

/** The database condition for a checklist filter: an outcome, or an outcome read against the price verdict. */
function checklistWhere(filter: ChecklistFilter): Prisma.ScreenResultWhereInput {
  switch (filter) {
    case "pass":
      return { checklistOutcome: "PASS" };
    case "pass_mixed":
      return { checklistOutcome: { in: ["PASS", "MIXED"] } };
    case "mixed":
      return { checklistOutcome: "MIXED" };
    case "fail":
      return { checklistOutcome: "FAIL" };
    case "insufficient":
      return { checklistOutcome: "INSUFFICIENT" };
    default:
      return profileWhere(filter);
  }
}

/** The checklist columns a screened row carries (null when it could not be run). */
export interface ChecklistColumns {
  checklistOutcome: string | null;
  checklistPassed: number | null;
  checklistAssessed: number | null;
  checklistReason: string | null;
  checklistYears: number | null;
  checklistSource: string | null;
}

export interface ScreenResultFilters {
  screenerIndex?: string;
  sector?: string;
  verdict?: string;
  /** Several verdicts at once, e.g. the actionable set shown by default */
  verdicts?: string[];
  minCompositeScore?: number;
  marketCapTier?: "micro" | "small" | "mid" | "large" | "mega";
  /** Buffett-style checklist outcome or profile */
  checklist?: ChecklistFilter;
  sortBy?: "compositeScore" | "marginOfSafety" | "ticker";
  sortDir?: "asc" | "desc";
  limit?: number;
}

const MARKET_CAP_RANGES: Record<
  NonNullable<ScreenResultFilters["marketCapTier"]>,
  { gte?: number; lt?: number }
> = {
  micro: { lt: 300_000_000 },
  small: { gte: 300_000_000, lt: 2_000_000_000 },
  mid: { gte: 2_000_000_000, lt: 10_000_000_000 },
  large: { gte: 10_000_000_000, lt: 200_000_000_000 },
  mega: { gte: 200_000_000_000 },
};

export async function upsertScreenResult(data: {
  ticker: string;
  companyName: string;
  currency: string;
  price: number;
  marketCap: number | null;
  sector: string | null;
  verdictLabel: string;
  compositeScore: number;
  valuationScore: number;
  healthScore: number;
  qualityScore: number;
  moatScore: number;
  marginOfSafety: number | null;
  pe: number | null;
  pb: number | null;
  ps: number | null;
  evEbitda: number | null;
  priceFcf: number | null;
  grahamNumber: number | null;
  screenerIndex: string;
  screenerAt: Date;
  verdictCaps?: string | null;
  errorMessage: string | null;
} & Partial<ChecklistColumns>): Promise<void> {
  await prisma.screenResult.upsert({
    where: {
      ticker_screenerIndex: { ticker: data.ticker, screenerIndex: data.screenerIndex },
    },
    create: data,
    update: data,
  });
}

/**
 * Delete an index's screen rows whose ticker is not in `tickers`: companies
 * that have left the index. Point-in-time snapshots are a separate table and
 * stay. Returns how many rows were deleted.
 */
export async function removeScreenResultsOutside(screenerIndex: string, tickers: string[]): Promise<number> {
  const { count } = await prisma.screenResult.deleteMany({
    where: { screenerIndex, ticker: { notIn: tickers } },
  });
  return count;
}

/** Append-only point-in-time record for backtesting — never updated, only inserted. */
export async function appendScreenSnapshot(data: {
  ticker: string;
  screenerIndex: string;
  screenerAt: Date;
  verdictLabel: string;
  compositeScore: number;
  marginOfSafety: number | null;
  price: number;
  currency: string;
  sector: string | null;
  verdictCaps: string | null;
  valuationScore: number;
  healthScore: number;
  qualityScore: number;
  moatScore: number;
  fairValue: number | null;
  valuationMethod: string;
  marketCap: number | null;
  modelVersion: string;
  dividendYield: number | null;
  lastSplitAt: string | null;
  lastSplitRatio: number | null;
  checklistOutcome?: string | null;
  checklistPassed?: number | null;
  checklistAssessed?: number | null;
  checklistVersion?: number | null;
}): Promise<void> {
  await prisma.screenSnapshot.create({ data });
}

export async function getScreenResults(
  filters: ScreenResultFilters = {},
): Promise<ScreenResultRecord[]> {
  const { screenerIndex, sector, verdict, verdicts, minCompositeScore, marketCapTier, checklist, sortBy = "compositeScore", sortDir = "desc", limit = 500 } = filters;

  const marketCapRange = marketCapTier ? MARKET_CAP_RANGES[marketCapTier] : undefined;

  const rows = await prisma.screenResult.findMany({
    where: {
      ...(screenerIndex ? { screenerIndex } : {}),
      ...(sector ? { sector } : {}),
      ...(verdicts && verdicts.length > 0
        ? { verdictLabel: { in: verdicts } }
        : verdict
          ? { verdictLabel: verdict }
          : {}),
      ...(minCompositeScore !== undefined ? { compositeScore: { gte: minCompositeScore } } : {}),
      ...(marketCapRange
        ? {
            marketCap: {
              not: null,
              ...(marketCapRange.gte !== undefined ? { gte: marketCapRange.gte } : {}),
              ...(marketCapRange.lt !== undefined ? { lt: marketCapRange.lt } : {}),
            },
          }
        : {}),
      errorMessage: null,
      // A profile also constrains the verdict, so it joins the verdict filter rather than replacing it.
      ...(checklist ? { AND: [checklistWhere(checklist)] } : {}),
    },
    // Margin of safety is nullable — pin its nulls last in both directions
    // (Postgres puts nulls first on ascending). The other sort fields are
    // non-nullable, where Prisma rejects the `nulls` option, so use the plain
    // form for them.
    orderBy:
      sortBy === "marginOfSafety"
        ? { marginOfSafety: { sort: sortDir, nulls: "last" } }
        : { [sortBy]: sortDir },
    take: limit,
  });

  return rows;
}

export async function getScreenResultsCount(): Promise<number> {
  return prisma.screenResult.count({ where: { errorMessage: null } });
}

export async function getScreenMeta(screenerIndex?: string): Promise<{
  lastRunAt: Date | null;
  totalScreened: number;
  totalErrors: number;
  /** Count per verdict for the whole index, independent of any display filter */
  verdictCounts: Record<string, number>;
  /** Count per checklist outcome for the whole index ("NONE" = not yet assessed) */
  checklistCounts: Record<string, number>;
}> {
  const where = screenerIndex ? { screenerIndex } : {};
  const [latest, totalScreened, totalErrors, grouped, checklistGrouped] = await Promise.all([
    prisma.screenResult.findFirst({ where, orderBy: { screenerAt: "desc" } }),
    prisma.screenResult.count({ where: { ...where, errorMessage: null } }),
    prisma.screenResult.count({ where: { ...where, NOT: { errorMessage: null } } }),
    // Grouped over the full screened universe — so Hold/Avoid still show real
    // totals when the view is filtered to actionable candidates only.
    prisma.screenResult.groupBy({
      by: ["verdictLabel"],
      where: { ...where, errorMessage: null },
      _count: { _all: true },
    }),
    prisma.screenResult.groupBy({
      by: ["checklistOutcome"],
      where: { ...where, errorMessage: null },
      _count: { _all: true },
    }),
  ]);

  const verdictCounts: Record<string, number> = {};
  for (const row of grouped) verdictCounts[row.verdictLabel] = row._count._all;
  const checklistCounts: Record<string, number> = {};
  for (const row of checklistGrouped) checklistCounts[row.checklistOutcome ?? "NONE"] = row._count._all;

  return {
    lastRunAt: latest?.screenerAt ?? null,
    totalScreened,
    totalErrors,
    verdictCounts,
    checklistCounts,
  };
}

import { normalizeTickerInput } from "@/lib/finance/normalize";
import { pruneScreenResults, runScreenChunk } from "@/lib/screener/batch";
import type { ScreenableCompany } from "@/lib/screener/cac40";
import { SP500_COMPANIES } from "@/lib/screener/sp500";
import { SCREEN_UNIVERSES } from "@/lib/screener/universes";

// Kept within the free serverless ceiling; the client walks the universe in
// chunks, so no single request needs to run long.
export const maxDuration = 60;

/** Companies processed per request — a chunk sized to finish comfortably in time. */
const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 60;

/**
 * The index's companies named in `tickers` (comma-separated), in the order
 * given, each once; names that are not in the list are ignored. At most
 * MAX_LIMIT, like any chunk.
 */
function namedCompanies(companies: ScreenableCompany[], tickers: string): ScreenableCompany[] {
  const byKey = new Map(companies.map((company) => [normalizeTickerInput(company.ticker), company]));
  const picked = new Map<string, ScreenableCompany>();
  for (const name of tickers.split(",")) {
    const key = normalizeTickerInput(name);
    const company = byKey.get(key);
    if (company && !picked.has(key)) picked.set(key, company);
  }
  return [...picked.values()].slice(0, MAX_LIMIT);
}

export async function POST(req: Request): Promise<Response> {
  // Screens are refreshed by the scheduled background job, not by visitors.
  // Require a shared secret so the expensive walk can't be triggered from the
  // open web; the run token is set on the server and held by the scheduler.
  const token = process.env.SCREEN_RUN_TOKEN;
  if (!token || req.headers.get("x-screen-token") !== token) {
    return Response.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const index = searchParams.get("index") ?? "SP500";
  const universe = SCREEN_UNIVERSES[index];
  const companies = universe ?? SP500_COMPANIES;

  const offset = Math.max(0, Number.parseInt(searchParams.get("offset") ?? "0", 10) || 0);
  const limitParam = Number.parseInt(searchParams.get("limit") ?? "", 10);
  const limit = Number.isFinite(limitParam)
    ? Math.min(MAX_LIMIT, Math.max(1, limitParam))
    : DEFAULT_LIMIT;

  // One run time, shared across every chunk, so the rows read as a single run.
  const atParam = searchParams.get("at");
  const parsedAt = atParam ? new Date(atParam) : new Date();
  const screenerAt = Number.isNaN(parsedAt.getTime()) ? new Date() : parsedAt;

  // The weekly refresh asks for this: a chunk then stops when the data source
  // refuses a whole wave, and the caller waits before resuming at nextOffset.
  const stopWhenBlocked = searchParams.get("stopWhenBlocked") === "1";

  // The weekly refresh names the companies the data source refused during its
  // walk, to screen just those again: only those are screened, from the start.
  const tickersParam = searchParams.get("tickers");
  const named = tickersParam === null ? null : namedCompanies(companies, tickersParam);
  const screened = named ?? companies;
  const from = named ? 0 : offset;
  const total = screened.length;

  // A walk starts at offset 0: first drop the rows of companies that have left
  // the index's list, so the screener shows current members only. Not being
  // able to tidy up must not stop the screen itself.
  let removed: number | null = null;
  if (offset === 0 && universe && !named) {
    try {
      removed = await pruneScreenResults(universe, index);
    } catch (err) {
      console.error(`[screen/run] could not remove ${index} rows for companies that left the list`, err);
    }
  }

  try {
    const { processed, errors, stale, retry, lastTicker, blocked } = await runScreenChunk({
      companies: screened,
      offset: from,
      limit: named ? named.length : limit,
      screenerIndex: index,
      screenerAt,
      stopWhenBlocked,
    });

    const nextOffset = from + processed;
    return Response.json({
      ok: true,
      index,
      total,
      processed,
      errors,
      // Of `errors`: companies not rated because they no longer trade.
      stale,
      // Companies the data source did not answer for; worth screening again later.
      retry,
      lastTicker,
      nextOffset,
      blocked,
      done: !blocked && nextOffset >= total,
      // Rows deleted for companies no longer in the list (first chunk only; null otherwise or on failure)
      removed,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unexpected error";
    return Response.json({ ok: false, error: message }, { status: 500 });
  }
}

import { pruneScreenResults, runScreenChunk } from "@/lib/screener/batch";
import { SP500_COMPANIES } from "@/lib/screener/sp500";
import { SCREEN_UNIVERSES } from "@/lib/screener/universes";

// Kept within the free serverless ceiling; the client walks the universe in
// chunks, so no single request needs to run long.
export const maxDuration = 60;

/** Companies processed per request — a chunk sized to finish comfortably in time. */
const DEFAULT_LIMIT = 30;
const MAX_LIMIT = 60;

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

  const total = companies.length;

  // A walk starts at offset 0: first drop the rows of companies that have left
  // the index's list, so the screener shows current members only. Not being
  // able to tidy up must not stop the screen itself.
  let removed: number | null = null;
  if (offset === 0 && universe) {
    try {
      removed = await pruneScreenResults(universe, index);
    } catch (err) {
      console.error(`[screen/run] could not remove ${index} rows for companies that left the list`, err);
    }
  }

  try {
    const { processed, errors, lastTicker, blocked } = await runScreenChunk({
      companies,
      offset,
      limit,
      screenerIndex: index,
      screenerAt,
      stopWhenBlocked,
    });

    const nextOffset = offset + processed;
    return Response.json({
      ok: true,
      index,
      total,
      processed,
      errors,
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

import { describe, expect, it } from "vitest";

import { BLOCKED_PAUSES_S, RETRY_BATCH, RETRY_WAIT_S, runIndex } from "../../scripts/refresh-screen.mjs";

/**
 * A stand-in for POST /api/screen/run over a list of `size` companies (T0, T1…).
 * `refusedOnce`: refused the first time they are screened, rated after that.
 * `stale`: always reported as no longer trading. `refusedTwice`: refused twice.
 * `blockAt`: walk offsets (or "retry") answered `blocked` that many times first.
 */
function fakeServer({ size, refusedOnce = [], refusedTwice = [], stale = [], blockAt = {} }) {
  const tickers = Array.from({ length: size }, (_, i) => `T${i}`);
  const seen = new Map();
  const blocks = { ...blockAt };
  const calls = [];

  function screen(list) {
    let errors = 0;
    let staleCount = 0;
    const retry = [];
    for (const t of list) {
      const n = (seen.get(t) ?? 0) + 1;
      seen.set(t, n);
      if ((refusedOnce.includes(t) && n === 1) || (refusedTwice.includes(t) && n <= 2)) {
        errors += 1;
        retry.push(t);
      } else if (stale.includes(t)) {
        errors += 1;
        staleCount += 1;
      }
    }
    return { errors, stale: staleCount, retry };
  }

  async function post(index, request) {
    calls.push({ index, ...request });
    const key = request.tickers ? "retry" : request.offset;
    if (request.stopWhenBlocked && blocks[key] > 0) {
      blocks[key] -= 1;
      const total = request.tickers ? request.tickers.length : size;
      const from = request.tickers ? 0 : request.offset;
      return { ok: true, total, processed: 0, errors: 0, stale: 0, retry: [], nextOffset: from, blocked: true, done: false };
    }
    if (request.tickers) {
      const list = request.tickers.filter((t) => tickers.includes(t));
      return { ok: true, total: list.length, processed: list.length, ...screen(list), nextOffset: list.length, blocked: false, done: true };
    }
    const list = tickers.slice(request.offset, request.offset + 30);
    const nextOffset = request.offset + list.length;
    return { ok: true, total: size, processed: list.length, ...screen(list), nextOffset, blocked: false, done: nextOffset >= size };
  }

  return { post, calls };
}

async function run(server) {
  const waits = [];
  const lines = [];
  const budget = { pausedMs: 0, pauses: 0 };
  const result = await runIndex("TEST", {
    post: server.post,
    budget,
    wait: async (ms) => void waits.push(ms),
    log: (line) => lines.push(line),
    warn: (line) => lines.push(line),
  });
  return { result, waits, lines, budget };
}

describe("refresh-screen runIndex", () => {
  it("walks the list once and does not wait when nothing was refused", async () => {
    const server = fakeServer({ size: 70, stale: ["T40"] });
    const { result, waits } = await run(server);
    expect(result).toEqual({ total: 70, dataErrors: 0, stale: 1, retried: 0, recovered: 0 });
    expect(server.calls.map((c) => c.offset)).toEqual([0, 30, 60]);
    expect(server.calls.some((c) => c.tickers)).toBe(false);
    expect(waits).toEqual([]);
  });

  it("screens the refused companies again once the walk is done, and counts what came out", async () => {
    const server = fakeServer({ size: 70, refusedOnce: ["T3", "T4", "T35"], refusedTwice: ["T50"] });
    const { result, waits, lines } = await run(server);
    const retries = server.calls.filter((c) => c.tickers);
    expect(retries).toHaveLength(1);
    expect(retries[0].tickers).toEqual(["T3", "T4", "T35", "T50"]);
    // The walk counted four errors; three were rated on the second attempt.
    expect(result).toEqual({ total: 70, dataErrors: 1, stale: 0, retried: 4, recovered: 3 });
    expect(waits).toEqual([RETRY_WAIT_S * 1000]);
    expect(lines).toContain("  TEST: 3 of 4 rated on the second attempt");
    // Every request of the index carries the same run time.
    expect(new Set(server.calls.map((c) => c.at)).size).toBe(1);
  });

  it("counts a refused company that turns out to no longer trade as such", async () => {
    const server = fakeServer({ size: 10, refusedOnce: ["T2"], stale: ["T2"] });
    expect((await run(server)).result).toEqual({ total: 10, dataErrors: 0, stale: 1, retried: 1, recovered: 0 });
  });

  it("pauses when the source refuses whole waves, in the walk and in the retry", async () => {
    const server = fakeServer({ size: 40, refusedOnce: ["T1"], blockAt: { 30: 2, retry: 1 } });
    const { result, waits, budget } = await run(server);
    expect(server.calls.filter((c) => c.offset === 30 && !c.tickers)).toHaveLength(3);
    expect(waits).toEqual([BLOCKED_PAUSES_S[0] * 1000, BLOCKED_PAUSES_S[1] * 1000, RETRY_WAIT_S * 1000, BLOCKED_PAUSES_S[0] * 1000]);
    expect(budget.pauses).toBe(3);
    expect(result).toEqual({ total: 40, dataErrors: 0, stale: 0, retried: 1, recovered: 1 });
  });

  it("sends the retry in batches", async () => {
    const refused = Array.from({ length: RETRY_BATCH + 5 }, (_, i) => `T${i}`);
    const server = fakeServer({ size: 60, refusedOnce: refused });
    const { result } = await run(server);
    expect(server.calls.filter((c) => c.tickers).map((c) => c.tickers.length)).toEqual([RETRY_BATCH, 5]);
    expect(result).toMatchObject({ dataErrors: 0, retried: RETRY_BATCH + 5, recovered: RETRY_BATCH + 5 });
  });

  it("stops asking to be stopped once the pauses are used up, so a long refusal cannot stall the run", async () => {
    const server = fakeServer({ size: 30, blockAt: { 0: 99 } });
    const { result, budget } = await run(server);
    expect(budget.pauses).toBe(BLOCKED_PAUSES_S.length);
    expect(server.calls.at(-1)).toMatchObject({ offset: 0, stopWhenBlocked: false });
    expect(result.total).toBe(30);
  });
});

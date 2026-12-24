#!/usr/bin/env node
/**
 * Refresh the Market Screener cache.
 *
 * Walks each index's universe through the guarded POST /api/screen/run endpoint
 * in chunks — the same work the app used to do on demand — so the ScreenResult
 * cache stays fresh WITHOUT any visitor triggering the long run. Intended to be
 * run on a schedule by GitHub Actions (.github/workflows/refresh-screen.yml).
 *
 * Env:
 *   SCREEN_RUN_URL   full endpoint URL, e.g. https://<app>/api/screen/run
 *   SCREEN_RUN_TOKEN shared secret matching the server's SCREEN_RUN_TOKEN
 *   SCREEN_INDICES   optional CSV to limit which indices run (blank = all)
 */

import { pathToFileURL } from "node:url";

// Every index the app can screen (see app/api/screen/run/route.ts).
const ALL_INDICES = [
  "SP500", "SP400", "RUSSELLMID", "RUSSELL2000",
  "FTSE100", "FTSE250", "AIM", "CAC40", "EUSC", "TOPIXSMALL",
];

const CHUNK_TIMEOUT_MS = 90_000; // a chunk caps at the serverless 60s + slack
const MAX_ATTEMPTS = 3;

// Yahoo throttles in bursts: for a few minutes every request fails, and a run
// that presses on turns hundreds of companies into errors. A chunk asked with
// stopWhenBlocked comes back `blocked` when a whole wave got no answer; we then
// wait and resume at the same company. Pauses grow while the refusal lasts;
// after the last one the next chunk is screened without stopping, so a long
// outage cannot stall the run, and the waiting in one run is capped.
export const BLOCKED_PAUSES_S = [90, 180, 360, 600];
export const MAX_PAUSE_TOTAL_MS = 75 * 60_000;

// A refusal usually starts in the middle of a wave, so the wave before each
// pause is answered only in part. Each chunk names the companies the source
// refused; once the index's walk is done we wait a little and screen those
// again, once. A company that fails a second time stays an error.
export const RETRY_WAIT_S = 60;
export const RETRY_BATCH = 30;

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;

/** A POST to the run endpoint: a walk chunk from `offset`, or the named `tickers`. */
export function makePoster(base, token) {
  return async function postChunk(index, { offset = 0, tickers, at, stopWhenBlocked }) {
    const params = new URLSearchParams({ index, offset: String(offset), at });
    if (tickers) params.set("tickers", tickers.join(","));
    if (stopWhenBlocked) params.set("stopWhenBlocked", "1");
    const res = await fetch(`${base}?${params}`, {
      method: "POST",
      headers: { "x-screen-token": token },
      signal: AbortSignal.timeout(CHUNK_TIMEOUT_MS),
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    if (!data.ok) throw new Error(data.error ?? "run failed");
    return data;
  };
}

/**
 * Screen one index: walk its list in chunks, then screen again the companies
 * the data source refused. `budget` ({ pausedMs, pauses }) is shared by every
 * index of a run, so the waiting stays capped across the run.
 */
export async function runIndex(index, { post, budget, wait = sleep, log = console.log, warn = console.warn }) {
  // One run timestamp per index, so all its rows read as a single run.
  const at = new Date().toISOString();

  async function send(request, where) {
    for (let attempt = 1; ; attempt += 1) {
      try {
        return await post(index, { ...request, at });
      } catch (err) {
        if (attempt >= MAX_ATTEMPTS) throw err;
        warn(`  ${index} ${where} failed (${err.message}); retry ${attempt}/${MAX_ATTEMPTS - 1}`);
        await wait(3000 * attempt);
      }
    }
  }

  const mayStop = (blockedInARow) => blockedInARow < BLOCKED_PAUSES_S.length && budget.pausedMs < MAX_PAUSE_TOTAL_MS;

  async function pause(blockedInARow, where) {
    const ms = Math.min(BLOCKED_PAUSES_S[blockedInARow] * 1000, MAX_PAUSE_TOTAL_MS - budget.pausedMs);
    budget.pauses += 1;
    budget.pausedMs += ms;
    warn(`  ${index} ${where}: data source not answering; pausing ${Math.round(ms / 1000)}s, then resuming here`);
    await wait(ms);
  }

  // ── The walk ──────────────────────────────────────────────────────────────
  let offset = 0;
  let total = 0;
  let errors = 0; // every company not rated, those that no longer trade included
  let stale = 0; // of those, companies whose last trade is too old to rate them
  const refused = [];
  let chunks = 0;
  let blockedInARow = 0;

  for (;;) {
    const data = await send({ offset, stopWhenBlocked: mayStop(blockedInARow) }, `@${offset}`);

    if (data.removed) {
      log(`  ${index}: removed ${data.removed} row(s) of companies no longer in the list`);
    }
    total = data.total;
    errors += data.errors ?? 0;
    stale += data.stale ?? 0;
    for (const ticker of data.retry ?? []) if (!refused.includes(ticker)) refused.push(ticker);
    offset = data.nextOffset;

    if (data.blocked) {
      await pause(blockedInARow, `@${offset}/${total}`);
      blockedInARow += 1;
      continue;
    }
    blockedInARow = 0;
    chunks += 1;
    if (chunks % 10 === 0 || data.done) {
      log(`  ${index}: ${offset}/${total} (${errors - stale} data errors)`);
    }
    if (data.done) break;
  }

  // ── The companies the source refused, once more ───────────────────────────
  let retried = 0;
  let recovered = 0;
  if (refused.length > 0) {
    log(`  ${index}: screening again ${plural(refused.length, "company", "companies")} the data source refused, in ${RETRY_WAIT_S}s`);
    await wait(RETRY_WAIT_S * 1000);
    let pending = refused;
    blockedInARow = 0;
    while (pending.length > 0) {
      const batch = pending.slice(0, RETRY_BATCH);
      const data = await send({ tickers: batch, stopWhenBlocked: mayStop(blockedInARow) }, "retry");
      // These companies were counted as errors by the walk; count them again as they came out now.
      retried += data.processed;
      recovered += data.processed - (data.errors ?? 0);
      errors += (data.errors ?? 0) - data.processed;
      stale += data.stale ?? 0;
      if (data.blocked) {
        pending = pending.slice(data.processed);
        await pause(blockedInARow, `retry, ${plural(pending.length, "company", "companies")} left`);
        blockedInARow += 1;
        continue;
      }
      blockedInARow = 0;
      pending = pending.slice(batch.length);
    }
    log(`  ${index}: ${recovered} of ${retried} rated on the second attempt`);
  }

  return { total, dataErrors: errors - stale, stale, retried, recovered };
}

async function main() {
  const BASE = process.env.SCREEN_RUN_URL;
  const TOKEN = process.env.SCREEN_RUN_TOKEN;
  const ONLY = process.env.SCREEN_INDICES;

  if (!BASE || !TOKEN) {
    console.error("Missing SCREEN_RUN_URL or SCREEN_RUN_TOKEN");
    process.exit(1);
  }

  const indices = ONLY
    ? ONLY.split(",").map((s) => s.trim()).filter(Boolean)
    : ALL_INDICES;

  const post = makePoster(BASE, TOKEN);
  const budget = { pausedMs: 0, pauses: 0 };
  const startedAt = Date.now();
  let failed = 0;
  let retriedAll = 0;
  let recoveredAll = 0;

  for (const index of indices) {
    console.log(`> ${index}`);
    try {
      const { total, dataErrors, stale, retried, recovered } = await runIndex(index, { post, budget });
      retriedAll += retried;
      recoveredAll += recovered;
      console.log(`OK ${index}: ${total} companies, ${dataErrors} data errors, ${stale} no longer trading`);
    } catch (err) {
      failed += 1;
      console.error(`FAIL ${index}: ${err.message}`);
    }
  }

  const mins = ((Date.now() - startedAt) / 60000).toFixed(1);
  if (budget.pauses > 0) {
    console.log(`Paused ${budget.pauses} time(s), ${(budget.pausedMs / 60000).toFixed(1)} min in all, while the data source was not answering.`);
  }
  if (retriedAll > 0) {
    console.log(`Screened again ${plural(retriedAll, "company", "companies")} the data source had refused: ${recoveredAll} rated.`);
  }
  console.log(`Done in ${mins} min. ${failed} index(es) failed.`);
  process.exit(failed > 0 ? 1 : 0);
}

// Run when called as a script; tests import runIndex without running anything.
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  await main();
}

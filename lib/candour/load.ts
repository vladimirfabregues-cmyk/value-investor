import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

import { CandourAssessment } from "@/lib/candour/schema";
import { summarizeCandour, type CandourIndex } from "@/lib/candour/summary";

/**
 * Server only. Reads the management-candour agent's results from data/candour,
 * where they are committed once scripts/candour/verify.mjs has passed them;
 * next.config.ts ships the folder with the functions that read it. Each file is
 * checked against the schema again here, and one that fails is left out rather
 * than shown.
 */
export const CANDOUR_DIR = path.join(process.cwd(), "data", "candour");

/** A file is named by the screener's ticker: capitals, digits, dots and dashes. No other name is ever read. */
const TICKER = /^[A-Z0-9][A-Z0-9.-]{0,19}$/;

async function readAssessment(dir: string, ticker: string): Promise<CandourAssessment | null> {
  const file = `${ticker}.json`;
  try {
    const parsed = CandourAssessment.safeParse(JSON.parse(await readFile(path.join(dir, file), "utf8")));
    if (parsed.success && parsed.data.ticker === ticker) return parsed.data;
    console.warn(`[candour] ${file} does not match the schema or its ticker; left out`);
  } catch (err) {
    if ((err as NodeJS.ErrnoException).code !== "ENOENT") {
      console.warn(`[candour] could not read ${file}: ${(err as Error).message}`);
    }
  }
  return null;
}

/** One company's assessment, or null when it has none. */
export async function loadCandourAssessment(ticker: string, dir: string = CANDOUR_DIR): Promise<CandourAssessment | null> {
  return TICKER.test(ticker) ? readAssessment(dir, ticker) : null;
}

async function buildIndex(dir: string): Promise<CandourIndex> {
  let files: string[];
  try {
    files = await readdir(dir);
  } catch {
    return {};
  }
  const tickers = files.filter((f) => f.endsWith(".json")).map((f) => f.slice(0, -".json".length));
  const assessments = await Promise.all(tickers.map((t) => loadCandourAssessment(t, dir)));
  const index: CandourIndex = {};
  for (const a of assessments) if (a) index[a.ticker] = summarizeCandour(a);
  return index;
}

let cached: Promise<CandourIndex> | null = null;

/**
 * Every assessment's six verdicts, by ticker. A production server reads the
 * folder once (the files only change with a deploy); elsewhere it is read
 * afresh, so a new result shows up without a restart.
 */
export function loadCandourIndex(dir: string = CANDOUR_DIR): Promise<CandourIndex> {
  const cacheable = process.env.NODE_ENV === "production" && dir === CANDOUR_DIR;
  if (cacheable && cached) return cached;
  const index = buildIndex(dir);
  if (cacheable) cached = index;
  return index;
}

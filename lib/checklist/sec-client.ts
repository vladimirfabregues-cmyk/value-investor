/**
 * SEC EDGAR access for the checklist: free, no key, but with house rules —
 * at most 10 requests a second and a User-Agent naming who is asking
 * (https://www.sec.gov/os/accessing-edgar-data). Set SEC_USER_AGENT to
 * "<app name> <contact email>" in the deployment; the default below is the
 * app's existing EDGAR identity.
 *
 * The weekly screener runs one chunk at a time, so an in-process limiter is
 * enough to stay under the SEC's ceiling.
 */

const DEFAULT_USER_AGENT = "ValueDesk research@valuedeskapp.com";

export function secUserAgent(): string {
  const ua = process.env.SEC_USER_AGENT?.trim();
  return ua ? ua : DEFAULT_USER_AGENT;
}

/** Eight requests a second: under the SEC's ten, with room for clock jitter. */
const MIN_GAP_MS = 125;
let nextSlot = 0;

async function takeSlot(): Promise<void> {
  const now = Date.now();
  const at = Math.max(now, nextSlot);
  nextSlot = at + MIN_GAP_MS;
  if (at > now) await new Promise((resolve) => setTimeout(resolve, at - now));
}

export async function secJson<T>(url: string, timeoutMs = 10_000): Promise<T> {
  await takeSlot();
  const res = await fetch(url, {
    headers: { "User-Agent": secUserAgent(), Accept: "application/json" },
    signal: AbortSignal.timeout(timeoutMs),
  });
  if (!res.ok) throw new Error(`SEC ${res.status} for ${new URL(url).pathname}`);
  return (await res.json()) as T;
}

// ── ticker → CIK ─────────────────────────────────────────────────────────────

let tickerMap: Map<string, string> | null = null;
let mapPromise: Promise<Map<string, string>> | null = null;
let mapFailedAt = 0;
const MAP_RETRY_MS = 5 * 60_000;

async function loadTickerMap(): Promise<Map<string, string>> {
  if (tickerMap) return tickerMap;
  if (Date.now() - mapFailedAt < MAP_RETRY_MS) throw new Error("SEC ticker map unavailable");
  mapPromise ??= secJson<Record<string, { cik_str: number; ticker: string }>>("https://www.sec.gov/files/company_tickers.json", 15_000)
    .then((data) => {
      const map = new Map<string, string>();
      for (const e of Object.values(data)) {
        if (e?.ticker) map.set(e.ticker.toUpperCase(), String(e.cik_str).padStart(10, "0"));
      }
      tickerMap = map;
      return map;
    })
    .catch((err) => {
      mapFailedAt = Date.now();
      throw err;
    })
    .finally(() => {
      mapPromise = null;
    });
  return mapPromise;
}

/** The company's CIK, or null when the SEC lists no such ticker. Throws when the directory is unreachable. */
export async function resolveCik(ticker: string): Promise<string | null> {
  const map = await loadTickerMap();
  // The SEC writes class shares with a dash (BRK-B); some lists use a dot.
  return map.get(ticker.toUpperCase().replace(/\./g, "-")) ?? null;
}

export const submissionsUrl = (cik: string) => `https://data.sec.gov/submissions/CIK${cik}.json`;
export const companyFactsUrl = (cik: string) => `https://data.sec.gov/api/xbrl/companyfacts/CIK${cik}.json`;

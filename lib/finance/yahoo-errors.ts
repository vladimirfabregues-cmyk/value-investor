/**
 * Reading Yahoo Finance failures.
 *
 * The yahoo-finance2 library reports an unknown symbol as a plain Error
 * ("Quote not found for symbol: X", from Yahoo's JSON error), a refused or
 * failed request as an HTTPError carrying the HTTP status in `code` (429 when
 * Yahoo throttles), and a network failure as a TypeError ("fetch failed").
 * Telling them apart decides whether a company is really unknown, or whether
 * Yahoo simply did not answer and the same request will work a little later.
 */

export type YahooFailureKind =
  /** Yahoo answered that it does not know the symbol. */
  | "not_found"
  /** Yahoo did not answer: throttled, refused, down, or unreachable. */
  | "unavailable"
  /** Anything else; callers keep their previous behaviour for these. */
  | "unknown";

export interface YahooFailure {
  kind: YahooFailureKind;
  /** Short reason for logs and stored error messages, e.g. "HTTP 429: Too Many Requests". */
  detail: string;
}

const UNAVAILABLE_TEXT =
  /too many requests|rate.?limit|crumb|cookie|unauthori[sz]ed|forbidden|timed? ?out|timeout|fetch failed|socket|network|econnreset|econnrefused|etimedout|eai_again|enotfound|und_err|not parsable|unexpected redirect|service unavailable|bad gateway/i;
const NOT_FOUND_TEXT = /not found|invalid symbol|no data found/i;

function firstLine(text: string, max = 120): string {
  const line = text.split("\n")[0].replace(/\s+/g, " ").trim();
  return line.length > max ? `${line.slice(0, max - 1)}…` : line;
}

function causeCode(err: Error): string | null {
  const cause = (err as { cause?: unknown }).cause;
  if (cause && typeof cause === "object") {
    const code = (cause as { code?: unknown }).code;
    if (typeof code === "string") return code;
    const message = (cause as { message?: unknown }).message;
    if (typeof message === "string") return firstLine(message, 60);
  }
  return null;
}

export function classifyYahooError(err: unknown): YahooFailure {
  if (!(err instanceof Error)) {
    const text = String(err);
    return { kind: UNAVAILABLE_TEXT.test(text) ? "unavailable" : "unknown", detail: firstLine(text) };
  }

  const code = (err as { code?: unknown }).code;
  const status = typeof code === "number" ? code : null;
  const cause = causeCode(err);
  const message = firstLine(err.message || err.name);
  const detail = status !== null ? `HTTP ${status}: ${message}` : cause ? `${message} (${cause})` : message;

  if (status !== null) {
    if (status === 404) return { kind: "not_found", detail };
    if (status === 401 || status === 403 || status === 408 || status === 429 || status >= 500) {
      return { kind: "unavailable", detail };
    }
  }
  if (err.name === "AbortError" || err.name === "TimeoutError") return { kind: "unavailable", detail };
  if (err.name === "BadRequestError") return { kind: "not_found", detail };
  if (UNAVAILABLE_TEXT.test(`${err.message} ${cause ?? ""}`)) return { kind: "unavailable", detail };
  if (NOT_FOUND_TEXT.test(err.message)) return { kind: "not_found", detail };
  return { kind: "unknown", detail };
}

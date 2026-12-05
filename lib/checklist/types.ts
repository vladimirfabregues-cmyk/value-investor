/**
 * Buffett-style quality checklist: shared types.
 *
 * The checklist is a deterministic, free-data version of the six-pass reading
 * routine in "How Buffett Read Annual Reports" (kill screen → business & moat →
 * management → alignment & capital allocation → accounting → durability).
 * Every figure is computed from reported statements (SEC EDGAR for US
 * companies, Yahoo Finance for every market); nothing is estimated by a model.
 * Pass 3 (management candour) needs a human to read the report and is left to
 * the reader.
 */

/** Bump whenever a rule, threshold or input changes, so stored results can be told apart. */
export const CHECKLIST_VERSION = 1;

/** The longest record the checklist reads: Buffett asked for ten years. */
export const MAX_WINDOW_YEARS = 10;

/** One fiscal year of reported figures, in the statement currency. Flows are positive magnitudes. */
export interface AnnualRow {
  /** Fiscal year end, YYYY-MM-DD. */
  end: string;
  revenue: number | null;
  grossProfit: number | null;
  operatingIncome: number | null;
  netIncome: number | null;
  pretaxIncome: number | null;
  incomeTax: number | null;
  depreciation: number | null;
  /** Stock-based compensation expense. */
  sbc: number | null;
  operatingCashFlow: number | null;
  /** Cash spent on property, plant and equipment. */
  capex: number | null;
  /** Cash spent repurchasing the company's own shares. */
  buybacks: number | null;
  /** Cash dividends paid to shareholders. */
  dividends: number | null;
  /** Goodwill, intangible and asset impairment charges. */
  impairments: number | null;
  /** Restructuring charges. */
  restructuring: number | null;
  /** Weighted-average diluted shares, restated for later splits. */
  dilutedShares: number | null;
  equity: number | null;
  totalDebt: number | null;
  /** Debt due within twelve months. */
  currentDebt: number | null;
  /** Cash, equivalents and short-term investments. */
  cash: number | null;
  receivables: number | null;
  inventory: number | null;
  /** Net balance-sheet liability for pensions and other post-retirement benefits. */
  pensionDeficit: number | null;
}

export type AnnualField = Exclude<keyof AnnualRow, "end">;

export const ANNUAL_FIELDS: readonly AnnualField[] = [
  "revenue", "grossProfit", "operatingIncome", "netIncome", "pretaxIncome", "incomeTax", "depreciation",
  "sbc", "operatingCashFlow", "capex", "buybacks", "dividends", "impairments", "restructuring",
  "dilutedShares", "equity", "totalDebt", "currentDebt", "cash", "receivables", "inventory", "pensionDeficit",
];

export const emptyRow = (end: string): AnnualRow => ({
  end,
  ...(Object.fromEntries(ANNUAL_FIELDS.map((f) => [f, null])) as Record<AnnualField, null>),
});

/** A filing that the kill screen treats as a warning sign (US companies, SEC EDGAR). */
export interface FilingEvent {
  /**
   * non_reliance  — 8-K item 4.02: previously issued statements should no longer be relied on (a restatement)
   * auditor_change — 8-K item 4.01: the auditor resigned, was dismissed or was replaced
   * late_annual / late_quarterly — Form NT 10-K / NT 10-Q: the company could not file on time
   */
  kind: "non_reliance" | "auditor_change" | "late_annual" | "late_quarterly";
  /** Filing date, YYYY-MM-DD. */
  date: string;
  form: string;
  /** SEC accession number, e.g. 0001375365-24-000036. */
  accession: string;
}

export interface FilingEvents {
  list: FilingEvent[];
  /** Earliest filing date the downloaded filing index reaches back to. */
  coveredFrom: string;
}

export type CheckId =
  | "restatement" | "late_filing" | "auditor_change" | "debt_load" | "loss_years"
  | "returns_on_capital" | "margin_stability" | "capital_intensity"
  | "share_count" | "payouts_covered" | "stock_pay" | "retained_earnings" | "writedowns"
  | "cash_conversion" | "working_capital" | "recurring_charges"
  | "sales_trend" | "near_term_debt" | "pension";

/** The checklist's passes, numbered as in the source document (pass 3 is the human read). */
export type ChecklistPass = 1 | 2 | 4 | 5 | 6;

export type CheckStatus = "pass" | "fail" | "insufficient" | "na";
export type Severity = "critical" | "major" | "minor";

export interface CheckResult {
  id: CheckId;
  pass: ChecklistPass;
  status: CheckStatus;
  /** Set when status is "fail". */
  severity?: Severity;
  /** The measured figure, rounded for display. */
  value?: number | null;
  unit?: "pct" | "x" | "years" | "count";
  /** For counts: out of how many years or filings. */
  outOf?: number;
  /** Supporting figures for the detail view, e.g. { min: 38.2, max: 45.1 }. */
  figures?: Record<string, number>;
  /** First and last fiscal year end the figure covers. */
  from?: string;
  to?: string;
  /** Short machine-readable qualifier the UI translates, e.g. "net_cash", "none_reported", "roe". */
  note?: string;
  /** Filings behind an event check. */
  evidence?: FilingEvent[];
}

export type ChecklistOutcome = "PASS" | "MIXED" | "FAIL" | "INSUFFICIENT" | "NA";

export type ChecklistSource = "SEC" | "YAHOO" | "SEC+YAHOO";

export interface ChecklistResult {
  version: number;
  outcome: ChecklistOutcome;
  /** Checks that passed. */
  passed: number;
  /** Checks with a verdict (pass or fail). */
  assessed: number;
  /** Checks that apply to this kind of company (assessed + insufficient). */
  applicable: number;
  /** Most severe failed check, for a one-line reason. */
  reason: CheckId | null;
  /** Fiscal years in the window. */
  years: number;
  source: ChecklistSource | null;
  from: string | null;
  to: string | null;
  /** Whether the SEC filing-history checks could run (US filers only). */
  eventsChecked: boolean;
  checks: CheckResult[];
}

/** How a company's economics should be read: bank-like balance sheets and regulated utilities differ. */
export type CompanyKind = "operating" | "bank" | "reit" | "utility" | "fund";

/** Month-end closes, split-adjusted, in the same units as `priceNow`. */
export interface MonthlyCloses {
  /** First month, YYYY-MM. */
  start: string;
  /** One close per month from `start`; null where Yahoo had no bar. */
  closes: Array<number | null>;
}

export interface ChecklistContext {
  /** "Today", YYYY-MM-DD: the reference date for filing-history windows. */
  asOf: string;
  kind: CompanyKind;
  /** Market capitalisation in the listing currency. */
  marketCap: number | null;
  /** Current share price in the listing currency (same units as `prices`). */
  priceNow: number | null;
  /** Multiply a statement-currency amount by this to express it in the listing currency. */
  fxToListing: number;
  /** SEC filing history; null when not checked (non-US listing, or EDGAR unavailable). */
  events: FilingEvents | null;
  /** Month-end price history for the retained-earnings test; null when unavailable. */
  prices: MonthlyCloses | null;
}

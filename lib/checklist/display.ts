/**
 * Wording for the checklist in the screener: pure functions shared by the
 * results table, the company dialog and the CSV export. They only arrange the
 * figures the engine already computed; nothing here calculates or estimates.
 */

import type { CheckId, CheckResult, ChecklistPass } from "@/lib/checklist/types";
import type { Translator } from "@/lib/i18n/translate";
import type { Locale } from "@/lib/i18n/translations";

/** The checklist fields a screener row carries. */
export interface ChecklistRowFields {
  checklistOutcome: string | null;
  checklistPassed: number | null;
  checklistAssessed: number | null;
  checklistReason: string | null;
  checklistYears: number | null;
  checklistSource: string | null;
}

/**
 * Fewer annual reports than this and the record is marked as short: the
 * engine then caps trend failures at "minor" and skips the retained-earnings
 * test (five reports span the 3.5 years it asks for).
 */
export const SHORT_RECORD_REPORTS = 5;

export const isShortRecord = (years: number | null | undefined): boolean =>
  years !== null && years !== undefined && years > 0 && years < SHORT_RECORD_REPORTS;

/** Notes that name the measure inside the figure's sentence rather than qualify the result. */
const MEASURE_NOTES = new Set(["roic", "roe", "operating", "gross", "vs_fcf", "vs_earnings", "with_inventory"]);

/** Checks whose figure is a yearly rate of change, shown with its sign. */
const SIGNED: ReadonlySet<CheckId> = new Set(["share_count", "sales_trend", "working_capital"]);

/** Filing-history checks name their own window ("last 5 years") in the sentence. */
const EVENT_CHECKS: ReadonlySet<CheckId> = new Set(["restatement", "late_filing", "auditor_change"]);

const numberLocale = (locale: Locale) => (locale === "fr" ? "fr-FR" : "en-GB");

export function formatNumber(value: number, locale: Locale, maxDecimals: number, signed = false): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    maximumFractionDigits: maxDecimals,
    minimumFractionDigits: 0,
    signDisplay: signed ? "exceptZero" : "auto",
  }).format(value);
}

export function formatPct(value: number, locale: Locale, signed = false): string {
  // French typography puts a narrow no-break space before the percent sign.
  return `${formatNumber(value, locale, 1, signed)}${locale === "fr" ? " %" : "%"}`;
}

/** A YYYY-MM-DD date as "5 Dec 2026" / "5 déc. 2026". */
export function formatDay(ymd: string, locale: Locale): string {
  const d = new Date(ymd.length === 10 ? `${ymd}T00:00:00Z` : ymd);
  if (Number.isNaN(d.getTime())) return ymd;
  return d.toLocaleDateString(numberLocale(locale), { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}

/** The check's measured figure with its unit, or null when it has none. */
export function formatCheckValue(check: CheckResult, t: Translator, locale: Locale): string | null {
  const v = check.value;
  if (v === null || v === undefined || !Number.isFinite(v)) return null;
  // The working-capital figure is a gap between two growth rates: percentage points.
  if (check.id === "working_capital") return `${formatNumber(v, locale, 1, true)} ${t("screen.checklist.units.points")}`;
  switch (check.unit) {
    case "pct":
      return formatPct(v, locale, SIGNED.has(check.id));
    case "x":
      return `${formatNumber(v, locale, 2)}×`;
    case "years":
      return `${formatNumber(v, locale, 1)} ${t("screen.checklist.units.years")}`;
    default:
      return formatNumber(v, locale, 0);
  }
}

/** One sentence saying what was measured and the result, e.g. "Capital spending ÷ operating cash flow: 22%". */
export function checkFigureText(check: CheckResult, t: Translator, locale: Locale): string | null {
  const value = formatCheckValue(check, t, locale);
  if (value === null) return null;
  const pct = (x: number | undefined) => (x === undefined ? "—" : formatPct(x, locale));
  const fallbackMeasure =
    check.id === "working_capital" ? "receivables" : check.id === "returns_on_capital" ? "roic" : check.id === "margin_stability" ? "operating" : "vs_fcf";
  const measure = t(`screen.checklist.metrics.${check.note && MEASURE_NOTES.has(check.note) ? check.note : fallbackMeasure}`);
  return t(`screen.checklist.checks.${check.id}.value`, {
    value,
    outOf: check.outOf ?? "—",
    min: pct(check.figures?.min),
    max: pct(check.figures?.max),
    metric: measure,
    base: measure,
    what: measure,
  });
}

/** Why a check could not run, or what shaped its result; null when there is nothing to add. */
export function checkNoteText(check: CheckResult, t: Translator): string | null {
  const note = check.note && !MEASURE_NOTES.has(check.note) ? check.note : null;
  if (note === "short_record" && check.status === "insufficient") return t("screen.checklist.notes.short_record_insufficient");
  if (note) return t(`screen.checklist.notes.${note}`);
  if (check.status === "insufficient") return t("screen.checklist.notes.missing");
  return null;
}

/** The fiscal years a figure covers ("fiscal 2016–2025"), or null for the filing-history checks. */
export function checkPeriodText(check: CheckResult, t: Translator): string | null {
  if (EVENT_CHECKS.has(check.id)) return null;
  const from = check.from?.slice(0, 4);
  const to = check.to?.slice(0, 4);
  if (from && to && from !== to) return t("screen.checklist.period.range", { from, to });
  if (to) return t("screen.checklist.period.single", { year: to });
  return null;
}

export type CheckTone = "pass" | "minor" | "major" | "critical" | "insufficient" | "na";

export const checkTone = (check: CheckResult): CheckTone =>
  check.status === "fail" ? (check.severity ?? "major") : check.status;

const SEVERITY_ORDER = { critical: 0, major: 1, minor: 2 } as const;

/** Failed checks, most severe first; the checklist's own order breaks ties. */
export function flaggedChecks(checks: CheckResult[]): CheckResult[] {
  return checks
    .map((c, i) => ({ c, i }))
    .filter(({ c }) => c.status === "fail")
    .sort((a, b) => SEVERITY_ORDER[a.c.severity ?? "major"] - SEVERITY_ORDER[b.c.severity ?? "major"] || a.i - b.i)
    .map(({ c }) => c);
}

/** The passes the code runs, in the reading order of the source document (pass 3 is the human read). */
export const SCORED_PASSES: readonly ChecklistPass[] = [1, 2, 4, 5, 6];

export function checksByPass(checks: CheckResult[]): Array<{ pass: ChecklistPass; checks: CheckResult[] }> {
  return SCORED_PASSES.map((pass) => ({ pass, checks: checks.filter((c) => c.pass === pass) })).filter((g) => g.checks.length > 0);
}

/** What the screener shows for a row: the outcome, "passed/assessed", the main flag and a short-record marker. */
export function summarizeChecklist(row: ChecklistRowFields, t: Translator): {
  label: string;
  fraction: string | null;
  detail: string | null;
  title: string;
} {
  const outcome = row.checklistOutcome;
  if (!outcome) {
    const label = t("screen.checklist.notAssessed");
    return { label, fraction: null, detail: null, title: `${label}: ${t("screen.checklist.outcomeDefs.NONE")}` };
  }
  const label = t(`screen.checklist.outcomes.${outcome}`);
  const graded = outcome !== "NA";
  const fraction =
    graded && row.checklistPassed !== null && row.checklistAssessed !== null
      ? t("screen.checklist.passedOf", { passed: row.checklistPassed, assessed: row.checklistAssessed })
      : null;
  const detail = [
    graded && row.checklistReason && (outcome === "FAIL" || outcome === "MIXED")
      ? t(`screen.checklist.checks.${row.checklistReason}.label`)
      : null,
    graded && isShortRecord(row.checklistYears) ? t("screen.checklist.shortRecord", { years: row.checklistYears! }) : null,
  ].filter(Boolean);
  const title = [
    `${label}: ${t(`screen.checklist.outcomeDefs.${outcome}`)}`,
    fraction ? t("screen.checklist.passedOfTitle", { passed: row.checklistPassed!, assessed: row.checklistAssessed! }) : null,
    graded && row.checklistReason && (outcome === "FAIL" || outcome === "MIXED")
      ? t("screen.checklist.mainFlag", { check: t(`screen.checklist.checks.${row.checklistReason}.label`) })
      : null,
    graded && row.checklistYears ? t("screen.checklist.yearsOf", { years: row.checklistYears }) : null,
    graded && row.checklistSource ? t(`screen.checklist.sources.${row.checklistSource}`) : null,
  ]
    .filter(Boolean)
    .join(" · ");
  return { label, fraction, detail: detail.length ? detail.join(" · ") : null, title };
}

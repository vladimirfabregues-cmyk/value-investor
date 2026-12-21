"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { AlertTriangle, Clock, Download, TrendingUp, TrendingDown, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectSeparator, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CandourStrip, useCandourIndex } from "@/components/screen/candour";
import { ChecklistDistribution, ChecklistSummary } from "@/components/screen/checklist";
import { VerdictModal } from "@/components/screen/verdict-modal";
import { isChecklistFilter, isProfileFilter, OUTCOME_FILTERS, PROFILE_FILTERS, type ChecklistFilter } from "@/lib/checklist/filters";
import { describeValuationGap, formatDiscountPremium } from "@/lib/finance/valuation-gap";
import { formatCurrency } from "@/lib/utils/format";
import { inferExchangeFromTicker } from "@/lib/finance/exchanges";
import { capLabel } from "@/lib/finance/verdict-explanation-prose";
import { translateSector } from "@/lib/finance/prose";
import { useTranslation } from "@/lib/i18n/locale-context";
import { computeScreenFunnel } from "@/lib/screener/funnel";
import { buildScreenCsv } from "@/lib/screener/csv";
import { VERDICT_LABELS, verdictDefinition } from "@/lib/finance/verdict";
import type { ScreenResultRecord, ScreenResultFilters } from "@/lib/db/screen-queries";

interface ScreenMeta {
  lastRunAt: Date | string | null;
  totalScreened: number;
  totalErrors: number;
  /** Count per verdict across the whole index, independent of the display filter */
  verdictCounts?: Record<string, number>;
  /** Count per Buffett-checklist outcome across the whole index ("NONE" = not assessed yet) */
  checklistCounts?: Record<string, number>;
}

interface ScreenViewProps {
  initialResults: ScreenResultRecord[];
  initialMeta: ScreenMeta;
}

const VERDICTS = VERDICT_LABELS;

const SECTORS = [
  "Communication Services",
  "Consumer Discretionary",
  "Consumer Staples",
  "Energy",
  "Financials",
  "Health Care",
  "Industrials",
  "Information Technology",
  "Materials",
  "Real Estate",
  "Utilities",
];

// Per-verdict styling only — the display label comes from the i18n dictionary
// via useVerdictLabel(), never hard-coded here (P2-1).
const VERDICT_CONFIG: Record<string, { dot: string; text: string; chip: string }> = {
  STRONG_BUY: { dot: "bg-emerald-400", text: "text-emerald-300", chip: "border-emerald-500/30 bg-emerald-500/10" },
  BUY:        { dot: "bg-green-400",   text: "text-green-300",   chip: "border-green-500/25 bg-green-500/10" },
  WATCH:      { dot: "bg-amber-400",   text: "text-amber-300",   chip: "border-amber-500/25 bg-amber-500/10" },
  HOLD:       { dot: "bg-slate-400",   text: "text-slate-300",   chip: "border-slate-500/30 bg-slate-500/10" },
  AVOID:      { dot: "bg-red-400",     text: "text-red-300",     chip: "border-red-500/25 bg-red-500/10" },
  UNKNOWN:    { dot: "bg-zinc-500",    text: "text-zinc-400",    chip: "border-zinc-500/30 bg-zinc-500/10" },
};

/** Verdict label: the five standard verdicts share the app-wide keys; UNKNOWN → "Error". */
function useVerdictLabel() {
  const { t } = useTranslation();
  return (verdict: string) => (verdict === "UNKNOWN" ? t("screen.error") : t(`verdict.${verdict}`));
}

function CapFlags({ caps }: { caps: string | null }) {
  const { t } = useTranslation();
  if (!caps) return null;
  const list = caps.split(",");
  const readable = list.map((c) => capLabel(c, t)).join(" · ");
  // One count only: the digit is shown, and the full sentence is the badge's
  // accessible name + tooltip. Previously a visible (aria-hidden) digit sat
  // beside an sr-only sentence that also began with the digit, so the text/
  // a11y tree read the count twice ("11 conclusion cap: …").
  const label = t(list.length === 1 ? "screen.cappedCountOne" : "screen.cappedCountOther", {
    n: list.length,
    list: readable,
  });
  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex cursor-help items-center gap-1 rounded-full border border-amber-500/25 bg-amber-500/10 px-1.5 py-0.5 text-[10px] font-medium text-amber-300"
    >
      <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" />
      <span>{list.length}</span>
    </span>
  );
}

function VerdictBadge({ verdict }: { verdict: string }) {
  const verdictLabel = useVerdictLabel();
  const cfg = VERDICT_CONFIG[verdict] ?? VERDICT_CONFIG.UNKNOWN;
  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.chip} ${cfg.text}`}>
      <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
      {verdictLabel(verdict)}
    </span>
  );
}

function ScoreBar({ value }: { value: number }) {
  const color = value >= 70 ? "bg-emerald-400" : value >= 55 ? "bg-amber-400" : "bg-red-400/80";
  return (
    <div className="flex items-center gap-2.5">
      <div className="h-1 w-14 overflow-hidden rounded-full bg-white/[0.07]">
        <div className={`h-full rounded-full ${color}`} style={{ width: `${Math.min(100, value)}%` }} />
      </div>
      <span className="w-6 text-right tabular-nums text-xs text-foreground/80">{Math.round(value)}</span>
    </div>
  );
}

function MosBadge({ value }: { value: number | null | undefined }) {
  const { t } = useTranslation();
  // Never render a negative "margin of safety" — above estimated value is a premium.
  const gap = describeValuationGap(value);
  if (gap.magnitudePct === null) {
    return (
      <span title={t("screen.mosUnavailable")} className="text-xs text-muted-foreground">
        —
      </span>
    );
  }
  const isPremium = gap.kind === "premium";
  // One signed convention for the whole column: discount positive, premium in
  // parentheses. Parentheses carry the meaning; colour/icon are secondary.
  const title =
    gap.kind === "margin"
      ? t("analysis.evidence.marginOfSafety", { value: gap.display })
      : isPremium
        ? t("analysis.evidence.premium", { value: gap.display })
        : t("analysis.decision.pricedLabel");
  return (
    <span
      title={title}
      className={`inline-flex items-center justify-end gap-1 text-xs font-semibold tabular-nums ${
        gap.tone === "positive" ? "text-emerald-300" : gap.tone === "negative" ? "text-red-300/90" : "text-muted-foreground"
      }`}
    >
      {gap.tone === "positive" ? <TrendingUp className="h-3 w-3" aria-hidden="true" /> : isPremium ? <TrendingDown className="h-3 w-3" aria-hidden="true" /> : null}
      {formatDiscountPremium(value)}
    </span>
  );
}


type ActiveIndex =
  | "SP500" | "SP400" | "RUSSELL2000" | "RUSSELLMID"
  | "CAC40" | "FTSE100" | "FTSE250" | "AIM"
  | "TOPIXSMALL" | "EUSC";

const MARKET_GROUPS: { region: string; markets: { key: ActiveIndex; label: string; count: string }[] }[] = [
  {
    region: "United States",
    markets: [
      { key: "SP500",       label: "S&P 500",      count: "500" },
      { key: "SP400",       label: "S&P 400",      count: "400" },
      { key: "RUSSELLMID",  label: "Russell Mid",  count: "800" },
      { key: "RUSSELL2000", label: "Russell 2000", count: "1.9k" },
    ],
  },
  {
    region: "United Kingdom",
    markets: [
      { key: "FTSE100", label: "FTSE 100", count: "100" },
      { key: "FTSE250", label: "FTSE 250", count: "250" },
      { key: "AIM",     label: "AIM",      count: "400" },
    ],
  },
  {
    region: "Europe",
    markets: [
      { key: "CAC40", label: "CAC 40",          count: "40" },
      { key: "EUSC",  label: "MSCI Europe SC",  count: "820" },
    ],
  },
  {
    region: "Japan",
    markets: [
      { key: "TOPIXSMALL", label: "TOPIX Small", count: "1.2k" },
    ],
  },
];

// ── Sector-median helpers (client-side, no API call) ─────────────────────────

function median(values: number[]): number | null {
  if (values.length < 3) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
}

function buildSectorPeMap(rows: ScreenResultRecord[]): Map<string, number> {
  const bySector = new Map<string, number[]>();
  for (const r of rows) {
    if (!r.sector || r.pe === null || r.pe <= 0 || r.pe > 200) continue;
    const arr = bySector.get(r.sector) ?? [];
    arr.push(r.pe);
    bySector.set(r.sector, arr);
  }
  const out = new Map<string, number>();
  for (const [sector, pes] of bySector) {
    const med = median(pes);
    if (med !== null) out.set(sector, med);
  }
  return out;
}

/** Display ceiling for the P/E column — beyond this the exact multiple is not
 *  meaningfully scannable and the sector-median delta communicates nothing. */
const PE_DISPLAY_CAP = 100;

function PeVsSectorBadge({ pe, sectorMedian }: { pe: number | null; sectorMedian: number | null }) {
  if (pe === null || pe <= 0) return <span className="text-xs text-muted-foreground">—</span>;
  // Cap the display so an outlier (e.g. 677×) can't blow out the column; the
  // true multiple stays available in the tooltip.
  if (pe > PE_DISPLAY_CAP) {
    return (
      <span title={`P/E ${pe.toFixed(1)}×`} className="tabular-nums text-xs text-foreground/80">
        &gt;{PE_DISPLAY_CAP}×
      </span>
    );
  }
  const peStr = pe.toFixed(1) + "×";
  if (sectorMedian === null) return <span className="tabular-nums text-xs text-foreground/80">{peStr}</span>;
  const delta = ((pe - sectorMedian) / sectorMedian) * 100;
  const isDiscount = delta < -5;
  const isPremium = delta > 5;
  return (
    <span className="inline-flex items-baseline justify-end gap-1.5 tabular-nums text-xs text-foreground/80">
      {peStr}
      {isDiscount && <span className="text-[10px] font-semibold text-emerald-400">▼{Math.abs(delta).toFixed(0)}%</span>}
      {isPremium && <span className="text-[10px] font-semibold text-amber-400/90">▲{delta.toFixed(0)}%</span>}
    </span>
  );
}

/** Header cell that can be sorted, exposing state via aria-sort. */
function SortableTh({
  label,
  field,
  align = "left",
  title,
  sortBy,
  sortDir,
  onSort,
}: {
  label: string;
  field: "compositeScore" | "marginOfSafety" | "ticker";
  align?: "left" | "right";
  title?: string;
  sortBy: string;
  sortDir: "asc" | "desc";
  onSort: (field: "compositeScore" | "marginOfSafety" | "ticker") => void;
}) {
  const active = sortBy === field;
  return (
    <th
      scope="col"
      title={title}
      aria-sort={active ? (sortDir === "asc" ? "ascending" : "descending") : "none"}
      className={`px-4 py-3 font-medium ${align === "right" ? "text-right" : ""}`}
    >
      <button
        type="button"
        onClick={() => onSort(field)}
        className={`inline-flex items-center gap-1 uppercase tracking-[0.14em] transition hover:text-foreground ${
          active ? "text-primary" : ""
        }`}
      >
        {label}
        <span aria-hidden="true" className="text-[9px]">
          {active ? (sortDir === "asc" ? "▲" : "▼") : "↕"}
        </span>
      </button>
    </th>
  );
}

/** One stage of the screening funnel (Universe → Screened → Passed all gates). */
function FunnelStage({
  label,
  value,
  locale,
  emphasise,
}: {
  label: string;
  value: number;
  locale: "en" | "fr";
  emphasise?: boolean;
}) {
  return (
    <span className="inline-flex items-baseline gap-1.5">
      <span className="text-muted-foreground">{label}</span>
      <span className={`font-display tabular-nums ${emphasise ? "text-primary" : "text-foreground"}`}>
        {value.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB")}
      </span>
    </span>
  );
}

export function ScreenView({ initialResults, initialMeta }: ScreenViewProps) {
  const { t, locale } = useTranslation();
  // Management-candour readings by ticker: only the strong buys that were read.
  const candour = useCandourIndex();
  const verdictLabel = useVerdictLabel();
  const [activeIndex, setActiveIndex] = useState<ActiveIndex>("RUSSELL2000");
  const [results, setResults] = useState<ScreenResultRecord[]>(initialResults);
  const [allResults, setAllResults] = useState<ScreenResultRecord[]>(initialResults);
  const [meta, setMeta] = useState<ScreenMeta>(initialMeta);
  const [filters, setFilters] = useState<ScreenResultFilters>({});
  // Actionable candidates are shown first; seeing every rejected company is a
  // deliberate choice, not the default.
  const [candidatesOnly, setCandidatesOnly] = useState(true);
  const [isFiltering, setIsFiltering] = useState(false);
  const didInit = useRef(false);

  const ACTIONABLE = ["STRONG_BUY", "BUY", "WATCH"];

  const fetchResults = useCallback(async (f: ScreenResultFilters, index: ActiveIndex, updateBaseline = false) => {
    setIsFiltering(true);
    const params = new URLSearchParams();
    params.set("index", index);
    if (f.sector) params.set("sector", f.sector);
    if (f.verdict) params.set("verdict", f.verdict);
    if (f.verdicts?.length) params.set("verdicts", f.verdicts.join(","));
    if (f.minCompositeScore !== undefined) params.set("minScore", String(f.minCompositeScore));
    if (f.marketCapTier) params.set("marketCap", f.marketCapTier);
    if (f.checklist) params.set("checklist", f.checklist);
    if (f.sortBy) params.set("sortBy", f.sortBy);
    if (f.sortDir) params.set("sortDir", f.sortDir);
    const res = await fetch(`/api/screen/results?${params}`);
    const data = await res.json() as { results: ScreenResultRecord[]; meta: ScreenMeta };
    setResults(data.results);
    setMeta(data.meta);
    const noFilters = !f.sector && !f.verdict && !f.marketCapTier && !f.checklist && f.minCompositeScore === undefined;
    if (updateBaseline || noFilters) setAllResults(data.results);
    setIsFiltering(false);
  }, []);

  const handleFilterChange = useCallback((key: keyof ScreenResultFilters, value: string | undefined) => {
    const next = { ...filters, [key]: value || undefined };
    // Picking a specific verdict leaves candidate mode, and drops a checklist
    // profile, which carries its own verdicts.
    if (key === "verdict" && value) {
      setCandidatesOnly(false);
      next.verdicts = undefined;
      if (isProfileFilter(next.checklist)) next.checklist = undefined;
    }
    setFilters(next);
    void fetchResults(next, activeIndex);
  }, [filters, fetchResults, activeIndex]);

  const applyCandidateMode = useCallback((on: boolean) => {
    setCandidatesOnly(on);
    const next: ScreenResultFilters = {
      ...filters,
      verdict: undefined,
      verdicts: on ? ACTIONABLE : undefined,
      checklist: on && isProfileFilter(filters.checklist) ? undefined : filters.checklist,
    };
    setFilters(next);
    void fetchResults(next, activeIndex);
  }, [filters, fetchResults, activeIndex]);

  // Buffett checklist filter. An outcome (passed, failed…) narrows the current
  // view, candidates included; a profile (e.g. possible value traps) already
  // says which conclusions it covers, so it replaces the verdict filters.
  const handleChecklistChange = useCallback((value: ChecklistFilter | undefined) => {
    const next: ScreenResultFilters = { ...filters, checklist: value };
    if (isProfileFilter(value)) {
      setCandidatesOnly(false);
      next.verdict = undefined;
      next.verdicts = undefined;
    }
    setFilters(next);
    void fetchResults(next, activeIndex);
  }, [filters, fetchResults, activeIndex]);

  const handleSort = useCallback((field: "compositeScore" | "marginOfSafety" | "ticker") => {
    const sameField = (filters.sortBy ?? "compositeScore") === field;
    const nextDir: "asc" | "desc" = sameField && (filters.sortDir ?? "desc") === "desc" ? "asc" : "desc";
    const next = { ...filters, sortBy: field, sortDir: nextDir };
    setFilters(next);
    void fetchResults(next, activeIndex);
  }, [filters, fetchResults, activeIndex]);

  const handleIndexChange = useCallback((index: ActiveIndex) => {
    if (index === activeIndex) return;
    setActiveIndex(index);
    const cleared: ScreenResultFilters = candidatesOnly ? { verdicts: ACTIONABLE } : {};
    setFilters(cleared);
    void fetchResults(cleared, index, true);
  }, [activeIndex, fetchResults, candidatesOnly]);

  // Apply the candidate default once on mount.
  useEffect(() => {
    if (didInit.current) return;
    didInit.current = true;
    void fetchResults({ verdicts: ACTIONABLE }, activeIndex, true);
    setFilters({ verdicts: ACTIONABLE });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const toggleVerdictFilter = useCallback((verdict: string) => {
    handleFilterChange("verdict", filters.verdict === verdict ? undefined : verdict);
  }, [filters.verdict, handleFilterChange]);

  const lastRunLabel = meta.lastRunAt
    ? new Date(meta.lastRunAt).toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      })
    : null;

  // Sourced from the index-wide totals in meta, not the (possibly
  // candidate-filtered) rows on screen — so Hold and Avoid show their real
  // counts rather than 0 when the view is limited to actionable candidates.
  const verdictCounts = VERDICTS.reduce<Record<string, number>>((acc, v) => {
    acc[v] = meta.verdictCounts?.[v] ?? 0;
    return acc;
  }, {});

  // One source of truth for every count on the page (P1-3).
  const funnel = computeScreenFunnel(meta);

  const activeMarket = MARKET_GROUPS.flatMap((g) => g.markets).find((m) => m.key === activeIndex);

  // CSV export of exactly the rows on screen, with a self-describing header (P5-4).
  const handleExport = useCallback(() => {
    if (results.length === 0) return;
    const parts: string[] = [];
    if (candidatesOnly) parts.push(t("screen.filterSummary.candidates"));
    if (filters.sector) parts.push(`${t("screen.sector")}: ${filters.sector}`);
    if (filters.verdict) parts.push(`${t("screen.cols.verdict")}: ${verdictLabel(filters.verdict)}`);
    if (filters.marketCapTier) parts.push(`${t("screen.marketCap")}: ${filters.marketCapTier}`);
    if (filters.checklist) parts.push(t(`screen.checklist.filters.${filters.checklist}`));
    const csv = buildScreenCsv(results, {
      market: activeMarket?.label ?? activeIndex,
      filters: parts.length ? parts.join("; ") : t("screen.filterSummary.none"),
      runDate: lastRunLabel ?? "—",
      exportedAt: new Date().toLocaleDateString(locale === "fr" ? "fr-FR" : "en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
      verdictDisplay: (label) => verdictLabel(label),
      checklistDisplay: (outcome) => t(`screen.checklist.outcomes.${outcome}`),
      checkDisplay: (id) => t(`screen.checklist.checks.${id}.label`),
    });
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `value-investor-screener-${activeIndex.toLowerCase()}-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  }, [results, candidatesOnly, filters, activeMarket, activeIndex, lastRunLabel, locale, t, verdictLabel]);

  return (
    <div className="space-y-6">
      {/* ── Page header ── */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <div className="text-[11px] uppercase tracking-[0.24em] text-primary/90">{t("screen.eyebrow")}</div>
          <h1 className="mt-1.5 font-display text-4xl text-foreground">{t("screen.title")}</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {t("screen.subtitle")}
          </p>
        </div>
        {/* Screens are precomputed on a schedule; users read the cached result
            rather than triggering a long on-demand run. */}
        <p className="flex max-w-xs shrink-0 items-center gap-1.5 text-xs leading-5 text-muted-foreground sm:text-right">
          <Clock className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
          {t("screen.autoRefreshNote")}
        </p>
      </div>

      {/* ── Market picker, grouped by region ── */}
      <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 shadow-panel">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MARKET_GROUPS.map(({ region, markets }) => (
            <div key={region}>
              <div className="mb-2 text-[10px] font-medium uppercase tracking-[0.22em] text-muted-foreground">
                {t(`screen.regions.${region}`)}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {markets.map(({ key, label, count }) => {
                  const active = activeIndex === key;
                  return (
                    <button
                      key={key}
                      onClick={() => handleIndexChange(key)}
                      className={`group inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-sm transition-all ${
                        active
                          ? "border-primary/45 bg-primary/15 font-semibold text-primary shadow-[0_4px_16px_rgba(181,148,88,0.15)]"
                          : "border-white/[0.07] bg-white/[0.02] text-muted-foreground hover:border-white/15 hover:text-foreground"
                      }`}
                    >
                      {label}
                      <span className={`text-[10px] tabular-nums ${active ? "text-primary" : "text-muted-foreground"}`}>
                        {count}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Screening funnel: one source of truth for every count (P1-3) ── */}
      {meta.totalScreened > 0 && (
        <div
          aria-label={t("screen.funnel.label")}
          className="flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-white/[0.07] bg-white/[0.02] px-4 py-3 text-sm"
        >
          <FunnelStage label={t("screen.funnel.universe")} value={funnel.universe} locale={locale} />
          <span aria-hidden="true" className="text-muted-foreground">→</span>
          <FunnelStage label={t("screen.funnel.screened")} value={funnel.screened} locale={locale} />
          <span aria-hidden="true" className="text-muted-foreground">→</span>
          <FunnelStage label={t("screen.funnel.passed")} value={funnel.passedAllGates} locale={locale} emphasise />
        </div>
      )}

      {/* ── Candidates summary: actionable names first ── */}
      {allResults.length > 0 && (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-primary/20 bg-primary/[0.05] px-4 py-3">
          {/* Announce count changes when filters or the market change */}
          <div role="status" aria-live="polite">
            <p className="text-sm font-medium text-foreground">
              {candidatesOnly
                ? t(funnel.candidateTotal === 1 ? "screen.candidatesFoundOne" : "screen.candidatesFoundOther", { n: funnel.candidateTotal })
                : t(results.length === 1 ? "screen.companiesShownOne" : "screen.companiesShownOther", { n: results.length })}
            </p>
            <p className="mt-0.5 text-xs text-muted-foreground">
              {candidatesOnly
                ? t("screen.candidatesHint", {
                    passed: funnel.passedAllGates,
                    watch: funnel.onWatch,
                  })
                : t("screen.allHint", { shown: results.length, total: funnel.screened })}
              {candidatesOnly && filters.checklist && <> {t("screen.checklist.filteredHint", { n: results.length })}</>}
              {/* Define the term of art at first appearance (P2-3). */}
              {funnel.onWatch > 0 && (
                <>
                  {" "}
                  <a
                    href="/glossary#conclusion-cap"
                    className="text-primary underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 rounded"
                  >
                    {t("glossary.whatIsCap")}
                  </a>
                </>
              )}
            </p>
          </div>
          <button
            type="button"
            onClick={() => applyCandidateMode(!candidatesOnly)}
            className="shrink-0 rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-foreground/85 transition hover:border-primary/35 hover:text-primary"
          >
            {candidatesOnly ? t("screen.showAll") : t("screen.showCandidates")}
          </button>
        </div>
      )}

      {/* ── Verdict summary (clickable) ── */}
      {/* Shown whenever the index has been screened, so the full verdict
          distribution (incl. Hold/Avoid) is visible even in candidates-only view. */}
      {meta.totalScreened > 0 && (
        <div>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
            {VERDICTS.map((v) => {
              const cfg = VERDICT_CONFIG[v];
              const active = filters.verdict === v;
              const action = active
                ? t("screen.clearFilterTitle")
                : t("screen.showOnly", { label: verdictLabel(v) });
              return (
                <button
                  key={v}
                  onClick={() => toggleVerdictFilter(v)}
                  className={`rounded-xl border p-3 text-left transition-all ${
                    active
                      ? `${cfg.chip} shadow-[0_6px_20px_rgba(0,0,0,0.25)]`
                      : "border-white/[0.06] bg-white/[0.02] hover:border-white/[0.14]"
                  }`}
                  // Hover explains what the label means (in particular that
                  // Watch is a capped conclusion, not a middling one) plus the
                  // click action. (P2-2)
                  title={`${verdictDefinition(v, t)} — ${action}`}
                >
                  <div className="flex items-center gap-1.5">
                    <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} />
                    <span className={`text-[11px] font-medium uppercase tracking-wider ${active ? cfg.text : "text-muted-foreground"}`}>
                      {verdictLabel(v)}
                    </span>
                  </div>
                  <div className={`mt-1.5 font-display text-2xl tabular-nums ${active ? cfg.text : "text-foreground"}`}>
                    {verdictCounts[v]}
                  </div>
                </button>
              );
            })}
          </div>
          {/* Explicit ranking so a first-time user knows Watch outranks Hold. */}
          <p className="mt-2 text-xs text-muted-foreground">{t("verdictDef.orderNote")}</p>
        </div>
      )}

      {/* ── Buffett checklist tally: is it a business worth owning? Kept apart from the price verdict ── */}
      {meta.totalScreened > 0 && (
        <ChecklistDistribution
          counts={meta.checklistCounts}
          active={filters.checklist}
          onToggle={(f) => handleChecklistChange(filters.checklist === f ? undefined : f)}
        />
      )}

      {/* ── Filters ── */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Select
          value={filters.sector ?? "all"}
          onValueChange={(v) => handleFilterChange("sector", v === "all" ? undefined : v)}
        >
          <SelectTrigger className="w-52">
            <SelectValue placeholder={t("screen.sector")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("screen.allSectors")}</SelectItem>
            {SECTORS.map((s) => (
              <SelectItem key={s} value={s}>{s}</SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.marketCapTier ?? "all"}
          onValueChange={(v) => handleFilterChange("marketCapTier", v === "all" ? undefined : v)}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder={t("screen.marketCap")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("screen.allSizes")}</SelectItem>
            <SelectItem value="micro">{t("screen.sizes.micro")}</SelectItem>
            <SelectItem value="small">{t("screen.sizes.small")}</SelectItem>
            <SelectItem value="mid">{t("screen.sizes.mid")}</SelectItem>
            <SelectItem value="large">{t("screen.sizes.large")}</SelectItem>
            <SelectItem value="mega">{t("screen.sizes.mega")}</SelectItem>
          </SelectContent>
        </Select>

        <Select
          value={filters.checklist ?? "all"}
          onValueChange={(v) => handleChecklistChange(isChecklistFilter(v) ? v : undefined)}
        >
          <SelectTrigger className="w-60" title={t("screen.checklist.columnTitle")}>
            <SelectValue placeholder={t("screen.checklist.name")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">{t("screen.checklist.filters.all")}</SelectItem>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>{t("screen.checklist.filters.outcomeGroup")}</SelectLabel>
              {OUTCOME_FILTERS.map((f) => (
                <SelectItem key={f} value={f}>{t(`screen.checklist.filters.${f}`)}</SelectItem>
              ))}
            </SelectGroup>
            <SelectSeparator />
            <SelectGroup>
              <SelectLabel>{t("screen.checklist.filters.profileGroup")}</SelectLabel>
              {PROFILE_FILTERS.map((f) => (
                <SelectItem key={f} value={f}>{t(`screen.checklist.filters.${f}`)}</SelectItem>
              ))}
            </SelectGroup>
          </SelectContent>
        </Select>

        <Select
          value={filters.sortBy ?? "compositeScore"}
          onValueChange={(v) => handleFilterChange("sortBy", v)}
        >
          <SelectTrigger className="w-44">
            <SelectValue placeholder={t("screen.sortBy")} />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="compositeScore">{t("screen.sortComposite")}</SelectItem>
            <SelectItem value="marginOfSafety">{t("screen.sortMos")}</SelectItem>
            <SelectItem value="ticker">{t("screen.sortTicker")}</SelectItem>
          </SelectContent>
        </Select>

        {(filters.verdict || filters.sector || filters.marketCapTier || filters.checklist) && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1 text-muted-foreground hover:text-foreground"
            onClick={() => {
              // Candidate mode is a view, not a filter: clearing keeps it.
              const cleared: ScreenResultFilters = candidatesOnly ? { verdicts: ACTIONABLE } : {};
              setFilters(cleared);
              void fetchResults(cleared, activeIndex, true);
            }}
          >
            <X className="h-3 w-3" /> {t("screen.clearFilters")}
          </Button>
        )}

        {results.length > 0 && (
          <Button
            variant="ghost"
            size="sm"
            className="gap-1.5 text-muted-foreground hover:text-foreground"
            onClick={handleExport}
            title={t("screen.exportCsvHint")}
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" /> {t("screen.exportCsv")}
          </Button>
        )}

        <div className="ml-auto flex items-center gap-3 text-xs text-muted-foreground">
          {isFiltering && <span className="animate-pulse">{t("screen.filtering")}</span>}
          {lastRunLabel && (
            <span className="flex items-center gap-1.5">
              <Clock className="h-3 w-3" /> {t("screen.lastRun", { date: lastRunLabel })}
            </span>
          )}
        </div>
      </div>

      {/* ── Audit warnings ── */}
      {results.length > 0 && (() => {
        const times = results.map((r) => new Date(r.screenerAt).getTime());
        const spanDays = (Math.max(...times) - Math.min(...times)) / 86_400_000;
        const ageDays = (Date.now() - Math.max(...times)) / 86_400_000;

        const buyRated = results.filter((r) => r.verdictLabel === "STRONG_BUY" || r.verdictLabel === "BUY");
        const bySector = new Map<string, number>();
        for (const r of buyRated) {
          if (r.sector) bySector.set(r.sector, (bySector.get(r.sector) ?? 0) + 1);
        }
        const top = [...bySector.entries()].sort((a, b) => b[1] - a[1])[0];
        const concentrated = top && buyRated.length >= 4 && top[1] / buyRated.length > 0.25;

        // Screener runs go stale fast: flag a last run older than 7 days (ETF
        // reference data uses a longer 30-day cadence elsewhere). (P1-5)
        if (spanDays <= 7 && ageDays <= 7 && !concentrated) return null;
        return (
          <div className="space-y-2">
            {spanDays > 7 && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3 text-xs leading-5 text-amber-200/90">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>{t("screen.warnings.stale", { days: Math.round(spanDays) })}</span>
              </div>
            )}
            {ageDays > 7 && (
              <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3 text-xs leading-5 text-amber-200/90">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
                <span>{t("screen.warnings.age", { days: Math.round(ageDays) })}</span>
              </div>
            )}
            {concentrated && (
              <div className="rounded-xl border border-orange-500/25 bg-orange-500/[0.07] px-4 py-3">
                <div className="flex items-start gap-2.5 text-xs leading-5 text-orange-200/90">
                  <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-orange-400" aria-hidden="true" />
                  <span>
                    <strong className="font-semibold">{t("screen.warnings.concentrationLabel")}</strong>{" "}
                    {t("screen.warnings.concentration", { n: top[1], total: buyRated.length, sector: top[0] })}
                  </span>
                </div>
                <div className="mt-2.5 flex flex-wrap gap-2 pl-6">
                  <button
                    type="button"
                    onClick={() => handleFilterChange("sector", top[0])}
                    className="rounded-lg border border-orange-500/30 bg-orange-500/10 px-2.5 py-1 text-[11px] font-medium text-orange-100 transition hover:bg-orange-500/20"
                  >
                    {t("screen.warnings.viewExposure", { sector: top[0] })}
                  </button>
                  {filters.sector && (
                    <button
                      type="button"
                      onClick={() => handleFilterChange("sector", undefined)}
                      className="rounded-lg border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-foreground/80 transition hover:border-white/25"
                    >
                      {t("screen.warnings.clearSector")}
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })()}

      {/* ── Results ── */}
      {results.length === 0 ? (
        <div className="rounded-2xl border border-white/[0.07] bg-white/[0.02] py-24 text-center shadow-panel">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10">
            <Clock className="h-5 w-5 text-primary" />
          </div>
          <p className="mt-4 font-display text-xl text-foreground">
            {meta.totalScreened === 0
              ? t("screen.empty.noData", { market: activeMarket?.label ?? "" })
              : t("screen.empty.noMatch")}
          </p>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-muted-foreground">
            {meta.totalScreened === 0 ? t("screen.empty.noDataHint") : t("screen.empty.noMatchHint")}
          </p>
        </div>
      ) : (() => {
        const sectorPeMap = buildSectorPeMap(results);
        return (
          <div className="overflow-hidden rounded-2xl border border-white/[0.07] bg-[rgba(10,16,28,0.55)] shadow-panel">
            {/* Cards on mobile — a 10-column table is unusable at 375px */}
            <ul className="divide-y divide-white/[0.05] lg:hidden">
              {results.map((row) => {
                const gap = describeValuationGap(row.marginOfSafety);
                const cfg = VERDICT_CONFIG[row.verdictLabel] ?? VERDICT_CONFIG.UNKNOWN;
                return (
                  <li key={`m-${row.ticker}-${row.screenerIndex}`} className="p-4">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-baseline gap-1.5">
                          <span className="font-mono text-sm font-semibold text-primary">{row.ticker}</span>
                          <span className="text-[10px] uppercase tracking-wider text-muted-foreground">
                            {inferExchangeFromTicker(row.ticker).shortCode}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-sm text-foreground/85">{row.companyName}</p>
                        <p className="mt-0.5 text-xs text-muted-foreground">{translateSector(row.sector, t)}</p>
                      </div>
                      <span className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium ${cfg.chip} ${cfg.text}`}>
                        <span className={`h-1.5 w-1.5 rounded-full ${cfg.dot}`} aria-hidden="true" />
                        {verdictLabel(row.verdictLabel)}
                      </span>
                    </div>

                    <dl className="mt-3 grid grid-cols-3 gap-2 text-xs">
                      <div>
                        <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("screen.mobile.overall")}</dt>
                        <dd className="mt-0.5 tabular-nums text-foreground">{Math.round(row.compositeScore)}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">
                          {gap.kind === "premium" ? t("screen.mobile.premium") : t("screen.mobile.marginOfSafety")}
                        </dt>
                        <dd className={`mt-0.5 tabular-nums ${gap.tone === "positive" ? "text-emerald-300" : gap.tone === "negative" ? "text-red-300/90" : "text-muted-foreground"}`}>
                          {gap.display}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("screen.mobile.price")}</dt>
                        <dd className="mt-0.5 tabular-nums text-foreground/85">
                          {formatCurrency(row.price, row.currency, locale)}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("screen.mobile.valuation")}</dt>
                        <dd className="mt-0.5 tabular-nums text-muted-foreground">{Math.round(row.valuationScore)}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("screen.mobile.health")}</dt>
                        <dd className="mt-0.5 tabular-nums text-muted-foreground">{Math.round(row.healthScore)}</dd>
                      </div>
                      <div>
                        <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{t("screen.mobile.quality")}</dt>
                        <dd className="mt-0.5 tabular-nums text-muted-foreground">{Math.round(row.qualityScore)}</dd>
                      </div>
                    </dl>

                    <div className="mt-2.5 flex items-start gap-2">
                      <span className="pt-0.5 text-[10px] uppercase tracking-wider text-muted-foreground">{t("screen.checklist.name")}</span>
                      <ChecklistSummary row={row} />
                    </div>

                    {candour[row.ticker] && (
                      <div className="mt-1">
                        <VerdictModal row={row} focus="candour">
                          {/* Padded to a comfortable tap target; the marks themselves are small. */}
                          <button type="button" className="cursor-pointer rounded-md py-1.5 pr-2 transition-opacity hover:opacity-80">
                            <CandourStrip summary={candour[row.ticker]} />
                          </button>
                        </VerdictModal>
                      </div>
                    )}

                    {row.verdictCaps && (
                      <p className="mt-2 text-[11px] leading-4 text-amber-300/90">
                        {t("screen.capped", { list: row.verdictCaps.split(",").map((c) => capLabel(c, t)).join(" · ") })}
                      </p>
                    )}

                    <div className="mt-3 flex items-center gap-2">
                      <Link
                        href={`/value?exchange=${inferExchangeFromTicker(row.ticker).code}&ticker=${encodeURIComponent(row.ticker)}`}
                        className="rounded-lg border border-primary/30 bg-primary/10 px-3 py-1.5 text-xs font-medium text-primary"
                      >
                        {t("screen.viewAnalysis")}
                      </Link>
                      <VerdictModal row={row}>
                        <button className="rounded-lg border border-white/12 bg-white/[0.04] px-3 py-1.5 text-xs text-foreground/80">
                          {t("screen.whyVerdict")}
                        </button>
                      </VerdictModal>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="hidden max-h-[68vh] overflow-auto lg:block">
              <table className="w-full text-sm">
                <thead className="sticky top-0 z-10">
                  <tr className="border-b border-white/[0.08] bg-[#0b1220] text-left text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                    <SortableTh label={t("screen.cols.company")} field="ticker" sortBy={filters.sortBy ?? "compositeScore"} sortDir={filters.sortDir ?? "desc"} onSort={handleSort} />
                    <th scope="col" className="px-4 py-3 font-medium">{t("screen.cols.sector")}</th>
                    <th scope="col" className="px-4 py-3 font-medium">{t("screen.cols.verdict")}</th>
                    <th scope="col" className="px-3 py-3 font-medium" title={t("screen.checklist.columnTitle")}>{t("screen.checklist.name")}</th>
                    <SortableTh label={t("screen.cols.overallScore")} field="compositeScore" sortBy={filters.sortBy ?? "compositeScore"} sortDir={filters.sortDir ?? "desc"} onSort={handleSort} />
                    <SortableTh label={t("screen.cols.marginOfSafety")} field="marginOfSafety" align="right" title={t("screen.cols.marginOfSafetyTitle")} sortBy={filters.sortBy ?? "compositeScore"} sortDir={filters.sortDir ?? "desc"} onSort={handleSort} />
                    <th className="px-3 py-3 text-right font-medium" title={t("screen.cols.valuationTitle")}>{t("screen.cols.valuation")}</th>
                    <th className="px-3 py-3 text-right font-medium" title={t("screen.cols.healthTitle")}>{t("screen.cols.health")}</th>
                    <th className="px-3 py-3 text-right font-medium" title={t("screen.cols.qualityTitle")}>{t("screen.cols.quality")}</th>
                    <th className="px-4 py-3 text-right font-medium" title={t("screen.cols.peTitle")}>{t("screen.cols.pe")}</th>
                    <th className="px-4 py-3 text-right font-medium">{t("screen.cols.price")}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.04]">
                  {results.map((row) => {
                    const sectorMedianPe = row.sector ? (sectorPeMap.get(row.sector) ?? null) : null;
                    return (
                      <tr key={`${row.ticker}-${row.screenerIndex}`} className="group transition-colors hover:bg-primary/[0.04]">
                        <td className="px-4 py-2.5">
                          <Link href={`/value?exchange=${inferExchangeFromTicker(row.ticker).code}&ticker=${encodeURIComponent(row.ticker)}`} className="block">
                            <span className="font-mono text-[13px] font-semibold text-primary group-hover:underline">
                              {row.ticker}
                            </span>
                            <span className="block max-w-[200px] truncate text-xs text-muted-foreground">
                              {row.companyName}
                            </span>
                          </Link>
                        </td>
                        <td className="px-4 py-2.5 text-xs text-muted-foreground">
                          {/* Wraps to two lines at most: rows are two lines tall already, and the width goes to the checklist column. */}
                          <span className="block min-w-[6.75rem]">{translateSector(row.sector, t)}</span>
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5">
                          <span className="inline-flex items-center gap-1.5">
                            <VerdictModal row={row}>
                              <button className="cursor-pointer rounded-full transition-opacity hover:opacity-80">
                                <VerdictBadge verdict={row.verdictLabel} />
                              </button>
                            </VerdictModal>
                            <CapFlags caps={row.verdictCaps} />
                          </span>
                        </td>
                        <td className="whitespace-nowrap px-3 py-2.5">
                          {row.checklistOutcome ? (
                            <VerdictModal row={row} focus="checklist">
                              <button type="button" className="cursor-pointer rounded-md text-left transition-opacity hover:opacity-80">
                                <ChecklistSummary row={row} />
                              </button>
                            </VerdictModal>
                          ) : (
                            <ChecklistSummary row={row} />
                          )}
                          {candour[row.ticker] && (
                            <VerdictModal row={row} focus="candour">
                              <button type="button" className="mt-1 block cursor-pointer rounded-md text-left transition-opacity hover:opacity-80">
                                <CandourStrip summary={candour[row.ticker]} />
                              </button>
                            </VerdictModal>
                          )}
                        </td>
                        <td className="px-4 py-2.5">
                          <ScoreBar value={row.compositeScore} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right">
                          <MosBadge value={row.marginOfSafety} />
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums text-xs text-muted-foreground">
                          {Math.round(row.valuationScore)}
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums text-xs text-muted-foreground">
                          {Math.round(row.healthScore)}
                        </td>
                        <td className="px-3 py-2.5 text-right tabular-nums text-xs text-muted-foreground">
                          {Math.round(row.qualityScore)}
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right">
                          <PeVsSectorBadge pe={row.pe} sectorMedian={sectorMedianPe} />
                        </td>
                        <td className="whitespace-nowrap px-4 py-2.5 text-right tabular-nums text-xs text-foreground/85">
                          {formatCurrency(row.price, row.currency, locale)}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
            <div className="flex items-center justify-between border-t border-white/[0.06] bg-white/[0.02] px-4 py-2.5 text-xs text-muted-foreground">
              <span>
                {t(results.length === 1 ? "screen.resultsOne" : "screen.resultsOther", { n: results.length })}
                {meta.totalErrors > 0 &&
                  t(meta.totalErrors === 1 ? "screen.failedSuffixOne" : "screen.failedSuffixOther", {
                    n: meta.totalErrors,
                  })}
              </span>
              <span className="hidden sm:block">
                {t("screen.tableHint")}
              </span>
            </div>
          </div>
        );
      })()}
    </div>
  );
}

"use client";

import { useEffect, useId, useState } from "react";
import {
  ChevronDown,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  CircleMinus,
  CircleX,
  ClipboardCheck,
  ExternalLink,
  Loader2,
  OctagonX,
  type LucideIcon,
} from "lucide-react";

import {
  checkFigureText,
  checkNoteText,
  checkPeriodText,
  checksByPass,
  checkTone,
  flaggedChecks,
  formatDay,
  isShortRecord,
  summarizeChecklist,
  type ChecklistRowFields,
  type CheckTone,
} from "@/lib/checklist/display";
import { companyFilingsUrl, filingUrl } from "@/lib/checklist/edgar-events";
import type { ChecklistFilter } from "@/lib/checklist/filters";
import { checklistProfile, type ChecklistProfile } from "@/lib/checklist/profile";
import type { CheckResult, ChecklistResult } from "@/lib/checklist/types";
import { useTranslation } from "@/lib/i18n/locale-context";

/**
 * The Buffett-style checklist in the screener: the badge in the results, the
 * index-wide tally that doubles as a filter, and the per-check detail in the
 * company dialog. Every figure shown was computed by the weekly screen; this
 * file only lays it out.
 */

interface OutcomeStyle {
  icon: LucideIcon;
  chip: string;
  text: string;
}

// Square-cornered chips with an icon, so they never read as the round verdict pills beside them.
const OUTCOME_STYLE: Record<string, OutcomeStyle> = {
  PASS: { icon: CircleCheck, chip: "border-emerald-500/30 bg-emerald-500/10", text: "text-emerald-300" },
  MIXED: { icon: CircleAlert, chip: "border-amber-500/25 bg-amber-500/10", text: "text-amber-300" },
  FAIL: { icon: CircleX, chip: "border-red-500/25 bg-red-500/10", text: "text-red-300" },
  INSUFFICIENT: { icon: CircleHelp, chip: "border-zinc-500/30 bg-zinc-500/10", text: "text-zinc-300" },
  NA: { icon: CircleMinus, chip: "border-zinc-500/20 bg-zinc-500/[0.06]", text: "text-zinc-400" },
};

const TONE_STYLE: Record<CheckTone, { icon: LucideIcon; text: string }> = {
  pass: { icon: CircleCheck, text: "text-emerald-300" },
  minor: { icon: CircleAlert, text: "text-amber-300" },
  major: { icon: CircleX, text: "text-orange-300" },
  critical: { icon: OctagonX, text: "text-red-300" },
  insufficient: { icon: CircleHelp, text: "text-zinc-400" },
  na: { icon: CircleMinus, text: "text-zinc-500" },
};

const PROFILE_STYLE: Record<ChecklistProfile, string> = {
  quality_value: "border-emerald-500/25 bg-emerald-500/[0.07] text-emerald-100/90",
  quality_wait: "border-sky-500/25 bg-sky-500/[0.07] text-sky-100/90",
  cheap_flagged: "border-amber-500/25 bg-amber-500/[0.07] text-amber-100/90",
  value_trap: "border-red-500/25 bg-red-500/[0.08] text-red-100/90",
};

export function ChecklistChip({ outcome }: { outcome: string | null }) {
  const { t } = useTranslation();
  if (!outcome) return null;
  const style = OUTCOME_STYLE[outcome] ?? OUTCOME_STYLE.INSUFFICIENT;
  const Icon = style.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${style.chip} ${style.text}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {t(`screen.checklist.outcomes.${outcome}`)}
    </span>
  );
}

/** Outcome, checks passed out of assessed, and the main flag: one result row's checklist at a glance. */
export function ChecklistSummary({ row }: { row: ChecklistRowFields }) {
  const { t } = useTranslation();
  const summary = summarizeChecklist(row, t);
  if (!row.checklistOutcome) {
    return (
      <span className="text-xs text-muted-foreground" title={summary.title}>
        —
      </span>
    );
  }
  return (
    <span className="inline-flex flex-col items-start gap-0.5" title={summary.title}>
      <span className="inline-flex items-center gap-1.5">
        <ChecklistChip outcome={row.checklistOutcome} />
        {summary.fraction && <span className="text-[11px] tabular-nums text-muted-foreground">{summary.fraction}</span>}
      </span>
      {summary.detail && (
        <span className="max-w-[8.5rem] truncate text-[10px] leading-3 text-muted-foreground">{summary.detail}</span>
      )}
    </span>
  );
}

const TALLY: ReadonlyArray<{ outcome: "PASS" | "MIXED" | "FAIL" | "INSUFFICIENT"; filter: ChecklistFilter }> = [
  { outcome: "PASS", filter: "pass" },
  { outcome: "MIXED", filter: "mixed" },
  { outcome: "FAIL", filter: "fail" },
  { outcome: "INSUFFICIENT", filter: "insufficient" },
];

/** How the whole index came out on the checklist; each outcome is also a filter toggle. */
export function ChecklistDistribution({
  counts,
  active,
  onToggle,
}: {
  counts: Record<string, number> | undefined;
  active: ChecklistFilter | undefined;
  onToggle: (filter: ChecklistFilter) => void;
}) {
  const { t, locale } = useTranslation();
  const c = counts ?? {};
  const graded = TALLY.reduce((n, { outcome }) => n + (c[outcome] ?? 0), 0);
  const fmt = (n: number) => n.toLocaleString(locale === "fr" ? "fr-FR" : "en-GB");

  if (graded === 0) {
    return (
      <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
        <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
        {t("screen.checklist.pendingNote")}
      </p>
    );
  }
  return (
    <div className="flex flex-wrap items-center gap-2 text-xs">
      <span className="inline-flex items-center gap-1.5 text-muted-foreground" title={t("screen.checklist.columnTitle")}>
        <ClipboardCheck className="h-3.5 w-3.5 shrink-0 text-primary/70" aria-hidden="true" />
        {t("screen.checklist.distribution")}
      </span>
      {TALLY.map(({ outcome, filter }) => {
        const on = active === filter;
        const style = OUTCOME_STYLE[outcome];
        const Icon = style.icon;
        const label = t(`screen.checklist.outcomes.${outcome}`);
        return (
          <button
            key={outcome}
            type="button"
            aria-pressed={on}
            onClick={() => onToggle(filter)}
            title={`${label}: ${t(`screen.checklist.outcomeDefs.${outcome}`)} — ${
              on ? t("screen.clearFilterTitle") : t("screen.showOnly", { label })
            }`}
            className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-1 transition ${
              on ? `${style.chip} ${style.text}` : "border-white/[0.07] bg-white/[0.02] text-foreground/80 hover:border-white/15"
            }`}
          >
            <Icon className={`h-3 w-3 ${style.text}`} aria-hidden="true" />
            {label}
            <span className="tabular-nums text-muted-foreground">{fmt(c[outcome] ?? 0)}</span>
          </button>
        );
      })}
      {(c.NA ?? 0) > 0 && <span className="text-muted-foreground">{t("screen.checklist.distributionNa", { n: fmt(c.NA) })}</span>}
      {(c.NONE ?? 0) > 0 && (
        <span className="text-muted-foreground">{t("screen.checklist.distributionNone", { n: fmt(c.NONE) })}</span>
      )}
    </div>
  );
}

// ── Company dialog ───────────────────────────────────────────────────────────

type ChecklistDetail = ChecklistResult & { cik: string | null; computedAt: string };

/** One request per company per page visit; a failed load is forgotten so reopening tries again. */
const detailCache = new Map<string, Promise<ChecklistDetail | null>>();

function loadDetail(ticker: string): Promise<ChecklistDetail | null> {
  const cached = detailCache.get(ticker);
  if (cached) return cached;
  const request = fetch(`/api/screen/checklist?ticker=${encodeURIComponent(ticker)}`)
    .then((res) => (res.ok ? (res.json() as Promise<ChecklistDetail>) : null))
    .catch(() => null)
    .then((detail) => {
      if (!detail || !Array.isArray(detail.checks)) {
        detailCache.delete(ticker);
        return null;
      }
      return detail;
    });
  detailCache.set(ticker, request);
  return request;
}

export function Disclosure({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group rounded-xl border border-white/[0.06] bg-white/[0.015]">
      <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3.5 py-2.5 text-xs font-medium text-foreground/85 [&::-webkit-details-marker]:hidden">
        {title}
        <ChevronDown
          className="h-3.5 w-3.5 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <div className="border-t border-white/[0.06] px-3.5 pb-3 pt-1 text-xs leading-5 text-muted-foreground">{children}</div>
    </details>
  );
}

function CheckRow({ check, cik }: { check: CheckResult; cik: string | null }) {
  const { t, locale } = useTranslation();
  const tone = checkTone(check);
  const style = TONE_STYLE[tone];
  const Icon = style.icon;
  const figure = checkFigureText(check, t, locale);
  const period = checkPeriodText(check, t);
  const note = checkNoteText(check, t);
  return (
    <li className={`flex gap-2.5 py-2.5 ${tone === "na" ? "opacity-70" : ""}`}>
      <Icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${style.text}`} aria-hidden="true" />
      <div className="min-w-0 flex-1 space-y-0.5">
        <div className="flex flex-wrap items-baseline justify-between gap-x-3">
          <span className="text-[13px] text-foreground/90">{t(`screen.checklist.checks.${check.id}.label`)}</span>
          <span className={`text-[11px] font-medium ${style.text}`}>{t(`screen.checklist.status.${tone}`)}</span>
        </div>
        {(figure || period) && (
          <p className="text-xs tabular-nums text-foreground/75">{[figure, period].filter(Boolean).join(" · ")}</p>
        )}
        {note && <p className="text-xs text-muted-foreground">{note}</p>}
        {check.evidence && check.evidence.length > 0 && (
          <ul className="space-y-0.5 pt-0.5">
            {check.evidence.map((e) => {
              const text = `${t(`screen.checklist.events.${e.kind}`)} · ${formatDay(e.date, locale)}`;
              return (
                <li key={`${e.accession}-${e.kind}`} className="text-[11px]">
                  {cik ? (
                    <a
                      href={filingUrl(cik, e.accession)}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={t("screen.checklist.modal.openFiling")}
                      className="inline-flex items-center gap-1 text-primary/90 underline-offset-4 hover:underline"
                    >
                      {text}
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ) : (
                    <span className="text-muted-foreground">{text}</span>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        {tone !== "na" && (
          <p className="text-[11px] leading-4 text-muted-foreground/75">{t(`screen.checklist.checks.${check.id}.rule`)}</p>
        )}
      </div>
    </li>
  );
}

function ChecklistBody({ detail }: { detail: ChecklistDetail }) {
  const { t, locale } = useTranslation();
  if (detail.outcome === "NA") {
    return <p className="text-xs leading-5 text-muted-foreground">{t("screen.checklist.notes.fund")}</p>;
  }
  const flags = flaggedChecks(detail.checks);
  const year = (d: string | null) => d?.slice(0, 4) ?? "—";
  return (
    <>
      <div className="space-y-1 text-xs leading-5 text-muted-foreground">
        <p>
          {t("screen.checklist.modal.intro", {
            passed: detail.passed,
            assessed: detail.assessed,
            applicable: detail.applicable,
          })}
        </p>
        {detail.years > 0 && (
          <p>
            {t("screen.checklist.modal.record", {
              years: detail.years,
              from: year(detail.from),
              to: year(detail.to),
              source: detail.source ? t(`screen.checklist.sources.${detail.source}`) : "—",
            })}
          </p>
        )}
        {!detail.eventsChecked && <p>{t("screen.checklist.modal.usOnlyNote")}</p>}
        {isShortRecord(detail.years) && <p>{t("screen.checklist.modal.shortRecordNote", { years: detail.years })}</p>}
      </div>

      <div>
        <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
          {t("screen.checklist.modal.flags")}
        </p>
        {flags.length === 0 ? (
          <p className="mt-1.5 text-xs text-muted-foreground">{t("screen.checklist.modal.noFlags")}</p>
        ) : (
          <ul className="divide-y divide-white/[0.05]">
            {flags.map((c) => (
              <CheckRow key={c.id} check={c} cik={detail.cik} />
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-2">
        <Disclosure title={t("screen.checklist.modal.allChecks", { n: detail.checks.length })}>
          {checksByPass(detail.checks).map(({ pass, checks }) => (
            <div key={pass}>
              <p className="pb-0.5 pt-3 text-[10px] font-medium uppercase tracking-[0.14em] text-primary/80">
                {t(`screen.checklist.passes.${pass}`)}
              </p>
              <ul className="divide-y divide-white/[0.05]">
                {checks.map((c) => (
                  <CheckRow key={c.id} check={c} cik={detail.cik} />
                ))}
              </ul>
            </div>
          ))}
        </Disclosure>

        <Disclosure title={t("screen.checklist.passes.3")}>
          <p className="pt-2">{t("screen.checklist.pass3.intro")}</p>
          <ol className="mt-1.5 list-decimal space-y-1 pl-5 text-foreground/80">
            {(["q1", "q2", "q3", "q4", "q5", "q6"] as const).map((q) => (
              <li key={q}>{t(`screen.checklist.pass3.${q}`)}</li>
            ))}
          </ol>
          {detail.cik && (
            <a
              href={companyFilingsUrl(detail.cik)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 inline-flex items-center gap-1 text-primary/90 underline-offset-4 hover:underline"
            >
              {t("screen.checklist.modal.secFilings")}
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </a>
          )}
        </Disclosure>

        <Disclosure title={t("screen.checklist.modal.howDecided")}>
          <p className="pt-2">{t("screen.checklist.modal.method")}</p>
        </Disclosure>
      </div>

      <p className="text-[10px] text-muted-foreground">
        {t("screen.checklist.modal.computed", { date: formatDay(detail.computedAt, locale) })}
      </p>
    </>
  );
}

/** The checklist section of the company dialog; loads the per-check detail when it first opens. */
export function ChecklistSection({ row }: { row: ChecklistRowFields & { ticker: string; verdictLabel: string } }) {
  const { t } = useTranslation();
  const headingId = useId();
  const assessed = row.checklistOutcome !== null;
  // undefined while loading, null when the detail could not be loaded
  const [detail, setDetail] = useState<ChecklistDetail | null | undefined>(undefined);

  useEffect(() => {
    if (!assessed) return;
    let live = true;
    setDetail(undefined);
    void loadDetail(row.ticker).then((d) => {
      if (live) setDetail(d);
    });
    return () => {
      live = false;
    };
  }, [row.ticker, assessed]);

  const summary = summarizeChecklist(row, t);
  const profile = checklistProfile(row.checklistOutcome, row.verdictLabel);

  return (
    <section aria-labelledby={headingId} className="space-y-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          id={headingId}
          className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground"
        >
          <ClipboardCheck className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
          {t("screen.checklist.modal.heading")}
        </h3>
        {assessed && (
          <span className="inline-flex items-center gap-1.5" title={summary.title}>
            <ChecklistChip outcome={row.checklistOutcome} />
            {summary.fraction && <span className="text-xs tabular-nums text-muted-foreground">{summary.fraction}</span>}
          </span>
        )}
      </div>

      {!assessed ? (
        <p className="text-sm text-muted-foreground">{t("screen.checklist.modal.notAssessed")}</p>
      ) : (
        <>
          {profile && (
            <p className={`rounded-xl border px-3.5 py-2.5 text-xs leading-5 ${PROFILE_STYLE[profile]}`}>
              <strong className="font-semibold">{t(`screen.checklist.profiles.${profile}.label`)}.</strong>{" "}
              {t(`screen.checklist.profiles.${profile}.text`)}
            </p>
          )}
          {detail === undefined && (
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" /> {t("screen.checklist.modal.loading")}
            </div>
          )}
          {detail === null && <p className="text-sm text-muted-foreground">{t("screen.checklist.modal.unavailable")}</p>}
          {detail && <ChecklistBody detail={detail} />}
        </>
      )}
    </section>
  );
}

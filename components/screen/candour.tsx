"use client";

import { createContext, useContext, useEffect, useId, useState, type ReactNode } from "react";
import {
  BookOpenCheck,
  CircleAlert,
  CircleCheck,
  CircleHelp,
  CircleX,
  ExternalLink,
  Loader2,
  type LucideIcon,
} from "lucide-react";

import { Disclosure } from "@/components/screen/checklist";
import { formatDay } from "@/lib/checklist/display";
import { candourLabel, documentLabel, verificationText } from "@/lib/candour/display";
import { CANDOUR_QUESTION_IDS, type CandourQuestionId } from "@/lib/candour/questions";
import type { CandourAnswer, CandourAssessment, CandourEvidence, CandourVerdict, PromiseCheck } from "@/lib/candour/schema";
import type { CandourIndex, CandourSummary } from "@/lib/candour/summary";
import type { Translator } from "@/lib/i18n/translate";
import { useTranslation } from "@/lib/i18n/locale-context";

/**
 * Management candour in the screener: six questions about how frankly a
 * company's managers report to their owners, answered from its SEC filings by
 * the management-candour agent and checked quote by quote by a script. Shown
 * beside the verdict as a reading of the reports, never as a score: the six
 * answers stay separate and nothing here feeds the screener's numbers.
 */

const CandourContext = createContext<CandourIndex>({});

export function CandourProvider({ index, children }: { index: CandourIndex; children: ReactNode }) {
  return <CandourContext.Provider value={index}>{children}</CandourContext.Provider>;
}

/** Every candour summary, by ticker. */
export function useCandourIndex(): CandourIndex {
  return useContext(CandourContext);
}

/** The company's candour summary, or undefined when it has not been read. */
export function useCandour(ticker: string): CandourSummary | undefined {
  return useContext(CandourContext)[ticker];
}

interface VerdictStyle {
  icon: LucideIcon;
  chip: string;
  text: string;
  mark: string;
}

// Same palette as the checklist chips. "Not enough evidence" is grey and its mark hollow: missing evidence is not a negative answer.
const VERDICT_STYLE: Record<CandourVerdict, VerdictStyle> = {
  YES: { icon: CircleCheck, chip: "border-emerald-500/30 bg-emerald-500/10", text: "text-emerald-300", mark: "border-emerald-400 bg-emerald-400" },
  PARTLY: { icon: CircleAlert, chip: "border-amber-500/25 bg-amber-500/10", text: "text-amber-300", mark: "border-amber-400 bg-amber-400" },
  NO: { icon: CircleX, chip: "border-red-500/25 bg-red-500/10", text: "text-red-300", mark: "border-red-400 bg-red-400" },
  NOT_ENOUGH_EVIDENCE: {
    icon: CircleHelp,
    chip: "border-zinc-500/30 bg-zinc-500/10",
    text: "text-zinc-300",
    mark: "border-zinc-400/80 bg-transparent",
  },
};

const OUTCOME_STYLE: Record<PromiseCheck["outcome"], string> = {
  KEPT: "border-emerald-500/30 bg-emerald-500/10 text-emerald-300",
  PARTLY_KEPT: "border-amber-500/25 bg-amber-500/10 text-amber-300",
  MISSED: "border-red-500/25 bg-red-500/10 text-red-300",
  CANNOT_CHECK: "border-zinc-500/30 bg-zinc-500/10 text-zinc-300",
};

type Covered = Extract<CandourAssessment, { coverage: "SEC_FILINGS" }>;
type DocumentRef = Covered["documents"][number];

/** The question in full, as the checklist's pass 3 already words it. */
function questionText(id: CandourQuestionId, t: Translator): string {
  return t(`screen.checklist.pass3.q${CANDOUR_QUESTION_IDS.indexOf(id) + 1}`);
}

/** Six marks, one per question in fixed order. Never added up. */
function CandourMarks({ summary }: { summary: Extract<CandourSummary, { coverage: "SEC_FILINGS" }> }) {
  return (
    <span className="inline-flex items-center gap-[3px]" aria-hidden="true">
      {CANDOUR_QUESTION_IDS.map((id) => (
        <span key={id} className={`h-2 w-2 rounded-[2px] border ${VERDICT_STYLE[summary.verdicts[id]].mark}`} />
      ))}
    </span>
  );
}

/** A screener row's candour at a glance: the label and the six marks, or "not covered". */
export function CandourStrip({ summary }: { summary: CandourSummary }) {
  const { t } = useTranslation();
  const label = candourLabel(summary, t);
  return (
    <span className="inline-flex items-center gap-1.5" title={label}>
      <span className="text-[10px] uppercase tracking-wider text-muted-foreground" aria-hidden="true">
        {t("screen.candour.name")}
      </span>
      {summary.coverage === "SEC_FILINGS" ? (
        <CandourMarks summary={summary} />
      ) : (
        <span className="text-[10px] text-muted-foreground" aria-hidden="true">
          {t("screen.candour.notCoveredShort")}
        </span>
      )}
      <span className="sr-only">{label}</span>
    </span>
  );
}

function VerdictChip({ verdict }: { verdict: CandourVerdict }) {
  const { t } = useTranslation();
  const style = VERDICT_STYLE[verdict];
  const Icon = style.icon;
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${style.chip} ${style.text}`}
    >
      <Icon className="h-3 w-3" aria-hidden="true" />
      {t(`screen.candour.verdicts.${verdict}`)}
    </span>
  );
}

// ── Company dialog ───────────────────────────────────────────────────────────

/** One request per company per page visit; a failed load is forgotten so reopening tries again. */
const detailCache = new Map<string, Promise<CandourAssessment | null>>();

function loadAssessment(ticker: string): Promise<CandourAssessment | null> {
  const cached = detailCache.get(ticker);
  if (cached) return cached;
  const request = fetch(`/api/screen/candour?ticker=${encodeURIComponent(ticker)}`)
    .then((res) => (res.ok ? (res.json() as Promise<CandourAssessment>) : null))
    .catch(() => null)
    .then((a) => {
      if (!a || a.ticker !== ticker) {
        detailCache.delete(ticker);
        return null;
      }
      return a;
    });
  detailCache.set(ticker, request);
  return request;
}

type QuoteFields = Pick<CandourEvidence, "doc" | "quote" | "page" | "match" | "checked">;

function Quote({ evidence, docs, lead }: { evidence: QuoteFields; docs: Map<string, DocumentRef>; lead?: string }) {
  const { t, locale } = useTranslation();
  const doc = docs.get(evidence.doc);
  const notes = [
    evidence.page ? t("screen.candour.modal.page", { n: evidence.page }) : null,
    evidence.match === "ocr" ? t("screen.candour.modal.ocr") : null,
    evidence.match === "approximate" ? t("screen.candour.modal.approximate") : null,
    evidence.checked === false ? t("screen.candour.modal.unchecked") : null,
  ].filter((n): n is string => Boolean(n));
  return (
    <li className="space-y-1">
      <blockquote className="border-l-2 border-primary/30 pl-3 text-xs leading-5 text-foreground/80">“{evidence.quote}”</blockquote>
      <p className="pl-3 text-[11px] leading-4 text-muted-foreground">
        {lead && <span className="text-foreground/70">{lead} · </span>}
        {doc ? (
          <a
            href={doc.url}
            target="_blank"
            rel="noopener noreferrer"
            title={t("screen.candour.modal.openDocument")}
            className="inline-flex items-center gap-1 text-primary/90 underline-offset-4 hover:underline"
          >
            {documentLabel(doc, (ymd) => formatDay(ymd, locale))}
            <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
          </a>
        ) : (
          evidence.doc
        )}
        {notes.length > 0 && <span> · {notes.join(" · ")}</span>}
      </p>
    </li>
  );
}

function PromiseItem({ check, docs }: { check: PromiseCheck; docs: Map<string, DocumentRef> }) {
  const { t } = useTranslation();
  return (
    <li className="space-y-1.5 py-2.5">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-xs font-medium text-foreground/85">{check.target}</span>
        <span className={`whitespace-nowrap rounded-md border px-1.5 py-0.5 text-[11px] font-medium ${OUTCOME_STYLE[check.outcome]}`}>
          {t(`screen.candour.outcomes.${check.outcome}`)}
        </span>
      </div>
      <ul>
        <Quote evidence={check} docs={docs} lead={t("screen.candour.modal.madeIn", { year: check.madeIn })} />
      </ul>
      <p className="text-xs leading-5 text-muted-foreground">
        <span className="font-medium text-foreground/75">{t("screen.candour.modal.whatHappened")}</span> {check.actual}
      </p>
      {check.actualEvidence && check.actualEvidence.length > 0 && (
        <ul className="space-y-2">
          {check.actualEvidence.map((e, i) => (
            <Quote key={i} evidence={e} docs={docs} />
          ))}
        </ul>
      )}
    </li>
  );
}

function BusinessBlock({ business }: { business: Covered["business"] }) {
  const { t } = useTranslation();
  return (
    <div className="space-y-2 rounded-xl border border-white/[0.06] bg-white/[0.015] px-3.5 py-3">
      <p className="text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
        {t("screen.candour.modal.howItMakesMoney")}
      </p>
      <ol className="list-decimal space-y-1 pl-5 text-xs leading-5 text-foreground/85">
        {business.howItMakesMoney.map((s, i) => (
          <li key={i}>{s}</li>
        ))}
      </ol>
      {business.toUnderstand.length > 0 && (
        <>
          <p className="pt-1 text-[10px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            {t("screen.candour.modal.toUnderstand")}
          </p>
          <ul className="list-disc space-y-1 pl-5 text-xs leading-5 text-muted-foreground">
            {business.toUnderstand.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </>
      )}
      <p className="text-[11px] leading-4 text-muted-foreground">{t("screen.candour.modal.circle")}</p>
    </div>
  );
}

function AnswerItem({
  id,
  answer,
  docs,
  children,
}: {
  id: CandourQuestionId;
  answer: CandourAnswer;
  docs: Map<string, DocumentRef>;
  children?: ReactNode;
}) {
  const { t } = useTranslation();
  return (
    <li className="space-y-1.5 py-3">
      <div className="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
        <span className="text-[13px] font-medium text-foreground/90">{t(`screen.candour.questions.${id}`)}</span>
        <VerdictChip verdict={answer.verdict} />
      </div>
      <p className="text-[11px] leading-4 text-muted-foreground/80">{questionText(id, t)}</p>
      <p className="text-xs leading-5 text-foreground/80">{answer.summary}</p>
      {answer.missing && (
        <p className="text-xs leading-5 text-muted-foreground">
          <span className="font-medium text-foreground/75">{t("screen.candour.modal.missing")}</span> {answer.missing}
        </p>
      )}
      {children}
      {answer.evidence.length > 0 && (
        <Disclosure title={t("screen.candour.modal.evidence", { n: answer.evidence.length })}>
          <ul className="space-y-2.5 pt-2">
            {answer.evidence.map((e, i) => (
              <Quote key={i} evidence={e} docs={docs} />
            ))}
          </ul>
        </Disclosure>
      )}
    </li>
  );
}

function CandourBody({ assessment }: { assessment: Covered }) {
  const { t, locale } = useTranslation();
  const docs = new Map(assessment.documents.map((d) => [d.id, d]));
  const anyMissing = CANDOUR_QUESTION_IDS.some((id) => assessment.answers[id].verdict === "NOT_ENOUGH_EVIDENCE");
  return (
    <>
      <p className="text-sm leading-6 text-foreground/90">{assessment.headline}</p>
      {locale !== "en" && <p className="text-[11px] text-muted-foreground">{t("screen.candour.modal.englishNote")}</p>}

      <ol className="divide-y divide-white/[0.05]">
        {CANDOUR_QUESTION_IDS.map((id) => (
          <AnswerItem key={id} id={id} answer={assessment.answers[id]} docs={docs}>
            {id === "promises" && assessment.promiseChecks.length > 0 && (
              <Disclosure title={t("screen.candour.modal.promises", { n: assessment.promiseChecks.length })}>
                <ul className="divide-y divide-white/[0.05]">
                  {assessment.promiseChecks.map((p, i) => (
                    <PromiseItem key={i} check={p} docs={docs} />
                  ))}
                </ul>
              </Disclosure>
            )}
            {id === "business" && <BusinessBlock business={assessment.business} />}
          </AnswerItem>
        ))}
      </ol>

      {anyMissing && <p className="text-[11px] leading-4 text-muted-foreground">{t("screen.candour.modal.notEnoughNote")}</p>}

      <Disclosure title={t("screen.candour.modal.howProduced")}>
        <p className="pt-2">{t("screen.candour.modal.method")}</p>
      </Disclosure>

      <p className="text-[10px] leading-4 text-muted-foreground">
        {verificationText(assessment.verification, t)}{" "}
        {t("screen.candour.modal.assessed", { date: formatDay(assessment.assessedAt, locale) })}
      </p>
    </>
  );
}

/** The candour section of the company dialog; loads the full reading when the dialog first shows it. */
export function CandourSection({ ticker, summary }: { ticker: string; summary: CandourSummary }) {
  const { t } = useTranslation();
  const headingId = useId();
  const covered = summary.coverage === "SEC_FILINGS";
  // undefined while loading, null when the reading could not be loaded
  const [detail, setDetail] = useState<CandourAssessment | null | undefined>(undefined);

  useEffect(() => {
    if (!covered) return;
    let live = true;
    setDetail(undefined);
    void loadAssessment(ticker).then((a) => {
      if (live) setDetail(a);
    });
    return () => {
      live = false;
    };
  }, [ticker, covered]);

  return (
    <section aria-labelledby={headingId} className="space-y-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3
          id={headingId}
          className="flex items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.18em] text-muted-foreground"
        >
          <BookOpenCheck className="h-3.5 w-3.5 text-primary/70" aria-hidden="true" />
          {t("screen.candour.modal.heading")}
        </h3>
        {summary.coverage === "SEC_FILINGS" && (
          <span title={candourLabel(summary, t)}>
            <CandourMarks summary={summary} />
          </span>
        )}
      </div>

      <p className="rounded-xl border border-sky-500/20 bg-sky-500/[0.06] px-3.5 py-2.5 text-xs leading-5 text-sky-100/85">
        {t("screen.candour.modal.label")}
      </p>

      {!covered && <p className="text-sm text-muted-foreground">{t("screen.candour.modal.notCovered")}</p>}
      {covered && detail === undefined && (
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Loader2 className="h-4 w-4 animate-spin text-primary" aria-hidden="true" /> {t("screen.candour.modal.loading")}
        </div>
      )}
      {covered && detail === null && <p className="text-sm text-muted-foreground">{t("screen.candour.modal.unavailable")}</p>}
      {detail && detail.coverage === "SEC_FILINGS" && <CandourBody assessment={detail} />}
    </section>
  );
}

import { CANDOUR_QUESTION_IDS, type CandourQuestionId } from "@/lib/candour/questions";
import type { CandourAssessment, CandourVerdict } from "@/lib/candour/schema";

/**
 * What the screener's list shows of a company's management-candour reading:
 * the six verdicts side by side, never combined into one. Free of zod and of
 * the file system, so client components can use it.
 */
export type CandourSummary =
  | {
      coverage: "SEC_FILINGS";
      ticker: string;
      company: string;
      assessedAt: string;
      verdicts: Record<CandourQuestionId, CandourVerdict>;
    }
  | { coverage: "NOT_COVERED"; ticker: string; company: string; assessedAt: string };

/** Ticker, as the screener writes it, to that company's summary. */
export type CandourIndex = Record<string, CandourSummary>;

export function summarizeCandour(a: CandourAssessment): CandourSummary {
  const base = { ticker: a.ticker, company: a.company, assessedAt: a.assessedAt };
  if (a.coverage === "NOT_COVERED") return { coverage: "NOT_COVERED", ...base };
  const verdicts = Object.fromEntries(CANDOUR_QUESTION_IDS.map((id) => [id, a.answers[id].verdict])) as Record<
    CandourQuestionId,
    CandourVerdict
  >;
  return { coverage: "SEC_FILINGS", ...base, verdicts };
}

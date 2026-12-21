import { z } from "zod";

/**
 * Management candour: six questions a Buffett-style reader asks of a company's
 * own reports. The answers are written by the management-candour agent
 * (.claude/agents/management-candour.md) from SEC filings and checked by
 * scripts/candour/verify.mjs: every quote must appear in the filing it cites.
 * They are a reading of the reports, not a calculation, and never feed the
 * screener's score or verdict.
 */
export const CANDOUR_QUESTIONS = [
  { id: "letter", question: "Does the shareholder letter read as if written to a partner, in plain language?" },
  { id: "mistakes", question: "Are mistakes named, with figures, as fully as successes?" },
  { id: "promises", question: "Did the promises made three to five years ago come true?" },
  { id: "consistency", question: "Are the same performance measures and segments reported year after year?" },
  {
    id: "pay",
    question:
      "Is pay tied to per-share value and returns on capital rather than size or adjusted profit, and are related-party deals and perks disclosed?",
  },
  {
    id: "business",
    question: "Can you explain in three sentences how the business makes money, and is it within your circle of competence?",
  },
] as const;

export type CandourQuestionId = (typeof CANDOUR_QUESTIONS)[number]["id"];

/** NOT_ENOUGH_EVIDENCE means the filings could not settle it: missing evidence, never a negative. */
export const CandourVerdict = z.enum(["YES", "PARTLY", "NO", "NOT_ENOUGH_EVIDENCE"]);
export type CandourVerdict = z.infer<typeof CandourVerdict>;

const IsoDate = z.string().regex(/^\d{4}-\d{2}-\d{2}$/);
const DocId = z.string().regex(/^[a-z0-9][a-z0-9-]*$/);
const Count = z.number().int().nonnegative();

/**
 * How verify.mjs matched a quote, when not word for word: "approximate" allows a
 * few glyph errors in a PDF's text; "ocr" means the page was read by OCR from its
 * image because its text layer was garbled.
 */
const QuoteMatch = z.enum(["approximate", "ocr"]);

/** A verbatim quote; verify.mjs adds the page and flags quotes it could not machine-check. */
export const CandourEvidence = z
  .object({
    doc: DocId,
    quote: z.string().min(12),
    page: z.number().int().positive().optional(),
    match: QuoteMatch.optional(),
    checked: z.literal(false).optional(),
  })
  .strict();
export type CandourEvidence = z.infer<typeof CandourEvidence>;

export const CandourAnswer = z
  .object({
    verdict: CandourVerdict,
    summary: z.string().min(1).max(1500),
    evidence: z.array(CandourEvidence).max(8),
    missing: z.string().min(1).optional(),
  })
  .strict()
  .refine((a) => a.verdict === "NOT_ENOUGH_EVIDENCE" || a.evidence.length > 0, {
    message: "a verdict other than NOT_ENOUGH_EVIDENCE needs evidence",
  })
  .refine((a) => a.verdict !== "NOT_ENOUGH_EVIDENCE" || Boolean(a.missing), {
    message: "NOT_ENOUGH_EVIDENCE must say what is missing",
  });
export type CandourAnswer = z.infer<typeof CandourAnswer>;

const FactRef = z.object({ concept: z.string().min(3), periodEnd: IsoDate, value: z.number() }).strict();

/** One concrete promise from three to five years ago, set against what happened. */
export const PromiseCheck = z
  .object({
    madeIn: z.string().min(4),
    doc: DocId,
    quote: z.string().min(12),
    page: z.number().int().positive().optional(),
    match: QuoteMatch.optional(),
    checked: z.literal(false).optional(),
    target: z.string().min(1),
    outcome: z.enum(["KEPT", "PARTLY_KEPT", "MISSED", "CANNOT_CHECK"]),
    actual: z.string().min(1),
    actualFacts: z.array(FactRef).optional(),
    actualEvidence: z.array(CandourEvidence).optional(),
  })
  .strict();
export type PromiseCheck = z.infer<typeof PromiseCheck>;

/** Written by verify.mjs from the evidence pack, never by the agent. */
const DocumentRef = z
  .object({
    id: DocId,
    title: z.string().min(1),
    form: z.string().nullable(),
    filed: z.string().nullable(),
    url: z.string().url().startsWith("https://www.sec.gov/"),
  })
  .strict();

const Verification = z
  .object({
    checkedAt: IsoDate,
    packBuiltAt: z.string().nullable(),
    quotes: Count,
    exact: Count,
    approximate: Count,
    ocr: Count,
    unchecked: Count,
    facts: Count,
  })
  .strict();

const Covered = z
  .object({
    schemaVersion: z.literal(1),
    ticker: z.string().min(1),
    company: z.string().min(1),
    coverage: z.literal("SEC_FILINGS"),
    assessedAt: IsoDate,
    latestAnnualReport: DocId.optional(),
    headline: z.string().min(1).max(400),
    answers: z
      .object({
        letter: CandourAnswer,
        mistakes: CandourAnswer,
        promises: CandourAnswer,
        consistency: CandourAnswer,
        pay: CandourAnswer,
        business: CandourAnswer,
      })
      .strict(),
    promiseChecks: z.array(PromiseCheck).max(6),
    business: z
      .object({
        howItMakesMoney: z.array(z.string().min(1)).length(3),
        toUnderstand: z.array(z.string().min(1)).max(5),
      })
      .strict(),
    documents: z.array(DocumentRef).min(1),
    verification: Verification,
  })
  .strict();

const NotCovered = z
  .object({
    schemaVersion: z.literal(1),
    ticker: z.string().min(1),
    company: z.string().min(1),
    coverage: z.literal("NOT_COVERED"),
    notCoveredReason: z.string().min(1),
    assessedAt: IsoDate,
    documents: z.array(DocumentRef).max(0),
    verification: Verification,
  })
  .strict();

export const CandourAssessment = z.discriminatedUnion("coverage", [Covered, NotCovered]);
export type CandourAssessment = z.infer<typeof CandourAssessment>;

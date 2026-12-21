/**
 * The six management-candour questions, in the order they are always shown.
 * Kept free of zod so client components can import it without the schema.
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

export const CANDOUR_QUESTION_IDS: readonly CandourQuestionId[] = CANDOUR_QUESTIONS.map((q) => q.id);

/**
 * The screener's checklist filter values. Kept free of database code so the
 * browser can import them as well as the results API.
 */

import type { ChecklistProfile } from "@/lib/checklist/profile";

/** Filter on the checklist outcome alone. */
export type ChecklistOutcomeFilter = "pass" | "pass_mixed" | "mixed" | "fail" | "insufficient";

/** A checklist outcome, or an outcome read against the price verdict (a profile). */
export type ChecklistFilter = ChecklistOutcomeFilter | ChecklistProfile;

export const OUTCOME_FILTERS: readonly ChecklistOutcomeFilter[] = ["pass", "pass_mixed", "mixed", "fail", "insufficient"];

export const PROFILE_FILTERS: readonly ChecklistProfile[] = ["quality_value", "quality_wait", "cheap_flagged", "value_trap"];

export const CHECKLIST_FILTERS: readonly ChecklistFilter[] = [...OUTCOME_FILTERS, ...PROFILE_FILTERS];

export const isChecklistFilter = (v: string | null | undefined): v is ChecklistFilter =>
  !!v && (CHECKLIST_FILTERS as readonly string[]).includes(v);

/** A profile also says which price verdicts it covers, so it replaces any verdict filter. */
export const isProfileFilter = (v: string | null | undefined): v is ChecklistProfile =>
  !!v && (PROFILE_FILTERS as readonly string[]).includes(v);

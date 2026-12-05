/**
 * The checklist read together with the screener's price verdict.
 *
 * The verdict answers "is it cheap?"; the checklist answers "is it a business
 * worth owning?". A low price never makes up for a poor business, so the two
 * are reported side by side rather than blended into one score.
 */

import type { ChecklistOutcome } from "@/lib/checklist/types";

export type ChecklistProfile =
  /** Passes the checklist and the verdict says buy. */
  | "quality_value"
  /** Passes the checklist, but the price does not offer a margin of safety yet. */
  | "quality_wait"
  /** The verdict says buy, but the checklist found flaws to look into. */
  | "cheap_flagged"
  /** Looks cheap, yet fails the checklist: the low price may be deserved. */
  | "value_trap";

const BUYS = new Set(["STRONG_BUY", "BUY"]);

export function checklistProfile(outcome: string | null | undefined, verdict: string | null | undefined): ChecklistProfile | null {
  if (!outcome || !verdict || verdict === "UNKNOWN") return null;
  const buy = BUYS.has(verdict);
  switch (outcome as ChecklistOutcome) {
    case "PASS":
      return buy ? "quality_value" : "quality_wait";
    case "MIXED":
      return buy ? "cheap_flagged" : null;
    case "FAIL":
      return buy || verdict === "WATCH" ? "value_trap" : null;
    default:
      return null;
  }
}

/** Database filter for a profile (outcome + verdict), for the screener's results query. */
export function profileWhere(profile: ChecklistProfile): { checklistOutcome: string; verdictLabel: { in: string[] } | { notIn: string[] } } {
  switch (profile) {
    case "quality_value":
      return { checklistOutcome: "PASS", verdictLabel: { in: ["STRONG_BUY", "BUY"] } };
    case "quality_wait":
      return { checklistOutcome: "PASS", verdictLabel: { notIn: ["STRONG_BUY", "BUY", "UNKNOWN"] } };
    case "cheap_flagged":
      return { checklistOutcome: "MIXED", verdictLabel: { in: ["STRONG_BUY", "BUY"] } };
    case "value_trap":
      return { checklistOutcome: "FAIL", verdictLabel: { in: ["STRONG_BUY", "BUY", "WATCH"] } };
  }
}

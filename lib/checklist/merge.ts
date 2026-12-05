/**
 * One annual table per company: SEC figures first (US, up to ten years), with
 * Yahoo filling the gaps for the recent years both sources cover, and Yahoo
 * alone everywhere else.
 */

import { daysBetween } from "@/lib/checklist/yahoo-annual";
import { ANNUAL_FIELDS, MAX_WINDOW_YEARS, type AnnualRow, type ChecklistSource } from "@/lib/checklist/types";

/** Flows that a reported cash-flow statement leaves out because they did not happen. */
const ZERO_IF_ABSENT = ["buybacks", "dividends", "impairments", "restructuring"] as const;

export interface MergedAnnual {
  rows: AnnualRow[];
  source: ChecklistSource | null;
}

export function mergeAnnual(sec: AnnualRow[] | null, yahoo: AnnualRow[]): MergedAnnual {
  if (!sec || sec.length === 0) {
    const rows = finish(yahoo.map((r) => ({ ...r })));
    return { rows, source: rows.length > 0 ? "YAHOO" : null };
  }

  let usedYahoo = false;
  const rows = sec.map((r) => ({ ...r }));
  for (const y of yahoo) {
    const match = rows.find((r) => daysBetween(r.end, y.end) <= 21);
    if (match) {
      for (const f of ANNUAL_FIELDS) {
        if (match[f] === null && y[f] !== null) {
          match[f] = y[f];
          usedYahoo = true;
        }
      }
    } else if (y.end > rows[rows.length - 1].end) {
      // A year Yahoo already has but the cached SEC table does not (yet).
      rows.push({ ...y });
      usedYahoo = true;
    }
  }
  return { rows: finish(rows), source: usedYahoo ? "SEC+YAHOO" : "SEC" };
}

function finish(rows: AnnualRow[]): AnnualRow[] {
  const sorted = rows.sort((a, b) => (a.end < b.end ? -1 : 1)).slice(-MAX_WINDOW_YEARS);
  for (const r of sorted) {
    if (r.operatingCashFlow === null) continue;
    for (const f of ZERO_IF_ABSENT) r[f] ??= 0;
  }
  return sorted;
}

/**
 * SEC EDGAR filing index → the kill screen's warning signs (US filers).
 *
 * Three filings are hard facts that no ratio can show:
 *  - 8-K item 4.02 "non-reliance": earlier statements can no longer be relied
 *    on, i.e. the accounts are being restated;
 *  - 8-K item 4.01: the auditor resigned, was dismissed or was replaced;
 *  - Form NT 10-K / NT 10-Q: the company could not file its report on time.
 * They come from data.sec.gov/submissions, which lists each filing's form and
 * 8-K item numbers, so no document has to be read.
 */

import type { FilingEvent, FilingEvents } from "@/lib/checklist/types";

export interface Submissions {
  filings?: {
    recent?: {
      form?: string[];
      filingDate?: string[];
      items?: string[];
      accessionNumber?: string[];
    };
  };
}

export interface ParsedSubmissions {
  events: FilingEvents;
  /** The newest annual report (10-K, 20-F or 40-F) — its accession changes when new annual figures exist. */
  latestAnnual: { accession: string; date: string; form: string } | null;
}

const ANNUAL = new Set(["10-K", "20-F", "40-F", "10-KT"]);

export function parseSubmissions(s: Submissions): ParsedSubmissions | null {
  const r = s.filings?.recent;
  const forms = r?.form;
  const dates = r?.filingDate;
  const accns = r?.accessionNumber;
  if (!forms || !dates || !accns || forms.length === 0) return null;
  const items = r?.items ?? [];

  const list: FilingEvent[] = [];
  let latestAnnual: ParsedSubmissions["latestAnnual"] = null;
  let coveredFrom = dates[0];
  for (let i = 0; i < forms.length; i++) {
    const form = forms[i];
    const date = dates[i];
    const accession = accns[i];
    if (!form || !date || !accession) continue;
    if (date < coveredFrom) coveredFrom = date;
    if (!latestAnnual && ANNUAL.has(form)) latestAnnual = { accession, date, form };

    if (form === "8-K" || form === "8-K/A") {
      const codes = (items[i] ?? "").split(",").map((c) => c.trim());
      // An 8-K/A for item 4.01 usually just files the old auditor's letter: count the original only.
      if (codes.includes("4.02")) list.push({ kind: "non_reliance", date, form, accession });
      if (codes.includes("4.01") && form === "8-K") list.push({ kind: "auditor_change", date, form, accession });
    } else if (/^NT (10-K|20-F)/.test(form)) {
      list.push({ kind: "late_annual", date, form, accession });
    } else if (/^NT 10-Q/.test(form)) {
      list.push({ kind: "late_quarterly", date, form, accession });
    }
  }
  list.sort((a, b) => (a.date < b.date ? 1 : -1));
  return { events: { list, coveredFrom }, latestAnnual };
}

/** EDGAR's page for a filing, for the reader to open. */
export function filingUrl(cik: string, accession: string): string {
  return `https://www.sec.gov/Archives/edgar/data/${Number(cik)}/${accession.replace(/-/g, "")}/`;
}

/** The company's page on EDGAR, with its annual and quarterly reports grouped together. */
export function companyFilingsUrl(cik: string): string {
  return `https://www.sec.gov/edgar/browse/?CIK=${Number(cik)}`;
}

/**
 * SEC EDGAR company facts → checklist rows (US filers, up to ten fiscal years).
 *
 * companyfacts holds every number a company has tagged in its filings. Three
 * traps are handled here:
 *  - A fact's `fy` belongs to the filing, not to the period, so periods are
 *    identified by their end date and (for flows) a ~one-year duration.
 *  - Companies switch tags over time (SalesRevenueNet → RevenueFromContract…
 *    in 2018), so each year takes the first tag in a priority list that it has.
 *  - Old filings show share counts from before later splits. Each 10-K repeats
 *    two or three earlier years on its own basis, so overlapping years chain the
 *    old counts onto the latest basis without any outside split data.
 * When a period was restated, the most recently filed figure wins.
 */

import { emptyRow, MAX_WINDOW_YEARS, type AnnualRow } from "@/lib/checklist/types";

export interface EdgarFact {
  start?: string;
  end: string;
  val: number;
  accn: string;
  form: string;
  filed: string;
}

export interface CompanyFacts {
  facts?: Record<string, Record<string, { units?: Record<string, EdgarFact[]> }>>;
}

export interface EdgarAnnual {
  rows: AnnualRow[];
  /** Reporting currency of the monetary facts, e.g. USD. */
  currency: string;
}

const DAY_MS = 86_400_000;
const days = (a: string, b: string) => (Date.parse(b) - Date.parse(a)) / DAY_MS;
const ANNUAL_FORM = /^(10-K|20-F|40-F)/;
/** Fiscal years end on slightly different dates in 52/53-week calendars. */
const SAME_PERIOD_DAYS = 10;

type Kind = "duration" | "instant";

/** Annual facts of one concept, in one unit, from annual reports. */
function factsOf(g: NonNullable<CompanyFacts["facts"]>[string], concept: string, unit: string, kind: Kind): EdgarFact[] {
  const list = g[concept]?.units?.[unit];
  if (!list) return [];
  return list.filter((f) => {
    if (!ANNUAL_FORM.test(f.form) || !Number.isFinite(f.val)) return false;
    if (kind === "instant") return !f.start;
    if (!f.start) return false;
    const d = days(f.start, f.end);
    return d > 340 && d < 390;
  });
}

/** Facts for the period ending near `fye`, latest filing first. */
function matching(facts: EdgarFact[], fye: string): EdgarFact[] {
  return facts
    .filter((f) => Math.abs(days(fye, f.end)) <= SAME_PERIOD_DAYS)
    .sort((a, b) => (a.filed < b.filed ? 1 : a.filed > b.filed ? -1 : a.accn < b.accn ? 1 : -1));
}

const REVENUE = [
  "Revenues", "RevenueFromContractWithCustomerExcludingAssessedTax", "SalesRevenueNet",
  "RevenueFromContractWithCustomerIncludingAssessedTax", "SalesRevenueGoodsNet", "SalesRevenueServicesNet",
  "RevenuesNetOfInterestExpense", "RegulatedAndUnregulatedOperatingRevenue",
];
const NET_INCOME = ["NetIncomeLoss", "NetIncomeLossAvailableToCommonStockholdersBasic", "ProfitLoss"];
const PRETAX = [
  "IncomeLossFromContinuingOperationsBeforeIncomeTaxesExtraordinaryItemsNoncontrollingInterest",
  "IncomeLossFromContinuingOperationsBeforeIncomeTaxesMinorityInterestAndIncomeLossFromEquityMethodInvestments",
];
const OCF = ["NetCashProvidedByUsedInOperatingActivities", "NetCashProvidedByUsedInOperatingActivitiesContinuingOperations"];

/** Pick the monetary unit: USD when present, else the unit the income statement uses. */
function reportingUnit(g: NonNullable<CompanyFacts["facts"]>[string]): string {
  for (const c of [...NET_INCOME, ...REVENUE]) {
    const units = Object.keys(g[c]?.units ?? {});
    if (units.includes("USD")) return "USD";
    const ccy = units.find((u) => /^[A-Z]{3}$/.test(u));
    if (ccy) return ccy;
  }
  return "USD";
}

/** Fiscal year ends: the end dates of one-year periods in annual reports. */
function fiscalYearEnds(g: NonNullable<CompanyFacts["facts"]>[string], unit: string): string[] {
  const counts = new Map<string, number>();
  for (const c of [...NET_INCOME, ...REVENUE, ...OCF]) {
    for (const f of factsOf(g, c, unit, "duration")) counts.set(f.end, (counts.get(f.end) ?? 0) + 1);
  }
  // Merge ends a few days apart (the same fiscal year tagged with two dates): keep the commoner date.
  const ends: string[] = [];
  for (const end of [...counts.keys()].sort()) {
    const prev = ends.at(-1);
    if (prev && days(prev, end) <= SAME_PERIOD_DAYS) {
      if ((counts.get(end) ?? 0) > (counts.get(prev) ?? 0)) ends[ends.length - 1] = end;
    } else {
      ends.push(end);
    }
  }
  return ends;
}

/**
 * Restate weighted diluted share counts onto the latest filing's basis.
 * Newest year first: a year's figure comes from the last filing that showed it;
 * that filing also shows newer years, whose already-restated figures give the
 * factor between the two bases (4 after a 4-for-1 split, 1 otherwise).
 */
export function chainShares(facts: EdgarFact[], fyes: string[]): Array<number | null> {
  const adjusted = new Map<string, number>();
  const out: Array<number | null> = new Array(fyes.length).fill(null);
  for (let i = fyes.length - 1; i >= 0; i--) {
    const fye = fyes[i];
    const [latest] = matching(facts, fye);
    if (!latest) continue;
    let factor = 1;
    for (let j = fyes.length - 1; j > i; j--) {
      const newer = adjusted.get(fyes[j]);
      if (newer === undefined) continue;
      const sameFiling = matching(facts, fyes[j]).find((f) => f.accn === latest.accn);
      if (!sameFiling || sameFiling.val <= 0) continue;
      const ratio = newer / sameFiling.val;
      factor = Math.abs(ratio - 1) < 0.03 ? 1 : ratio;
      break;
    }
    const value = latest.val * factor;
    adjusted.set(fye, value);
    out[i] = value;
  }
  return out;
}

export function buildEdgarAnnual(cf: CompanyFacts): EdgarAnnual | null {
  const g = cf.facts?.["us-gaap"];
  if (!g) return null;
  const unit = reportingUnit(g);
  const fyes = fiscalYearEnds(g, unit).slice(-MAX_WINDOW_YEARS);
  if (fyes.length === 0) return null;

  const cache = new Map<string, EdgarFact[]>();
  const facts = (concept: string, kind: Kind, u = unit) => {
    const key = `${concept}|${kind}|${u}`;
    let list = cache.get(key);
    if (!list) {
      list = factsOf(g, concept, u, kind);
      cache.set(key, list);
    }
    return list;
  };
  /** The value of the first concept in `concepts` reported for `fye`. */
  const first = (concepts: string[], kind: Kind, fye: string, u = unit): number | null => {
    for (const c of concepts) {
      const [hit] = matching(facts(c, kind, u), fye);
      if (hit) return hit.val;
    }
    return null;
  };
  const one = (concept: string, kind: Kind, fye: string) => first([concept], kind, fye);
  const absOrNull = (v: number | null) => (v === null ? null : Math.abs(v));
  const add = (...vals: Array<number | null>) => (vals.every((v) => v === null) ? null : vals.reduce<number>((s, v) => s + (v ?? 0), 0));

  const shares = chainShares(facts("WeightedAverageNumberOfDilutedSharesOutstanding", "duration", "shares"), fyes);

  const rows = fyes.map((fye, i): AnnualRow => {
    const row = emptyRow(fye);
    row.revenue = first(REVENUE, "duration", fye);
    row.grossProfit = one("GrossProfit", "duration", fye);
    row.netIncome = first(NET_INCOME, "duration", fye);
    row.pretaxIncome = first(PRETAX, "duration", fye);
    row.incomeTax = one("IncomeTaxExpenseBenefit", "duration", fye);
    const interest = first(["InterestExpense", "InterestExpenseNonoperating", "InterestExpenseDebt", "InterestAndDebtExpense"], "duration", fye);
    const costs = one("CostsAndExpenses", "duration", fye);
    row.operatingIncome =
      one("OperatingIncomeLoss", "duration", fye) ??
      (row.revenue !== null && costs !== null ? row.revenue - costs : null) ??
      (row.pretaxIncome !== null && interest !== null ? row.pretaxIncome + Math.abs(interest) : null);
    row.depreciation = absOrNull(first(
      ["DepreciationDepletionAndAmortization", "DepreciationAmortizationAndAccretionNet", "DepreciationAndAmortization", "Depreciation"],
      "duration", fye,
    ));
    row.sbc = absOrNull(first(["ShareBasedCompensation", "AllocatedShareBasedCompensationExpense"], "duration", fye));
    row.operatingCashFlow = first(OCF, "duration", fye);
    row.capex = absOrNull(first(
      ["PaymentsToAcquirePropertyPlantAndEquipment", "PaymentsToAcquireProductiveAssets", "PaymentsForCapitalImprovements"],
      "duration", fye,
    ));
    row.buybacks = absOrNull(first(["PaymentsForRepurchaseOfCommonStock", "PaymentsForRepurchaseOfEquity"], "duration", fye));
    row.dividends = absOrNull(first(["PaymentsOfDividendsCommonStock", "PaymentsOfDividends", "PaymentsOfOrdinaryDividends"], "duration", fye));

    const impairmentParts = add(
      one("GoodwillImpairmentLoss", "duration", fye),
      first(["ImpairmentOfIntangibleAssetsExcludingGoodwill", "ImpairmentOfIntangibleAssetsIndefinitelivedExcludingGoodwill"], "duration", fye),
      one("ImpairmentOfLongLivedAssetsHeldForUse", "duration", fye),
    );
    const impairmentTotals = [one("AssetImpairmentCharges", "duration", fye), one("GoodwillAndIntangibleAssetImpairment", "duration", fye), impairmentParts]
      .filter((v): v is number => v !== null)
      .map(Math.abs);
    row.impairments = impairmentTotals.length > 0 ? Math.max(...impairmentTotals) : null;
    row.restructuring = absOrNull(one("RestructuringCharges", "duration", fye));
    row.dilutedShares = shares[i];

    row.equity = first(["StockholdersEquity", "StockholdersEquityIncludingPortionAttributableToNoncontrollingInterest"], "instant", fye);
    const shortTerm = first(["ShortTermBorrowings", "CommercialPaper"], "instant", fye);
    const ltNoncurrent = one("LongTermDebtNoncurrent", "instant", fye);
    const ltCurrent = one("LongTermDebtCurrent", "instant", fye);
    const ltLeases = one("LongTermDebtAndCapitalLeaseObligations", "instant", fye);
    const ltLeasesCurrent = one("LongTermDebtAndCapitalLeaseObligationsCurrent", "instant", fye);
    const longTerm =
      one("LongTermDebt", "instant", fye) ??
      (ltNoncurrent !== null ? ltNoncurrent + (ltCurrent ?? 0) : null) ??
      (ltLeases !== null ? ltLeases + (ltLeasesCurrent ?? 0) : null);
    row.totalDebt = longTerm !== null || shortTerm !== null ? (longTerm ?? 0) + (shortTerm ?? 0) : null;
    row.currentDebt = one("DebtCurrent", "instant", fye) ?? add(ltCurrent ?? ltLeasesCurrent, shortTerm);
    const cashOnly = first(["CashAndCashEquivalentsAtCarryingValue", "CashCashEquivalentsRestrictedCashAndRestrictedCashEquivalents", "Cash"], "instant", fye);
    const shortInvest = first(["ShortTermInvestments", "MarketableSecuritiesCurrent", "AvailableForSaleSecuritiesDebtSecuritiesCurrent"], "instant", fye);
    row.cash = one("CashCashEquivalentsAndShortTermInvestments", "instant", fye) ?? (cashOnly !== null ? cashOnly + (shortInvest ?? 0) : null);
    row.receivables = first(["AccountsReceivableNetCurrent", "ReceivablesNetCurrent"], "instant", fye);
    row.inventory = one("InventoryNet", "instant", fye);
    const fundedStatus = one("DefinedBenefitPlanFundedStatusOfPlan", "instant", fye);
    row.pensionDeficit =
      first(["PensionAndOtherPostretirementDefinedBenefitPlansLiabilitiesNoncurrent", "DefinedBenefitPensionPlanLiabilitiesNoncurrent"], "instant", fye) ??
      (fundedStatus !== null ? Math.max(0, -fundedStatus) : null);
    return row;
  });

  const kept = rows.filter((r) => r.revenue !== null || r.netIncome !== null || r.operatingCashFlow !== null);
  return kept.length > 0 ? { rows: kept, currency: unit } : null;
}

# Buffett-style qualitative engine: Phase 1 assessment and proposal

> Status: proposal for review. No application code has been changed.
> Primary reference: *How Buffett Read Annual Reports: Qualitative Factors and Checklist* (17 pp.).
> Date: 2026-12-05.

---

## 0. Summary

The brief follows the reference document closely and gets the important things right:

- evidence before narrative
- three outcomes per criterion (pass / fail / insufficient)
- red flags override the score
- figures calculated by code, not by the model
- business quality kept separate from price

I recommend building it, with five changes of emphasis:

1. **Most of the "qualitative" framework is actually quantitative, and the data for it is free.** For US companies, SEC EDGAR has machine-readable data covering about 45% of the checklist: auditor changes (8-K Item 4.01), restatements (8-K Item 4.02), insider purchases (Form 4 code P), share count, SBC, buybacks, retained earnings, 10–15 years of XBRL financials. Code should calculate these deterministically. The LLM should only read what is genuinely text: candour, promises against outcomes, KPI consistency, accounting-policy notes, audit matters, risk factors and pay design.
2. **The LLM should judge individual criteria, never the scores.** It returns a finding per criterion with verified quotations. Code turns those findings into the 0–5 dimension scores, the six-pass result and the grade. That keeps the output explainable and stable across runs, and the brief's rules (red-flag override, missing ≠ negative) become code rather than requests to a model.
3. **Gates decide; weights only rank.** Buffett's checklist says "stop at the first pass a company clearly fails". So the decision is made by ordered gates. The weighted average only orders companies that have already passed them. Section 6 sets out the weights and why.
4. **Some checklist items belong to the investor, not the software.** "I can explain in three sentences how it makes money", "inside my circle of competence" and the final decision are personal. The app should draft them, and the user ticks them.
5. **Build a thin vertical slice first.** The scope is 7 dimensions × about 55 criteria × 5 markets × 10 years. Doing all of it at once would make every part shallow. Start with US companies via EDGAR, deterministic criteria first, then LLM criteria, then other markets.

---

## 1. How the existing application works

**Stack.** Next.js 15 (App Router) and TypeScript, Prisma with Neon Postgres, deployed on Vercel. Market data comes from Yahoo (`yahoo-finance2`), with SEC EDGAR XBRL filling gaps for US tickers. UI in English and French, with a parity test. Vitest has about 50 test files. GitHub Actions runs the weekly and monthly jobs.

> The README is out of date: it describes OpenAI, SQLite and a mock provider. Production uses the Yahoo provider, Postgres, and no LLM.

**Single-company analysis** (`POST /api/analyze` → `lib/claude/analyze-stock.ts`):

1. `YahooFinanceProvider.getCompanySnapshot()` loads the quote, the latest financials and a 5-year annual history. EDGAR `companyfacts` fills nulls for US tickers.
2. `calculateValueMetrics()` (`lib/finance/scoring.ts`) runs sector-aware scoring through `sector-profile.ts`:
   - valuation, health, quality and moat scores (0–100) from ratios
   - intrinsic value: DCF + Graham, or NAV for REITs, DDM for utilities, justified P/B for financials
   - margin of safety
   - verdict bands (Strong Buy … Avoid)
   - hard gates: severe balance-sheet weakness, value trap
   - verdict caps: peak earnings, declining revenue, dilution, poor earnings quality, unsustainable dividend, recent IPO, microcap, insufficient data
   - a triangulation gate before Strong Buy
3. Template-generated prose. The whole result is validated by strict Zod schemas, saved to `Analysis.fullJson`, and cached for 24 hours.
4. **No LLM is called.** `lib/claude/instructions.ts` is unused, and nothing depends on an Anthropic or OpenAI package.

**Market screener.** About 6,000 constituents across S&P 500/400, Russell Mid/2000, FTSE 100/250, AIM, CAC 40, MSCI Europe Small Cap and TOPIX Small. A weekly GitHub Action walks each index in chunks of 30 per request, with `maxDuration = 60`. It updates `ScreenResult` with the latest state and appends to `ScreenSnapshot`, a point-in-time record.

**Accountability layer.**
- `VALUATION_MODEL_VERSION` stamps every rating.
- The scorecard grades past ratings by what happened next.
- Simulated portfolios and a strategy lab.
- A monthly PDF report, emailed.
- An encrypted weekly backup.

This discipline is the app's most valuable asset. The new engine should share it.

**Filings today.** `EdgarFilingsCard` lists recent 10-K/10-Q/8-K links using EDGAR full-text search for the ticker string. That search can also return other companies' filings that merely mention the ticker. No filing text is retrieved or analysed.

---

## 2. Current capabilities and limitations

| Area | Today | Gap for the Buffett engine |
|---|---|---|
| History depth | 5 years (Yahoo); EDGAR used only for gap-filling | The checklist needs 10 years (ROE test, $1 test, margins through recessions). EDGAR XBRL has about 15 years for US filers. |
| Moat / quality | Ratio scores from the latest year plus 5-year stability | No pricing-power evidence, no peers, no return on tangible capital, no cyclicality test. The existing "moat score" is only a proxy. |
| Accounting quality | OCF vs net income flag, dilution flag | No owner earnings, maintenance capex, receivables or inventory vs sales, SBC treatment, non-GAAP gap, audit opinion or estimate changes. |
| Management / governance | None | Everything: candour, promises, KPIs, related parties, auditor, pay, insider buying. |
| Documents | Links only | Retrieval, section extraction, caching, evidence store. |
| LLM | None | New dependency, secret, cost and failure mode. |
| Runtime | 60 s serverless steps; work done in chunks | A full assessment takes minutes and needs a job model. |
| Access control | **No authentication.** Rate limit is in-memory, so ineffective on serverless. | A paid LLM run must not be open to anonymous visitors. |
| Saved analyses | `Analysis.fullJson` validated by `.strict()` schemas | Qualitative results must go in their own tables. Adding fields to the old JSON would break validation. |
| Watchlist | None (history only) | New feature. |
| Markets | About 60% of the universe is US-listed | Non-US filings have no free equivalent of EDGAR (see §3). |

**Must not change:** `calculateValueMetrics`, the verdict bands, `ScreenSnapshot`, the scorecard and the portfolio engines. They are backtested and versioned. Changing them would invalidate the record the app has been building. The qualitative engine sits alongside them, with its own version stamp.

---

## 3. Data access: what can be obtained, and how

### 3.1 United States: SEC EDGAR (free, comprehensive, immutable)

| Need (from reference doc) | EDGAR source | Kind |
|---|---|---|
| 10 years of statements, SBC, D&A, capex, goodwill, impairments, buybacks, dividends, shares | `data.sec.gov/api/xbrl/companyfacts` (already used) | Structured |
| Filing index per company | `data.sec.gov/submissions/CIK##########.json` | Structured |
| Business, risk factors, MD&A, controls (10-K Items 1, 1A, 5, 7, 9A) and accounting notes | 10-K primary document (HTML / inline XBRL) | Text, by section |
| Pay (CD&A, summary compensation, pay vs performance), related-person transactions, beneficial ownership | DEF 14A proxy | Text plus tables |
| Auditor change / restatement | 8-K Items 4.01 / 4.02; 10-K/A | Structured flag plus short text |
| Insider buying with own money | Form 4 XML (transaction code P vs A/M/S) | Structured |
| Critical audit matters | Auditor's report inside the 10-K | Text |
| Shareholder letter | Form ARS (electronic only since about 2023); earlier letters on IR websites | Text, patchy |

Constraints:
- SEC allows about 10 requests per second.
- SEC requires a real contact in the User-Agent. The current one (`ValueDesk research@valuedeskapp.com`) looks like a placeholder and should be replaced before request volume rises.
- Filings are immutable by accession number. Each one can be fetched once and cached for good.

**Limitation to state plainly:** a US 10-K is a legal document, not a letter to partners. Before about 2023, the CEO letter is usually not on EDGAR, and earnings-call transcripts are paid data. So the candour criteria will often come back **Insufficient** for US companies unless the user supplies letters (see 3.3). That is the honest result, and the design must allow for it.

### 3.2 Other markets (about 40% of the universe)

| Market | Best free source | Format | Depth |
|---|---|---|---|
| UK main market (FTSE 100/250) | FCA National Storage Mechanism; filings.xbrl.org (ESEF) | iXBRL annual report | About FY2021 onwards; earlier years are PDFs |
| UK AIM | Companies House API (free key); company websites | PDF / iXBRL accounts | Variable; AIM is outside ESEF |
| EU (CAC 40, MSCI EU SC) | filings.xbrl.org (ESEF); national storage such as AMF | iXBRL, local language | About FY2020/21 onwards |
| Japan (TOPIX Small) | EDINET API (free key) | XBRL; *yūhō* in Japanese | Good depth, but in Japanese |

Two consequences:
- Outside the US, 10-year tests will mostly return **Insufficient** for the missing years.
- UK and EU reports contain things US filings lack: key audit matters, viability statements and remuneration reports. These are richer for the Buffett analysis. The UK report is closer to the "report to a partner" Buffett describes.

### 3.3 A universal fallback: the user uploads the PDF

Letting the user upload an annual report (or a pack of them) covers every market and every pre-2023 US letter, at very little build cost. It should be part of the plan even after automatic retrieval exists. An uploaded document gets the same treatment as a fetched one: hashed, split into sections, cached, and cited by page.

### 3.4 Competitors

Reading peers' reports with an LLM roughly triples the cost per company. For version 1, I propose comparing **peer numbers** deterministically instead. The peer set would be companies in the same industry from the existing screener data, plus EDGAR facts where available. LLM reading of competitors' MD&A comes later, on request.

---

## 4. Proposed architecture

```
                ┌──────────────── existing, unchanged ────────────────┐
 Screener ─────►│ Yahoo / EDGAR facts → calculateValueMetrics → verdict│──► Financial attractiveness
                └──────────────────────────────────────────────────────┘    + Valuation (MoS)
                                   │ user picks a company
                                   ▼
 ┌───────────────────────── new: qualitative engine ─────────────────────────┐
 │ 1 Acquire   lib/filings/      filing index, fetch, section split, hash    │  raw layer
 │ 2 Measure   lib/qualitative/metrics/  10-yr deterministic series & tests  │  fact layer
 │ 3 Read      lib/qualitative/llm/  per-filing extraction → verified quotes  │  interpretation
 │ 4 Judge     lib/qualitative/criteria/  registry: ~55 criteria × 6 passes   │  layer (flagged)
 │ 5 Score     lib/qualitative/scoring/   gates → grade → 0–5 dims (code)     │  decision layer
 └────────────────────────────────────────────────────────────────────────────┘
                                   ▼
               Investment profile = f(financial verdict, quality grade, MoS)
```

### 4.1 The criteria registry is the backbone

Each checklist item from pages 14–16 becomes one record:

```ts
{
  id: "P1.auditor_events_5y",
  pass: 1,                        // six-pass position
  dimension: "management",        // one of the seven dimensions (A–G)
  severity: "critical",           // critical | major | minor
  method: "deterministic",        // deterministic | llm | user
  sectors: { exclude: [] },       // e.g. capex tests excluded for banks
  sources: ["8-K:4.01", "8-K:4.02", "10-K/A", "10-K:9A"],
  docRef: "Pass 1; §1 Where to look; §5 Red flags",
}
```

Every result for a criterion is one of:

- `PASS`
- `FAIL`
- `INSUFFICIENT` (with what is missing and where it would be found)
- `NOT_APPLICABLE` (with the sector reason)

Each result carries its evidence. I estimate about 45% of the 55 items are deterministic, about 45% need the LLM, and about 10% are for the user.

### 4.2 Deterministic metrics (code only, reproducible)

These are 10-year series where the data allows, each with the period stated:

- **ROE and return on tangible capital.** Distribution, years below 15%, average above 20%. Equity flattered by buybacks is flagged, and return on tangible capital is preferred.
- **Gross and operating margin stability**, including through recession years (2009, 2020) where present.
- **Owner earnings, shown as a range, never a single number:**
  - *upper bound:* net income + D&A + other non-cash charges − capex at D&A − Δ working capital (assumes all capex beyond D&A is for growth)
  - *central:* maintenance capex estimated from the PP&E/sales ratio (Greenwald method)
  - *lower bound:* subtract all capex (assumes it is all maintenance)
  
  Each figure states which inputs were present. Where the bounds are more than 30% apart, the split between maintenance and growth capex is reported as **not determinable**.
- **Earnings quality:** OCF/NI over 5 years, accruals ratio, receivables and inventory growth vs revenue growth, capex/D&A, SBC as % of FCF and of net income.
- **Shares and capital returns:** share count change over 10 years after all issuance, buybacks vs debt raised in the same years, dividends covered by owner earnings.
- **$1 test:** change in market value over 5 and 10 years ÷ cumulative retained earnings (net income − dividends − net buybacks), with the starting multiple shown. Market cap comes from Yahoo monthly prices × shares.
- **Incremental return on capital:** ΔNOPAT ÷ Δ invested capital over 5 and 10 years.
- **Goodwill as % of equity**, the impairment history and acquisition spend.
- **Debt maturities over the next 2–3 years vs cash plus owner earnings**, and a stress case (a 30% fall in EBIT) on interest coverage.
- **Cyclicality:** current margin and ROE vs their 10-year medians (extends the existing `peak_earnings` cap). Also, whether the high-return years cluster in industry-wide upswings.
- **Language lexicon:** counts per year of the doc's watch-phrases ("record", "transformational", "best-in-class", "unlocking value", "headwinds", "adjusted", "one-off", "underlying"; also "mistake", "error", "we paid too much"). This is counted deterministically. It can only lower a score, never raise one.

### 4.3 LLM reading (interpretation, kept separate and flagged)

**Stage A — per-filing extraction.** This runs once per filing and is cached for good, keyed by accession number + section hash + prompt version + model. For each filing, it records structured items, each with a verbatim quotation:

- stated targets and promises
- admitted mistakes with figures
- KPIs and segment definitions
- non-GAAP measures and what they exclude
- changes to accounting estimates
- revenue-recognition policies
- related-party items
- critical or key audit matters
- risk factors
- pay metrics
- capital-allocation statements and hurdle rates
- price/volume statements
- customer concentration

**Stage B — cross-year synthesis.** This runs on the Stage A records for a company:
- promises made 3–5 years ago vs what happened (checked against the deterministic figures)
- KPI or segment changes without restated history
- new or escalated risk factors (combined with a deterministic text diff)
- whether mistakes are admitted

**Every material conclusion** in the model's output carries:
- the source document and fiscal year
- the section and anchor (page for PDFs)
- a verbatim quotation
- why it matters
- a confidence level

**Guardrails, enforced by code:**
1. **Quote verification.** Every quotation must be found word for word in the cached section text, after normalising whitespace. Unverified evidence is discarded and recorded as such. (Anthropic's citations feature cannot be combined with structured JSON output, so the check is done on our side, which also works for any model.)
2. **No figure from the LLM enters a calculation.** A figure the model extracts (for example "price contributed 4%") is stored as a cited claim, not as a metric.
3. **Score ceiling without hard evidence.** A dimension score of 4 or more needs at least one deterministic metric or verified quantitative quotation in support. Narrative-only support caps the score at 3. This is what stops polished prose from being rewarded.
4. **Required criteria.** The model must answer each criterion it is given and may answer `INSUFFICIENT`. "Not addressed in the report" is a valid and expected answer.
5. **Language is not evidence of quality.** The prompt instructions, and a test set, check that marketing language never increases a score.

**Model and cost.** Planning figures on current list prices:
- A 10-K's relevant sections are roughly 40–70k tokens. Ten 10-Ks, five proxies and the 8-Ks come to roughly 0.6–1.0M input tokens of extraction per company, plus about 0.1–0.2M for synthesis.
- Claude Opus 5.5 ($4/M input, $20/M output): about $3–6 per company on the first run. The Message Batches API halves that if waiting up to a few hours is acceptable.
- Later re-assessments only read new filings: about $0.5–1.
- A cheaper split is available — Claude Haiku 5.5 for Stage A extraction and Opus for synthesis — but it should be measured against the test companies before it is adopted. **This is a decision for you** (§10).

### 4.4 Persistence (new tables; nothing existing is altered)

| Table | Holds | Layer |
|---|---|---|
| `FilingDocument` | accession, CIK/company, form, period, filed date, URL, sha256, fetched date | raw |
| `DocumentSection` | filing, section id (e.g. `10-K/7`), text (compressed), hash, character offsets/pages | raw |
| `ExtractionResult` | filing, section hash, prompt version, model, JSON, verified-quote count | interpretation (cacheable) |
| `QualitativeAssessment` | security, as-of date, engine/prompt/model versions, input accession list + hashes, status, grade, dimension scores, first failing reason, **immutable** once complete | decision |
| `CriterionResult` | assessment, criterion id, status, severity, method, rationale | decision |
| `Evidence` | criterion result, source (accession/section/page), fiscal year, quotation, verified flag, figure, why it matters, confidence | interpretation / fact |
| `AssessmentJob` | state machine for long runs (step, progress, error, batch id) | runtime |
| `WatchlistItem` | security, added date, note, alert preferences | user |

**Storage budget.** About 0.5–1 MB of compressed section text per company per 10 years. On Neon's free tier this works for a few hundred companies. Beyond that, the section text moves to blob storage. Raw filings are not stored, because they can be fetched again by accession number.

### 4.5 Runtime

The existing pattern carries over:
- An `AssessmentJob` row moves through a series of steps (index → fetch → sections → metrics → extraction → synthesis → scoring). Each step fits within the 60 s limit.
- Steps run in either of two ways: the browser polls and drives them (as the screener's client walk did), or a GitHub Actions job triggered from the UI runs them. The weekly refresh already uses Actions with a 300-minute limit.
- The LLM stages are submitted through Message Batches and polled. That also removes the long-request problem.

### 4.6 Reproducibility

An assessment records what went into it:
- the input documents (accessions + hashes)
- the engine, prompt and model versions
- the raw LLM outputs

It is never silently recalculated. A new 10-K, a prompt change or an engine change produces a **new** assessment, and the history shows the difference. The point-in-time rule follows the scorecard's: an assessment "as of" a date uses only filings made before that date. That makes historical back-testing of the quality grade honest later.

### 4.7 Sector handling

This extends `sector-profile.ts` with which criteria apply to each sector:

| Sector | Changes |
|---|---|
| Banks | No gross margin, capex/D&A or owner-earnings tests. Instead: return on tangible equity, tangible book growth, credit losses through the cycle, deposit cost, CET1, Level 3 assets ÷ equity. |
| Insurers | Combined ratio over 10 years, reserve development (favourable or adverse), float growth, investment-portfolio risk. |
| REITs | FFO/AFFO, maintenance capex as the core test, lease expiries, debt maturities. |
| Utilities | "Prices are not regulated" would fail every utility. It is reframed as "allowed return vs cost of capital" and "regulatory relationship and rate-case outcomes". |
| Closed-end funds | Outside this engine; marked N/A. |

---

## 5. Analytical methodology: the six passes as the backbone

The passes run in Buffett's order. Each pass reports one of:

- **Pass**
- **Fail** (with the first failing criterion and its evidence)
- **Inconclusive** (a critical criterion is unresolved)
- **Not run** (skipped after an earlier fail, unless the user asks for the full analysis)

The deterministic checks for every pass always run, because they are cheap. LLM passes stop early by default, which saves cost and follows Buffett's practice. The user can ask for "run all passes anyway".

| Pass | Deterministic | LLM (cited) | User |
|---|---|---|---|
| 1 Kill screen | Auditor change / restatement / 10-K/A / adverse opinion (5 yrs); debt-survival stress test; recent-IPO and turnaround signals (losses in ≥2 of the last 5 years); commodity/cyclical signals; non-GAAP gap where tagged | Material weakness (Item 9A); guidance treated as a promise or "N quarters of meeting guidance"; headline profit excludes SBC / recurring one-offs; footnotes that cannot be followed | "I can explain how it makes money" (app drafts the three sentences) |
| 2 Business & moat | ROE / return on tangible capital (10 yrs, 20/15 reference); gross margin through recessions; capex ≈ D&A; working capital vs sales; segment stability; peer margins and returns | Price held without losing volume (MD&A bridge); no close substitute / retention / regulation; dependence on one executive, customer or product cycle | — |
| 3 Management & candour | Earnings smoothness vs business volatility; lexicon trend | Report reads as one written to a partner; mistakes named with numbers; promises from 3–5 years ago vs outcomes; KPI and segment consistency; related-party transactions, perks and pay disclosure | — |
| 4 Alignment & capital allocation | Share count over 10 years; buybacks vs price and vs debt; $1 test; incremental return on capital; impairments after deals; payouts funded by new debt; insider buying with own money (Form 4 P) | Incentive metrics (return on capital and per-share value vs size or adjusted EPS); buybacks justified against intrinsic value; shares issued while cheap | — |
| 5 Accounting quality | Owner earnings vs net income (5 yrs); OCF ≥ net income; receivables and inventory vs sales; Level 3 ÷ equity (where tagged) | Estimate changes that boost profit; pension, impairment and reserve assumptions vs peers; critical or key audit matters; derivatives explained in plain English | — |
| 6 Next 10–20 years | Long-tail liabilities ÷ equity; refinancing need vs liquidity; customer concentration where tagged | Three main threats, and whether the report addresses them; year-on-year risk-factor changes that are played down; moat rebuilt by heavy spending; customer, technology and channel shifts | "Within my circle of competence" |

The seven dimensions (A–G) are a second view of the same criterion results. Each criterion is tagged with one dimension. Dimension scores are therefore never a separate LLM opinion that could contradict the passes.

---

## 6. Scoring and decision framework

### 6.1 Dimension score (0–5, calculated by code from criterion results)

| Score | Meaning | Requirement |
|---|---|---|
| 5 | Exceptional | Every applicable criterion passes, ≥5 years of supporting data, ≥2 independent hard-evidence items, no open negatives |
| 4 | Strong | Most criteria pass, at least one hard-evidence item, at most minor negatives |
| 3 | Adequate | Mixed, or positive evidence that is only narrative; no major negatives |
| 2 | Weak | At least one major fail, or negative evidence outweighs positive |
| 1 | Poor | Several major fails |
| 0 | Disqualifying | A critical fail is confirmed |
| — | **Not assessed** | Less than 60% of the dimension's criterion weight resolved. Never treated as 0 or 3. |

Each dimension also shows **coverage**: the share of its criteria resolved. A dimension can only be scored on evidence that exists.

### 6.2 Gates: the decision, in order

1. **Any confirmed critical fail → REJECTED.** The first failing criterion is the stated reason. This covers restatement, auditor resignation, a modified opinion, an unremediated material weakness, confirmed self-dealing, or debt that cannot survive a downturn.
2. **A critical criterion INSUFFICIENT → at best INCONCLUSIVE.** For example, no auditor information.
3. **Management integrity, accounting quality or moat:** a score below 2 → REJECTED; a score of exactly 2, or "Not assessed" → at most INCONCLUSIVE / "Investigate".
4. **Grade ceiling = lowest of those three critical dimensions + 1.** A company with a weak link cannot average its way up.
5. Only then is the weighted score (§6.3) used, to place the company in a grade band and rank it within that band.

**Quality grades:**

- **A** Wonderful business
- **B** Good business
- **C** Mediocre business
- **D** Poor business
- **Inconclusive**
- **Rejected**

### 6.3 Weights (ranking only) and their rationale

Buffett's own framework has four filters: a business I understand, favourable long-term economics, able and honest management, and a sensible price. Price is the separate valuation axis. The other three get **equal thirds**: the reference document gives no reason to favour one, and Buffett's decision rule ("if any is in doubt, set the company aside") treats them as equally necessary. Within each third:

| Filter (⅓ each) | Dimension | Weight | Why |
|---|---|---|---|
| Favourable economics | B Competitive advantage | 21 | "The single-most important decision … is pricing power" |
| | G Durability | 12 | A moat that "must be continuously rebuilt … will eventually be no moat" — durability qualifies the moat rather than standing alone |
| Able & honest management | A Integrity & candour | 16 | "Seldom just one cockroach" — integrity determines whether anything else they say can be trusted |
| | F Capital allocation | 12 | Judged on retained earnings, not EPS (the $1 test) |
| | D Alignment | 6 | Partly an input to F (buybacks, issuance), so kept small to avoid double counting |
| Understandable & honestly reported | E Accounting quality | 19 | No other figure means anything if the accounts can't be trusted; "impenetrable footnotes are usually impenetrable on purpose" |
| | C Business model | 14 | Predictability of 10–20 year economics |

The three factors you asked to emphasise come out highest: moat 21, accounting 19, integrity 16. They are also the three gated dimensions, so their real influence is greater than their weight.

**Check before freezing the weights:** a sensitivity test where each weight moves ±50% should not change the grade of any test company (§9). If it does, the gates are not doing their job. The weights are stamped with `QUALITATIVE_ENGINE_VERSION`, in the same way as `VALUATION_MODEL_VERSION`.

### 6.4 Investment profile (combining the three dimensions)

| Quality grade | Valuation (existing MoS / verdict) | Profile |
|---|---|---|
| A or B | Attractive (existing Buy / Strong Buy, or MoS ≥ 25%) | **High-quality business at an attractive price** |
| A or B | Not attractive | **High-quality business, too expensive — watch for price** |
| C or D | Attractive | **Cheap, structurally weak — likely value trap** |
| Inconclusive | any | **Needs further investigation** (lists what is missing) |
| Rejected | any | **Excluded** (first failing reason) |

The order in this table is deliberate: a low price cannot lift a C or D grade. The existing financial verdict is shown unchanged beside the profile.

One known tension: the existing DCF caps growth at about 8% with a 10% or higher discount rate, so A-grade compounders will often look "too expensive". That is conservative and consistent with the doc. Owner-earnings yield will be shown as a cross-check, not as a replacement.

---

## 7. User experience

1. **Screener (unchanged)**, plus a "Quality grade" column and filter for companies already assessed. The screener never triggers LLM runs automatically.
2. **Company page:** a new "Buffett review" section beside the existing evidence cards, with a "Run review" button (gated — see §10), live progress, and the date and filings used.
3. **Review dashboard:**
   - grade and investment profile at the top
   - the **six-pass ladder** with the first failing reason highlighted
   - seven dimension bars with coverage rings
   - red flags, then positive signals
   - **missing information** (what, and where it would normally be found)
   - an evidence list (quotation, year, section, link to the SEC document, confidence, why it matters)
   - user checklist items to tick
   - a written assessment answering the seven questions in Step 4 of the brief, assembled from the cited findings only
4. **Watchlist** (`/value/watchlist`): companies saved with assessment history, a timeline of grades, and **criterion-level differences between assessments** (for example, "P3 mistakes admitted: PASS → FAIL, FY2025 letter").
5. All new text in English and French (parity test). Strings added to the existing translations.

---

## 8. Implementation plan

Each phase ends with something usable and tested, and with no change to existing behaviour.

| Phase | Deliverable | Exit test |
|---|---|---|
| **2a Filings (US)** | `lib/filings/edgar`: CIK → submissions index; fetch by accession; 10-K / DEF 14A / 8-K item / Form 4 parsing; split into sections with anchors; hashing; `FilingDocument` and `DocumentSection` tables; rate-limited client with a proper User-Agent | Sections extracted from 10 years of filings for 5 companies; parsing works across old and new 10-K formats |
| **2b 10-year metrics** | `lib/qualitative/metrics` from companyfacts and Yahoo prices: owner-earnings range, $1 test, incremental return on capital, etc. | Unit tests with hand-checked figures; each metric stamped with its period and inputs |
| **3a Deterministic criteria** | Criteria registry; ~25 deterministic criteria; six-pass runner; gates; scoring; `QualitativeAssessment` tables. **Usable before any LLM spend.** | The five test archetypes separate where the deterministic data can tell them apart |
| **3b LLM criteria** | Stage A/B extraction; quotation verification; prompt versioning; batches; job runner; cost log per assessment | No unverified quotation in output; same inputs → same stored result; cost per company within budget |
| **4 Integration** | Investment profile; screener column; scorecard hook for grades (later) | Existing tests all pass; `VALUATION_MODEL_VERSION` unchanged |
| **5 UI** | Dashboard, evidence viewer, watchlist, history and differences, translations | Manual and screenshot checks; i18n parity |
| **6 Validation** | Test companies with expected outcomes written down before the run; weight sensitivity test; point-in-time re-runs | See §9 |
| **7 (later)** | UK (NSM / Companies House), EU (ESEF), PDF upload, Japan (EDINET) | Per market |

---

## 9. Validation plan

Expected outcomes are written down **before** each run, in the spirit of the strategy lab's pre-registered rulebooks. Suggested US cases, all reachable through EDGAR (to be confirmed with you):

| Archetype | Candidate | Expected |
|---|---|---|
| Strong moat, high quality | Moody's (MCO) or a similar franchise | A/B; passes 1–6; profile depends on price |
| Cheap but structurally poor | A shrinking legacy retailer | C/D; "cheap, structurally weak" even if the screener says Buy |
| Accounting / governance red flags | Super Micro Computer (auditor resignation, 2024) | **Rejected at Pass 1**, with the auditor event as the cited reason |
| Cyclical at a peak | A steel producer or homebuilder, assessed as of its peak year | Flagged as cyclical; moat not credited; at best Inconclusive |
| Strong past, deteriorating economics | Intel (INTC — already a fixture) | Declining return on capital / margin criteria fail; Pass 6 threats identified |

Also:
- **Point-in-time re-runs**, for example Supermicro as of early 2024 vs late 2024, should show the flag appearing when it was disclosed and not before.
- **Prompt-injection and marketing-language test:** a report padded with "best-in-class, transformational" text must not score higher.

---

## 10. Decisions needed from you before Phase 2

1. **Who can trigger a paid review?** The site is public with no login, and each review costs money. Options:
   - owner-only, via a secret token or simple password
   - you pre-run reviews for a list, and visitors can only read them
   - add login
2. **Hosting limits.** Which Vercel plan are you on? (The code assumes 60 s functions.) Is GitHub Actions acceptable as the worker for long runs?
3. **Market scope for version 1:** US only via EDGAR (recommended), plus PDF upload as a universal fallback?
4. **LLM and budget.** Claude Opus 5.5 throughout (about $3–6 per company first run, about half with batching), or Haiku 5.5 for extraction measured against Opus? A monthly spending cap? An `ANTHROPIC_API_KEY` would be added to Vercel.
5. **Storage.** Neon plan size. Is adding blob storage acceptable once more than a few hundred companies have been reviewed?
6. **Methodology sign-off:** the gates (§6.2), weights (§6.3), profile table (§6.4) and user-only checklist items (§5).

### Found in passing (not part of this work)

- The README describes OpenAI, SQLite and a mock provider. All are out of date.
- `lib/claude/instructions.ts` is unused.
- The EDGAR User-Agent contact looks like a placeholder.
- `/api/edgar/filings` searches for the ticker *string* in full text, so it can list other companies' filings. Phase 2a replaces it with the submissions index.
- The in-memory rate limiter does not hold across serverless instances.

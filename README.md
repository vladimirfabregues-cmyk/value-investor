# Value Investor

A Graham/Buffett-style equity analysis web app. Enter a ticker and it returns a conclusion (Strong buy / Buy / Watch / Hold / Avoid) with valuation, financial health, business quality and intrinsic-value estimates. A weekly market screener runs the same engine across ten indices, and the app tracks how those ratings perform afterwards.

The analysis is **fully deterministic**: no LLM is called. Every figure comes from market data and filings, run through fixed scoring rules.

## Stack

- Next.js 15 (App Router), React 19, TypeScript
- Tailwind CSS, Radix/shadcn-style components, lucide-react
- Prisma with PostgreSQL (Neon in production, deployed on Vercel)
- `yahoo-finance2` for market data; SEC EDGAR XBRL for US filings
- Zod for validation, Vitest for tests
- English and French UI (`lib/i18n/`)

## Data sources

- **Yahoo Finance** (`lib/finance/yahoo-provider.ts`): prices, statements and key stats for any listed ticker. No API key.
- **SEC EDGAR XBRL** (`lib/finance/edgar-supplement.ts`): for US tickers, fills gaps when Yahoo returns no revenue, net income or free cash flow, and supplies longer revenue/FCF/EPS histories.
- **Mock fixtures** (`lib/finance/fixtures/`): AAPL, MSFT, BRK.B and INTC only, for offline development (`FINANCE_PROVIDER=mock`).

The provider is chosen by `getFinanceProvider()` in `lib/finance/mock-provider.ts`.

## How a single analysis works

1. `POST /api/analyze` validates the ticker, rate-limits the caller, and streams progress over server-sent events.
2. `analyzeTicker()` (`lib/claude/analyze-stock.ts`; the folder name is historical) fetches a snapshot from the provider.
3. `calculateValueMetrics()` (`lib/finance/scoring.ts`) computes ratios, sector-aware intrinsic value (DCF, DDM, justified P/B, NAV or REIT models in `lib/finance/dcf.ts`), margin of safety, component scores and the gated conclusion.
4. Prose summaries are generated from templates (`lib/finance/prose.ts`) and re-rendered in the viewer's language.
5. The result is validated with Zod and saved to the `Analysis` table. History, side-by-side comparison and a print view read from it.

## Market screener

- Universes: S&P 500, S&P 400, Russell Midcap, Russell 2000, FTSE 100, FTSE 250, AIM, CAC 40, MSCI Europe Small Cap and TOPIX Small (`lib/screener/*`).
- `POST /api/screen/run?index=…&offset=…&limit=…` scores one chunk of an index (max 60 names per call, to fit the serverless time limit) using the same `calculateValueMetrics()`, and writes `ScreenResult` rows plus a `ScreenSnapshot` history row. It requires the `x-screen-token` header.
- `scripts/refresh-screen.mjs` walks every index chunk by chunk. Visitors read the cached results at `/value/screen`.

## Built on the screener history

- **Scorecard** (`/value/scorecard`, `lib/scorecard/`): grades every past rating by its forward return against the average name in the same index rated the same week, and keeps delisted or acquired names in the count.
- **Simulated portfolios** (`/value/portfolio`, `lib/portfolio/`): £10,000 buy-and-hold and rebalanced Strong-buy books with trading costs, against a FTSE All-World benchmark (VWRP.L). The **strategy lab** runs alternative rulebooks, fixed on 2026-09-29, through the same engine.
- **Monthly report** (`/value/report`, `lib/report/`): freezes each month's figures into `ReportArchive`. It is printed to PDF and emailed.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | Postgres connection string (pooled in production) |
| `DATABASE_URL_UNPOOLED` | Direct connection used by Prisma for schema changes; locally the same as `DATABASE_URL` |
| `FINANCE_PROVIDER` | `yahoo` (live) or `mock` (fixtures). Defaults to `mock` if unset |
| `SCREEN_RUN_TOKEN` | Shared secret for the screen, scorecard, portfolio, report and backup endpoints |
| `ETF_ZONE_URL` | Optional. Target of the `/etf` rewrite in `next.config.ts` |

GitHub Actions secrets: `SCREEN_RUN_URL` (the deployed `…/api/screen/run` URL), `SCREEN_RUN_TOKEN`, `RESEND_API_KEY` and `REPORT_EMAIL_TO`.

## Local setup

You need Node 20+ and a PostgreSQL database (local, Docker or a Neon branch).

```bash
npm install
```

```bash
cp .env.example .env
```

Edit `.env` to point both database URLs at your database, then create the tables:

```bash
npx prisma db push
```

Optionally load the exported screener data from `prisma/seed-data/`:

```bash
node prisma/seed.mjs
```

```bash
npm run dev
```

Open `http://localhost:3000`. There are no migration files: the schema is applied with `prisma db push`. This happens on every Vercel build, followed by the seed (see `vercel.json`).

## Tests

```bash
npm test
```

Vitest runs the suites in `__tests__/`.

## Scheduled workflows

- **Weekly refresh** (`.github/workflows/refresh-screen.yml`, Mondays 06:00 UTC): refreshes every screener index, rebuilds the scorecard and the simulated portfolios, then takes an encrypted database backup (`scripts/backup-db.mjs` via `GET /api/backup`, AES-256 with `SCREEN_RUN_TOKEN`, kept 90 days as a run artifact). Restore steps are at the top of `scripts/restore-db.mjs`.
- **Monthly report** (`.github/workflows/monthly-report.yml`, 1st of the month 08:00 UTC): rebuilds the scorecard, freezes last month's figures, prints `/value/report` to PDF with headless Chrome, uploads it and emails it through Resend (`scripts/send-report.mjs`).

Both workflows call the deployed app over HTTP with `SCREEN_RUN_TOKEN` and never hold a database credential. Each can also be started by hand.

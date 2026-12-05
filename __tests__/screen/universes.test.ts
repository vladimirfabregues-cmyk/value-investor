import { describe, expect, it } from "vitest";

import { normalizeTickerInput } from "@/lib/finance/normalize";
import { SCREEN_UNIVERSES } from "@/lib/screener/universes";

const SECTORS = new Set([
  "Communication Services",
  "Consumer Discretionary",
  "Consumer Staples",
  "Energy",
  "Financials",
  "Health Care",
  "Industrials",
  "Information Technology",
  "Materials",
  "Real Estate",
  "Utilities",
  "Unknown",
]);

const US = /^[A-Z]{1,5}(-[A-Z])?$/;
const LONDON = /^[A-Z0-9]{2,5}(-[A-Z])?\.L$/;
/** The symbol form Yahoo answers for each index's listings. */
const TICKER_FORM: Record<string, RegExp> = {
  SP500: US,
  SP400: US,
  RUSSELL2000: US,
  RUSSELLMID: US,
  FTSE100: LONDON,
  FTSE250: LONDON,
  AIM: LONDON,
  CAC40: /^[A-Z]{1,6}\.(PA|AS)$/,
  TOPIXSMALL: /^[0-9][0-9A-Z]{3}\.T$/,
  // European listings carry their exchange suffix; a few companies trade only in New York.
  EUSC: /^([A-Z0-9][A-Z0-9-]*\.[A-Z]{1,3}|[A-Z]{1,5})$/,
};

describe("screener universes", () => {
  it("covers every index with a ticker rule", () => {
    expect(Object.keys(SCREEN_UNIVERSES).sort()).toEqual(Object.keys(TICKER_FORM).sort());
  });

  for (const [index, companies] of Object.entries(SCREEN_UNIVERSES)) {
    describe(index, () => {
      it("lists each company once, as the screen keys its rows", () => {
        const keys = companies.map((c) => normalizeTickerInput(c.ticker));
        const repeated = keys.filter((key, i) => keys.indexOf(key) !== i);
        expect(repeated).toEqual([]);
        expect(companies.length).toBeGreaterThan(0);
      });

      it("writes tickers in the form Yahoo answers", () => {
        expect(companies.map((c) => c.ticker).filter((t) => !TICKER_FORM[index].test(t))).toEqual([]);
      });

      it("uses the sector vocabulary", () => {
        expect(companies.filter((c) => !SECTORS.has(c.sector))).toEqual([]);
      });
    });
  }
});

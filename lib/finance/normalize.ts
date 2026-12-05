import {
  normalizedFinancialDatasetSchema,
  type NormalizedFinancialDatasetInput,
} from "@/lib/validation/tools";
import type { NormalizedFinancialDataset } from "@/types/finance";

const TICKER_ALIASES: Record<string, string> = {
  "BRK-B": "BRK.B",
  "BRK/B": "BRK.B",
  "BRKB": "BRK.B",
};

export function normalizeTickerInput(input: string): string {
  const raw = input.trim().toUpperCase();
  return TICKER_ALIASES[raw] ?? raw;
}

/**
 * The symbol to ask Yahoo Finance for. Yahoo writes US share classes with a
 * dash (BRK-B, BF-B) and answers the dot form with an empty quote, so "BRK.B"
 * becomes "BRK-B". Only classes A–C are rewritten: Yahoo's one-letter
 * exchange suffixes (.L London, .T Tokyo, .V Venture, .F Frankfurt) never are.
 */
export function yahooSymbol(ticker: string): string {
  return /^[A-Z]{1,5}\.[A-C]$/.test(ticker) ? ticker.replace(".", "-") : ticker;
}

export function normalizeFinancialDataset(
  dataset: NormalizedFinancialDatasetInput,
): NormalizedFinancialDataset {
  const parsed = normalizedFinancialDatasetSchema.parse({
    ...dataset,
    ticker: normalizeTickerInput(dataset.ticker),
  });

  return parsed;
}

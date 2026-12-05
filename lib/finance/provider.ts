import type { NormalizedFinancialDataset } from "@/types/finance";

export interface FinanceProvider {
  getCompanySnapshot(ticker: string): Promise<NormalizedFinancialDataset>;
}

export class FinanceProviderError extends Error {
  /**
   * UNSUPPORTED_TICKER: the data source does not know the symbol (or has no price for it).
   * UPSTREAM_UNAVAILABLE: the data source gave no usable answer (throttled, down,
   * unreachable, or failed unexpectedly); the same request can succeed a few minutes later.
   */
  public readonly code: "UNSUPPORTED_TICKER" | "PROVIDER_CONFIGURATION_ERROR" | "UPSTREAM_UNAVAILABLE";
  public readonly statusCode: number;

  constructor(
    code: FinanceProviderError["code"],
    message: string,
    statusCode = 400,
  ) {
    super(message);
    this.name = "FinanceProviderError";
    this.code = code;
    this.statusCode = statusCode;
  }
}

import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

import { DataStatusCard } from "@/components/analysis/data-status-card";
import type { DataStatus, ValueInvestingAnalysis } from "@/types/analysis";

const status = (overrides: Partial<DataStatus>): DataStatus => ({
  price_as_of: "2026-12-18T08:00:00.000Z",
  price_timezone: "Europe/London",
  price_state: "closed",
  currency: "GBP",
  exchange: "LSE",
  model_version: "test",
  sources: ["Yahoo Finance (yahoo-finance2)"],
  edgar_supplemented: false,
  missing_fields: [],
  data_quality_notes: [],
  ...overrides,
});
const render = (s: DataStatus) =>
  renderToStaticMarkup(<DataStatusCard analysis={{ current_price: 0.19, data_status: s } as unknown as ValueInvestingAnalysis} />);

describe("DataStatusCard price line", () => {
  it("dates a last traded daily close by its day and says the quote stopped updating", () => {
    const html = render(status({ price_state: "daily_close", quote_as_of: "2026-12-04T16:25:00.000Z" }));
    expect(html).toContain("Last traded daily close");
    expect(html).toContain("18 Dec 2026");
    expect(html).not.toContain("08:00"); // a daily close has no time of day
    expect(html).toContain("has not updated since 4 Dec 2026 although the shares kept trading");
  });

  it("keeps the quote time for an ordinary quote, with no frozen-quote note", () => {
    const html = render(status({ price_as_of: "2026-12-18T16:35:00.000Z" }));
    expect(html).toContain("16:35");
    expect(html).not.toContain("has not updated since");
  });
});

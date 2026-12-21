import { NextResponse, type NextRequest } from "next/server";

import { loadCandourAssessment } from "@/lib/candour/load";
import { normalizeTickerInput } from "@/lib/finance/normalize";

/**
 * One company's management-candour reading: six answers drawn from its SEC
 * filings, with the quotes and documents behind them. A reading of the reports,
 * shown beside the screener's verdict; it never feeds the score.
 */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const ticker = req.nextUrl.searchParams.get("ticker");
  if (!ticker || ticker.length > 20) return NextResponse.json({ error: "ticker is required" }, { status: 400 });
  try {
    const assessment = await loadCandourAssessment(normalizeTickerInput(ticker));
    if (!assessment) return NextResponse.json({ error: "not assessed" }, { status: 404 });
    return NextResponse.json(assessment, { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

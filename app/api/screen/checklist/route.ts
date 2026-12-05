import { NextResponse, type NextRequest } from "next/server";

import { getChecklistDetail } from "@/lib/checklist/service";
import { normalizeTickerInput } from "@/lib/finance/normalize";

/** The Buffett-style checklist's per-check detail for one company, as last computed by the weekly screener. */
export async function GET(req: NextRequest): Promise<NextResponse> {
  const ticker = req.nextUrl.searchParams.get("ticker");
  if (!ticker || ticker.length > 20) return NextResponse.json({ error: "ticker is required" }, { status: 400 });
  try {
    const detail = await getChecklistDetail(normalizeTickerInput(ticker));
    if (!detail) return NextResponse.json({ error: "not assessed yet" }, { status: 404 });
    return NextResponse.json(detail, { headers: { "Cache-Control": "public, max-age=300, s-maxage=3600" } });
  } catch {
    return NextResponse.json({ error: "unavailable" }, { status: 503 });
  }
}

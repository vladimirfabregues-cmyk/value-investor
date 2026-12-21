export const dynamic = "force-dynamic";

import { CandourProvider } from "@/components/screen/candour";
import { ScreenView } from "@/components/screen/screen-view";
import { AppShell } from "@/components/shell/app-shell";
import { loadCandourIndex } from "@/lib/candour/load";
import type { CandourIndex } from "@/lib/candour/summary";
import { getHistorySummaries } from "@/lib/db/queries";
import { getScreenResults, getScreenMeta } from "@/lib/db/screen-queries";

export default async function ScreenPage() {
  const [history, results, meta, candour] = await Promise.all([
    getHistorySummaries(),
    getScreenResults({ screenerIndex: "RUSSELL2000", sortBy: "compositeScore", sortDir: "desc" }),
    getScreenMeta("RUSSELL2000"),
    // The candour readings are an extra: the screener renders without them.
    loadCandourIndex().catch((): CandourIndex => ({})),
  ]);

  return (
    <AppShell history={history}>
      <CandourProvider index={candour}>
        <ScreenView initialResults={results} initialMeta={meta} />
      </CandourProvider>
    </AppShell>
  );
}

import { copyFileSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";

import { afterAll, describe, expect, it } from "vitest";

import { CANDOUR_DIR, loadCandourAssessment, loadCandourIndex } from "@/lib/candour/load";
import { CANDOUR_QUESTION_IDS } from "@/lib/candour/questions";

const onDisk = readdirSync(CANDOUR_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => f.slice(0, -".json".length));

describe("loadCandourIndex", () => {
  it("summarises every assessment in data/candour, by ticker", async () => {
    const index = await loadCandourIndex();
    expect(Object.keys(index).sort()).toEqual([...onDisk].sort());
    for (const [ticker, summary] of Object.entries(index)) {
      expect(summary.ticker).toBe(ticker);
      if (summary.coverage === "SEC_FILINGS") {
        // The six verdicts side by side, in question order, and nothing combined.
        expect(Object.keys(summary.verdicts)).toEqual([...CANDOUR_QUESTION_IDS]);
        expect(summary).not.toHaveProperty("score");
      }
    }
  });

  it("leaves out files that fail the schema or name another ticker", async () => {
    const dir = mkdtempSync(path.join(tmpdir(), "candour-"));
    try {
      const covered = onDisk.find((t) => !t.includes("."))!;
      copyFileSync(path.join(CANDOUR_DIR, `${covered}.json`), path.join(dir, `${covered}.json`));
      copyFileSync(path.join(CANDOUR_DIR, `${covered}.json`), path.join(dir, "OTHER.json"));
      writeFileSync(path.join(dir, "BROKEN.json"), "{ not json");
      writeFileSync(path.join(dir, "EMPTY.json"), JSON.stringify({ schemaVersion: 1, ticker: "EMPTY" }));
      writeFileSync(path.join(dir, "notes.txt"), "ignored");
      const index = await loadCandourIndex(dir);
      expect(Object.keys(index)).toEqual([covered]);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("answers an empty index when the folder is missing", async () => {
    expect(await loadCandourIndex(path.join(tmpdir(), "no-such-candour-dir"))).toEqual({});
  });
});

describe("loadCandourAssessment", () => {
  const dir = mkdtempSync(path.join(tmpdir(), "candour-guard-"));
  afterAll(() => rmSync(dir, { recursive: true, force: true }));

  it("returns the full assessment for an assessed ticker", async () => {
    const ticker = onDisk[0];
    const a = await loadCandourAssessment(ticker);
    expect(a?.ticker).toBe(ticker);
  });

  it("returns null for a ticker with no assessment", async () => {
    expect(await loadCandourAssessment("NOSUCHCO")).toBeNull();
  });

  it("never reads a name that is not a ticker", async () => {
    // A valid assessment that "../secret" would reach from dir/sub: only the name check can refuse it.
    const valid = JSON.parse(readFileSync(path.join(CANDOUR_DIR, `${onDisk[0]}.json`), "utf8"));
    writeFileSync(path.join(dir, "secret.json"), JSON.stringify({ ...valid, ticker: "../secret" }));
    for (const name of ["../secret", "..", "wtm", "", "A/B", "WTM.json", "A".repeat(21)]) {
      expect(await loadCandourAssessment(name, path.join(dir, "sub"))).toBeNull();
    }
  });
});

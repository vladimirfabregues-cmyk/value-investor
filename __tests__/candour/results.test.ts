import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

import { CandourAssessment } from "@/lib/candour/schema";

const dir = path.resolve(__dirname, "../../data/candour");
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith(".json")) : [];

/** Every saved assessment must match the schema and must have passed scripts/candour/verify.mjs. */
describe("management-candour assessments in data/candour", () => {
  it("has the directory", () => {
    expect(existsSync(dir)).toBe(true);
  });

  for (const file of files) {
    it(`${file} matches the schema and passed verification`, () => {
      const data = JSON.parse(readFileSync(path.join(dir, file), "utf8"));
      const parsed = CandourAssessment.safeParse(data);
      expect(parsed.success, parsed.success ? "" : JSON.stringify(parsed.error.issues, null, 2)).toBe(true);
      if (!parsed.success) return;
      const a = parsed.data;
      expect(a.ticker).toBe(file.replace(/\.json$/, ""));
      if (a.coverage !== "SEC_FILINGS") return;

      const cited = [
        ...Object.values(a.answers).flatMap((ans) => ans.evidence.map((e) => e.doc)),
        ...a.promiseChecks.flatMap((p) => [p.doc, ...(p.actualEvidence ?? []).map((e) => e.doc)]),
      ];
      const listed = new Set(a.documents.map((d) => d.id));
      for (const id of cited) expect(listed.has(id), `${id} is cited but not listed in documents`).toBe(true);
      // verify.mjs counts every quote it checked; a mismatch means the file changed after verification.
      expect(a.verification.quotes).toBe(cited.length);
      const v = a.verification;
      expect(v.exact + v.approximate + v.ocr + v.unchecked).toBe(cited.length);
      for (const ans of Object.values(a.answers)) {
        for (const e of ans.evidence) expect(e.page, `${e.doc}: "${e.quote.slice(0, 40)}" has no page`).toBeDefined();
      }
    });
  }
});

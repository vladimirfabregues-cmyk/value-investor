import { beforeAll, beforeEach, describe, expect, it, vi } from "vitest";

const batch = vi.hoisted(() => ({
  pruneScreenResults: vi.fn(),
  runScreenChunk: vi.fn(),
}));
vi.mock("@/lib/screener/batch", () => batch);

import { POST } from "@/app/api/screen/run/route";
import { SCREEN_UNIVERSES } from "@/lib/screener/universes";

const call = (query: string, token = "secret") =>
  POST(new Request(`https://app.test/api/screen/run?${query}`, { method: "POST", headers: { "x-screen-token": token } }));

beforeAll(() => {
  process.env.SCREEN_RUN_TOKEN = "secret";
});
beforeEach(() => {
  vi.clearAllMocks();
  batch.pruneScreenResults.mockResolvedValue(12);
  batch.runScreenChunk.mockResolvedValue({ processed: 30, errors: 0, lastTicker: "X", blocked: false });
});

describe("POST /api/screen/run", () => {
  it("removes the rows of companies that left the list when a walk starts", async () => {
    const body = await (await call("index=FTSE100&offset=0")).json();
    expect(batch.pruneScreenResults).toHaveBeenCalledWith(SCREEN_UNIVERSES.FTSE100, "FTSE100");
    expect(body).toMatchObject({ ok: true, removed: 12, total: SCREEN_UNIVERSES.FTSE100.length });
    // Removal happens before the chunk is screened.
    expect(batch.pruneScreenResults.mock.invocationCallOrder[0]).toBeLessThan(batch.runScreenChunk.mock.invocationCallOrder[0]);
  });

  it("does not remove anything on later chunks or for an index it does not know", async () => {
    expect(await (await call("index=FTSE100&offset=30")).json()).toMatchObject({ ok: true, removed: null });
    expect(await (await call("index=NOPE&offset=0")).json()).toMatchObject({ ok: true, removed: null });
    expect(batch.pruneScreenResults).not.toHaveBeenCalled();
  });

  it("still screens when the removal fails", async () => {
    batch.pruneScreenResults.mockRejectedValue(new Error("database unavailable"));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const body = await (await call("index=SP500&offset=0")).json();
    expect(body).toMatchObject({ ok: true, removed: null, processed: 30 });
    expect(batch.runScreenChunk).toHaveBeenCalled();
  });

  it("refuses a caller without the run token", async () => {
    expect((await call("index=SP500&offset=0", "wrong")).status).toBe(401);
    expect(batch.pruneScreenResults).not.toHaveBeenCalled();
    expect(batch.runScreenChunk).not.toHaveBeenCalled();
  });
});

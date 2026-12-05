import { describe, expect, it } from "vitest";

import { yahooSymbol } from "@/lib/finance/normalize";
import { classifyYahooError } from "@/lib/finance/yahoo-errors";

// The shapes yahoo-finance2 throws (lib/yahooFinanceFetch.js): Yahoo's JSON
// error becomes a plain Error with its description, any other refused request
// an HTTPError whose `code` is the HTTP status, a network failure a TypeError.
const httpError = (status: number, text: string) => Object.assign(new Error(text), { name: "HTTPError", code: status });

describe("classifyYahooError", () => {
  it("reads Yahoo's own 'not found' as an unknown symbol", () => {
    expect(classifyYahooError(new Error("Quote not found for symbol: HL.L"))).toEqual({
      kind: "not_found",
      detail: "Quote not found for symbol: HL.L",
    });
    expect(classifyYahooError(httpError(404, "Not Found")).kind).toBe("not_found");
    expect(classifyYahooError(Object.assign(new Error("Invalid input"), { name: "BadRequestError" })).kind).toBe("not_found");
  });

  it("reads throttling, refusals and outages as Yahoo not answering", () => {
    expect(classifyYahooError(httpError(429, "Too Many Requests"))).toEqual({
      kind: "unavailable",
      detail: "HTTP 429: Too Many Requests",
    });
    expect(classifyYahooError(httpError(503, "Service Unavailable")).kind).toBe("unavailable");
    expect(classifyYahooError(httpError(401, "Unauthorized")).kind).toBe("unavailable");
    expect(classifyYahooError(new Error("Invalid Crumb")).kind).toBe("unavailable");
    expect(classifyYahooError(Object.assign(new Error("This operation was aborted"), { name: "AbortError" })).kind).toBe("unavailable");
    expect(
      classifyYahooError(new Error('Response.ok where we expect JSON, but the response was not parsable.  Response: "<html>"')).kind,
    ).toBe("unavailable");
  });

  it("names the network cause of a failed fetch", () => {
    const err = new TypeError("fetch failed", { cause: Object.assign(new Error("read ECONNRESET"), { code: "ECONNRESET" }) });
    expect(classifyYahooError(err)).toEqual({ kind: "unavailable", detail: "fetch failed (ECONNRESET)" });
    // A DNS failure says nothing about the ticker, despite the word in its code.
    expect(classifyYahooError(new Error("getaddrinfo ENOTFOUND query2.finance.yahoo.com")).kind).toBe("unavailable");
  });

  it("leaves anything else as unknown, with a one-line detail", () => {
    expect(classifyYahooError(new Error("Cannot read properties of undefined\n    at foo"))).toEqual({
      kind: "unknown",
      detail: "Cannot read properties of undefined",
    });
    expect(classifyYahooError("socket hang up").kind).toBe("unavailable");
    expect(classifyYahooError(42).kind).toBe("unknown");
  });
});

describe("yahooSymbol", () => {
  it("asks Yahoo for US share classes in its dash form", () => {
    expect(yahooSymbol("BRK.B")).toBe("BRK-B");
    expect(yahooSymbol("BF.B")).toBe("BF-B");
    expect(yahooSymbol("HEI.A")).toBe("HEI-A");
    expect(yahooSymbol("BRK-B")).toBe("BRK-B");
  });

  it("never touches exchange suffixes", () => {
    for (const t of ["AUTO.L", "BP.L", "7203.T", "AIR.PA", "SHOP.TO", "ABC.V", "SAP.F", "BT-A.L", "AAPL"]) {
      expect(yahooSymbol(t)).toBe(t);
    }
  });
});

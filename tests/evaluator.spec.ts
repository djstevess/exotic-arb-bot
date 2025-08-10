import { describe, it, expect } from "vitest";
import { netEdgeBps } from "../src/routing/evaluator.js";

describe("netEdgeBps", () => {
  it("computes positive edge", () => {
    const res = netEdgeBps({
      inAmount: 100000000n,       // 1.0 with 8 decimals
      outAmountMin: 101000000n,   // 1.01 with 8 decimals
      txFeeLamports: 5000n,
      priorityFeeLamports: 0n,
      decimalsIn: 8,
      decimalsOut: 8
    });
    expect(Math.round(res.grossBps)).toBe(100); // ~+100 bps
    expect(typeof res.totalLamports).toBe("bigint");
  });
});
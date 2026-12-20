import { describe, it, expect } from "vitest";
import { differentiate, integrate } from "./engine/calculus";
describe("numerical calculus regressions", () => {
  it("preserves a linear slope under a large constant offset", () => {
    expect(differentiate((x) => x + 1e12, 0)).toBeCloseTo(1, 8);
    expect(differentiate((x) => 1e-12 * x, 0)).toBeCloseTo(1e-12, 20);
  });
  it("integrates oscillations whose first Simpson samples are zero", () => {
    expect(integrate((x) => Math.sin(4 * Math.PI * x) ** 2, 0, 1)).toBeCloseTo(0.5, 10);
    expect(integrate((x) => Math.sin(4 * Math.PI * x) ** 2, 1, 0)).toBeCloseTo(-0.5, 10);
  });
  it("rejects non-finite integrands", () =>
    expect(() => integrate(() => Infinity, 0, 1)).toThrow());
});

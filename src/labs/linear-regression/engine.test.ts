import { describe, expect, it } from "vitest";
import { QUARTET, QUARTET_IDS, STUDENTS, TRUTH } from "./data";
import {
  deviation,
  drawSample,
  errorRing,
  fit,
  predict,
  rSquared,
  residual,
  slopeSpread,
  spread,
  squaredError,
  summarise,
} from "./engine";

const best = fit(STUDENTS);
const smallest = squaredError(STUDENTS, best);

describe("the line of least squares", () => {
  it("is exact on points that lie on a line", () => {
    const line = fit([1, 2, 5].map((x) => ({ x, y: 3 - 2 * x })));
    expect(line.a).toBeCloseTo(3);
    expect(line.b).toBeCloseTo(-2);
  });

  it("is worked out by hand for the nine students: b = 301 / 60", () => {
    expect(best.b).toBeCloseTo(301 / 60, 10);
    expect(best.a).toBeCloseTo(589 / 9 - (301 / 60) * 5, 10);
  });

  it("has a smaller squared error than any line near it", () => {
    for (const da of [-1, -0.1, 0, 0.1, 1]) {
      for (const db of [-0.5, -0.05, 0, 0.05, 0.5]) {
        if (da === 0 && db === 0) continue;
        const line = { a: best.a + da, b: best.b + db };
        expect(squaredError(STUDENTS, line)).toBeGreaterThan(smallest);
      }
    }
  });

  it("goes through the point of means, and its residuals add up to zero", () => {
    const { meanX, meanY } = summarise(STUDENTS);
    expect(predict(best, meanX)).toBeCloseTo(meanY);
    expect(STUDENTS.reduce((sum, p) => sum + residual(best, p), 0)).toBeCloseTo(0);
  });

  it("calls a point above the line positive", () => {
    expect(residual({ a: 0, b: 1 }, { x: 2, y: 5 })).toBe(3);
  });
});

describe("one point's pull", () => {
  const moved = (hours: number, by: number) =>
    fit(STUDENTS.map((p) => (p.x === hours ? { ...p, y: p.y + by } : p)));

  it("is nothing on the slope for the student at the mean, who only lifts the line", () => {
    expect(moved(5, 18).b).toBeCloseTo(best.b);
    expect(moved(5, 18).a).toBeCloseTo(best.a + 2);
  });

  it("grows with the distance from the mean: (x − x̄) / Sxx per point of score", () => {
    for (const hours of [1, 5, 7, 9]) {
      expect(moved(hours, 10).b - best.b).toBeCloseTo((10 * (hours - 5)) / 60);
    }
  });
});

describe("Anscombe's four sets", () => {
  it.each(QUARTET_IDS)("%s gives the numbers printed for all four", (id) => {
    const line = fit(QUARTET[id]);
    const { n, meanX, meanY } = summarise(QUARTET[id]);
    expect(n).toBe(11);
    expect(meanX).toBe(9);
    expect(meanY.toFixed(2)).toBe("7.50");
    expect(line.a.toFixed(2)).toBe("3.00");
    expect(line.b.toFixed(2)).toBe("0.50");
    expect(rSquared(QUARTET[id]).toFixed(2)).toBe("0.67");
  });

  it("III without its outlier, and IV without its far point, are other stories", () => {
    const without = (id: "III" | "IV", x: number) => QUARTET[id].filter((p) => p.x !== x);
    expect(fit(without("III", 13)).b).toBeCloseTo(0.345, 2);
    // Every remaining x is 8: there is no slope left to speak of.
    expect(summarise(without("IV", 19)).sxx).toBe(0);
  });
});

describe("the error map", () => {
  it("draws rings of lines that are all equally bad", () => {
    for (const extra of [50, 1000, 9000]) {
      for (const line of errorRing(STUDENTS, extra, 12)) {
        expect(squaredError(STUDENTS, line)).toBeCloseTo(smallest + extra, 6);
      }
    }
  });
});

describe("one sample after another", () => {
  const xs = spread(9, 1, 9);
  const slopes = (sigma: number, at = xs) =>
    Array.from({ length: 2000 }, (_, i) => fit(drawSample(at, TRUTH, sigma, i + 1)).b);

  it("is the same sample for the same seed", () => {
    expect(drawSample(xs, TRUTH, 8, 3)).toEqual(drawSample(xs, TRUTH, 8, 3));
    expect(drawSample(xs, TRUTH, 8, 3)).not.toEqual(drawSample(xs, TRUTH, 8, 4));
  });

  it("fits slopes around the true one, spread as σ / √Sxx says", () => {
    for (const [sigma, n] of [
      [4, 9],
      [12, 5],
      [8, 40],
    ] as const) {
      const at = spread(n, 1, 9);
      const found = slopes(sigma, at);
      const expected = slopeSpread(at, sigma);
      expect(deviation(found) / expected).toBeGreaterThan(0.95);
      expect(deviation(found) / expected).toBeLessThan(1.05);
      const mean = found.reduce((sum, b) => sum + b, 0) / found.length;
      expect(Math.abs(mean - TRUTH.b)).toBeLessThan((4 * expected) / Math.sqrt(2000));
    }
  });

  it("spreads less with more students, and more with more noise", () => {
    expect(slopeSpread(spread(40, 1, 9), 8)).toBeLessThan(slopeSpread(spread(9, 1, 9), 8));
    expect(slopeSpread(xs, 12)).toBeCloseTo(3 * slopeSpread(xs, 4));
  });
});

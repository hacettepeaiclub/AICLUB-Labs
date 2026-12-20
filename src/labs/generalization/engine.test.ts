import { describe, expect, it } from "vitest";
import {
  CURVE_COUNT,
  CURVE_SEED,
  FOLD_COUNT,
  FOLD_K,
  FOLD_POINTS,
  FOLD_SEED,
  GUESS_SEED,
  MEANS,
  NOISE,
  QUESTIONS,
  SIZES,
  TEST_QUESTIONS,
} from "./data";
import {
  accuracy,
  accuracyOfRegions,
  crossValidate,
  dataset,
  everyK,
  expectedBest,
  gridPoints,
  guessAgain,
  guessers,
  oddUpTo,
  oneNeighbourLimit,
  predict,
  regions,
  type Point,
} from "./engine";

describe("neighbour voting and independent evaluation", () => {
  const training: Point[] = [
    { x: 0, y: 0, label: 1 },
    { x: 0.5, y: 0, label: 0 },
    { x: 0, y: 0.6, label: 0 },
  ];
  it("changes a prediction when the nearest example is outvoted", () => {
    expect(predict(training, 0.1, 0.1, 1)).toBe(1);
    expect(predict(training, 0.1, 0.1, 3)).toBe(0);
    expect(training.map((p) => p.label)).toEqual([1, 0, 0]);
  });
  it("distinguishes perfect self-classification from new examples", () => {
    expect(accuracy(training, training, 1)).toBe(1);
    expect(accuracy(training, [{ x: 0.1, y: 0.1, label: 0 }], 1)).toBe(0);
    expect(accuracy(training, [{ x: 0.1, y: 0.1, label: 0 }], 3)).toBe(1);
  });
  it("preserves existing examples when the sample grows", () => {
    expect(dataset(71, 64, 0.15).slice(0, 32)).toEqual(dataset(71, 32, 0.15));
    expect(dataset(10071, 32, 0.15)).not.toEqual(dataset(71, 32, 0.15));
  });
  it("noise changes labels without moving their positions", () => {
    const clean = dataset(71, 32, 0);
    const flipped = dataset(71, 32, 1);
    clean.forEach((p, i) => {
      expect(flipped[i]).toEqual({ ...p, label: 1 - p.label });
      expect(p.label).toBe(p.x * p.x + p.y * p.y < 0.48 ? 1 : 0);
    });
  });
  it("rejects empty evaluations instead of reporting a misleading score", () => {
    expect(() => accuracy(training, [], 1)).toThrow();
    expect(() => predict([], 0, 0, 1)).toThrow();
  });
});

const mean = (values: readonly number[]) => values.reduce((a, b) => a + b, 0) / values.length;
const right = (folds: ReturnType<typeof crossValidate>) =>
  folds.reduce((sum, f) => sum + f.correct, 0);

describe("every k at once", () => {
  it("agrees with the one-k classifier everywhere", () => {
    const training = dataset(CURVE_SEED, CURVE_COUNT, NOISE);
    const places = gridPoints(7);
    for (const k of oddUpTo(CURVE_COUNT)) {
      const map = regions(training, k, 7);
      places.forEach(({ x, y }, i) => expect(map[i]).toBe(predict(training, x, y, k)));
    }
  });

  it("computes the accuracy a large second sample would measure", () => {
    const training = dataset(CURVE_SEED, CURVE_COUNT, NOISE);
    const curve = everyK(training, NOISE);
    const sample = dataset(999, 8000, NOISE);
    for (const k of [1, 9, 61])
      expect(Math.abs(curve[(k - 1) / 2]!.fresh - accuracy(training, sample, k))).toBeLessThan(
        0.02,
      );
    expect(curve[4]!.training).toBe(accuracy(training, training, 9));
  });

  it("opens on a sample with the shape its section describes", () => {
    const curve = everyK(dataset(CURVE_SEED, CURVE_COUNT, NOISE), NOISE);
    const best = curve.reduce((a, b) => (b.fresh > a.fresh ? b : a));
    expect(best.k).toBe(9);
    expect(curve[0]!.training).toBe(1);
    expect(best.fresh - curve[0]!.fresh).toBeGreaterThan(0.05);
    expect(best.fresh - curve.at(-1)!.fresh).toBeGreaterThan(0.15);
  });
});

describe("more data", () => {
  it("k = 1 stops at 74.5%, twice the lowest error less its square twice", () => {
    expect(oneNeighbourLimit(NOISE)).toBeCloseTo(0.745, 12);
    expect(1 - oneNeighbourLimit(NOISE)).toBeCloseTo(2 * NOISE * (1 - NOISE), 12);
  });

  it("draws averages that a new set of samples reproduces", () => {
    SIZES.slice(0, 5).forEach((count, i) => {
      const samples = Array.from({ length: 60 }, (_, s) => dataset(50_000 + s, count, NOISE));
      for (const k of ["1", "15"] as const) {
        const scores = samples.map((s) => accuracyOfRegions(regions(s, Number(k), 12), 12, NOISE));
        expect(Math.abs(mean(scores) - MEANS[k][i]!)).toBeLessThan(0.025);
      }
    });
  });
});

describe("cross-validation", () => {
  const points = dataset(FOLD_SEED, FOLD_POINTS, NOISE);

  it("holds every point out once and never learns from it", () => {
    const folds = crossValidate(points, FOLD_COUNT, FOLD_K);
    expect(folds.flatMap((f) => f.held)).toHaveLength(FOLD_POINTS);
    expect(new Set(folds.flatMap((f) => f.held)).size).toBe(FOLD_POINTS);
    for (const { held, rest } of folds) {
      expect(held).toHaveLength(8);
      expect(rest.some((p) => held.includes(p))).toBe(false);
    }
  });

  it("opens with parts that disagree", () => {
    expect(crossValidate(points, FOLD_COUNT, FOLD_K).map((f) => f.correct)).toEqual([
      3, 7, 4, 7, 5,
    ]);
  });

  it("misses by about 14 points with one part and 8 with five, as the caption says", () => {
    const one: number[] = [];
    const all: number[] = [];
    for (let seed = 20_000; seed < 20_400; seed++) {
      const sample = dataset(seed, FOLD_POINTS, NOISE);
      const real = accuracyOfRegions(regions(sample, FOLD_K, 16), 16, NOISE);
      const folds = crossValidate(sample, FOLD_COUNT, FOLD_K);
      one.push(Math.abs(folds[0]!.correct / 8 - real));
      all.push(Math.abs(right(folds) / FOLD_POINTS - real));
    }
    expect(Math.abs(mean(one) - 0.14)).toBeLessThan(0.015);
    expect(Math.abs(mean(all) - 0.08)).toBeLessThan(0.01);
  });
});

describe("the best of many guessers", () => {
  it("keeps the guessers it has when more are added", () => {
    expect(guessers(1, 50, QUESTIONS).slice(0, 10)).toEqual(guessers(1, 10, QUESTIONS));
  });

  it("expects the best score that many crowds reach", () => {
    expect(expectedBest(1, QUESTIONS)).toBeCloseTo(QUESTIONS / 2, 12);
    for (const count of [10, 100]) {
      const bests = Array.from({ length: 800 }, (_, s) =>
        Math.max(...guessers(s + 1, count, QUESTIONS)),
      );
      expect(Math.abs(mean(bests) - expectedBest(count, QUESTIONS))).toBeLessThan(0.15);
    }
  });

  it("falls back to a half on new points", () => {
    const again = Array.from({ length: 500 }, (_, s) => guessAgain(s, TEST_QUESTIONS));
    expect(Math.abs(mean(again) / TEST_QUESTIONS - 0.5)).toBeLessThan(0.01);
  });
});

it("the crowd the last section opens with behaves as its text says", () => {
  const all = guessers(GUESS_SEED, 1000, QUESTIONS);
  const best = Math.max(...all);
  expect(best).toBe(17);
  const again = guessAgain(GUESS_SEED * 10_000 + all.indexOf(best), TEST_QUESTIONS);
  expect(Math.abs(again / TEST_QUESTIONS - 0.5)).toBeLessThan(0.03);
});

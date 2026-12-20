import { describe, expect, it } from "vitest";
import { JUMPS, KNOWN_SEED, KNOWN_STEP, MANY, MANY_SEED, STEP_SEED } from "./data";
import {
  alpha,
  corrupt,
  denoise,
  estimate,
  EVEN,
  nearest,
  noise,
  reverse,
  schedule,
  SHAPES,
  STEPS,
  TEMPLATES,
  type Prior,
} from "./engine";

const mean = (values: readonly number[]) => values.reduce((a, b) => a + b, 0) / values.length;
/** Where many starts end, as shares of the four shapes. */
const shares = (starts: readonly Float64Array[], steps: number, prior?: Prior) => {
  const ends = starts.map((start) => nearest(denoise(start, schedule(steps), prior)).shape);
  return SHAPES.map((_, id) => ends.filter((shape) => shape === id).length / starts.length);
};
const starts = (from: number, count: number) =>
  Array.from({ length: count }, (_, i) => noise(from + i));

describe("noise", () => {
  it("leaves the shape alone at step 0 and repeats for a seed", () => {
    expect(corrupt(TEMPLATES[0]!, 0, 7)).toEqual(TEMPLATES[0]);
    expect(noise(7)).toEqual(noise(7));
    expect(noise(8)).not.toEqual(noise(7));
    expect(alpha(STEPS)).toBeCloseTo(0.0001, 10);
  });
});

describe("the exact denoiser", () => {
  it("is Bayes' rule over the known shapes, written out in full", () => {
    const t = 52;
    const sample = corrupt(TEMPLATES[2]!, t, 7);
    const prior = [0.4, 0.3, 0.2, 0.1];
    const a = alpha(t);
    const log = prior.map(
      (p, id) =>
        Math.log(p) -
        sample.reduce((sum, v, i) => sum + (v - Math.sqrt(a) * TEMPLATES[id]![i]!) ** 2, 0) /
          (2 * (1 - a)),
    );
    const raw = log.map((v) => Math.exp(v - Math.max(...log)));
    const total = raw.reduce((x, y) => x + y, 0);
    const { weights, clean } = estimate(sample, t, prior);
    raw.forEach((v, id) => expect(weights[id]).toBeCloseTo(v / total, 10));
    const pixel = weights.reduce((sum, w, id) => sum + w * TEMPLATES[id]![100]!, 0);
    expect(clean[100]).toBeCloseTo(pixel, 12);
  });

  it("averages above 90% certainty up to step 50, and is near even at 60", () => {
    SHAPES.forEach((_, id) => {
      const certainty = (t: number) =>
        mean(
          Array.from(
            { length: 200 },
            (_, s) => estimate(corrupt(TEMPLATES[id]!, t, 100 + s), t).weights[id]!,
          ),
        );
      for (const t of [30, 45, 50]) expect(certainty(t)).toBeGreaterThan(0.9);
      expect(Math.abs(certainty(60) - 0.25)).toBeLessThan(0.03);
    });
  });

  it("needs something to know", () => {
    expect(() => estimate(noise(1), 30, [0, 0, 0, 0])).toThrow();
  });
});

describe("the way back", () => {
  it("visits equal jumps from the start to 0", () => {
    expect(schedule(3)).toEqual([60, 40, 20, 0]);
    for (const count of JUMPS) expect(new Set(schedule(count)).size).toBe(count + 1);
  });

  it("gives the average of the likely shapes in one step, never a shape", () => {
    for (const start of starts(5000, 60)) {
      const end = denoise(start, schedule(1));
      expect(end).toEqual(estimate(start, STEPS).clean);
      expect(nearest(end).match).toBeLessThan(0.8);
    }
  });

  it("gives one exact shape in many steps", () => {
    for (const start of starts(5000, 60))
      expect(nearest(denoise(start, schedule(60))).match).toBeCloseTo(1, 6);
  });

  it("opens on a start that reaches the same shape in 2 steps and in 60", () => {
    for (const count of JUMPS.slice(1))
      expect(SHAPES[nearest(denoise(noise(STEP_SEED), schedule(count))).shape]).toBe("cross");
  });

  it("does not read the original: without the ring, the diamond comes back", () => {
    for (const t of [5, KNOWN_STEP]) {
      const sample = corrupt(TEMPLATES[0]!, t, KNOWN_SEED);
      const before = sample.slice();
      expect(nearest(denoise(sample, schedule(t, t), EVEN)).shape).toBe(0);
      expect(SHAPES[nearest(denoise(sample, schedule(t, t), [0, 1, 1, 1])).shape]).toBe("diamond");
      expect(sample).toEqual(before);
    }
  });

  it("returns a copy when there is no step to take", () => {
    const sample = noise(3);
    expect(reverse(sample, 0, 0)).toEqual(sample);
    expect(reverse(sample, 0, 0)).not.toBe(sample);
  });
});

describe("many starts", () => {
  const many = starts(9000, 600);

  it("end in the proportions of the data when the steps are small", () => {
    for (const share of [0.25, 0.75]) {
      const rest = (1 - share) / 3;
      const [ring] = shares(many, 60, [share, rest, rest, rest]);
      expect(Math.abs(ring! - share)).toBeLessThan(0.06);
    }
  });

  it("end mostly at the ring or the diamond with two steps", () => {
    const [ring, cross, diamond, bars] = shares(many, 2);
    expect(ring! + diamond!).toBeGreaterThan(0.85);
    expect(cross! + bars!).toBeLessThan(0.15);
    // The two shapes with the fewest pixels that differ from the average.
    const average = TEMPLATES[0]!.map((_, i) => mean(TEMPLATES.map((shape) => shape[i]!)));
    const far = TEMPLATES.map((shape) => mean([...shape].map((v, i) => (v - average[i]!) ** 2)));
    expect(Math.max(far[0]!, far[2]!)).toBeLessThan(Math.min(far[1]!, far[3]!));
  });

  it("open with a crowd close to what its figures expect", () => {
    const crowd = starts(MANY_SEED * 1000, MANY);
    for (const share of [0.25, 0.75]) {
      const rest = (1 - share) / 3;
      const [ring] = shares(crowd, 60, [share, rest, rest, rest]);
      expect(Math.abs(ring! - share) * MANY).toBeLessThanOrEqual(2);
    }
  });
});

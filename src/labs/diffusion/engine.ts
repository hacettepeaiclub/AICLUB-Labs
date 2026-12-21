import { createRng } from "@/lib/random";

export const SIZE = 16;
export const STEPS = 60;
export const SHAPES = ["ring", "cross", "diamond", "bars"] as const;
export function template(shape: number): Float64Array {
  return Float64Array.from({ length: SIZE * SIZE }, (_, i) => {
    const x = (i % SIZE) - 7.5,
      y = Math.floor(i / SIZE) - 7.5;
    const r = Math.hypot(x, y);
    const on =
      shape === 0
        ? r > 3 && r < 5
        : shape === 1
          ? Math.abs(x) < 1.5 || Math.abs(y) < 1.5
          : shape === 2
            ? Math.abs(x) + Math.abs(y) < 6
            : Math.abs(x) > 2 && Math.abs(x) < 5;
    return on ? 1 : -1;
  });
}
export const TEMPLATES = SHAPES.map((_, i) => template(i));
/** Cumulative signal fraction; starts clean, ends near (not exactly at) zero. */
export const alpha = (t: number): number =>
  Math.cos((t / STEPS) * Math.acos(Math.sqrt(0.0001))) ** 2;
export function noise(seed: number): Float64Array {
  const rng = createRng(seed);
  return Float64Array.from(
    { length: SIZE * SIZE },
    () => Math.sqrt(-2 * Math.log(Math.max(rng(), 1e-12))) * Math.cos(2 * Math.PI * rng()),
  );
}
export function corrupt(clean: ArrayLike<number>, t: number, seed: number): Float64Array {
  const a = alpha(t),
    z = noise(seed);
  return Float64Array.from(clean, (v, i) => Math.sqrt(a) * v + Math.sqrt(1 - a) * z[i]!);
}

/** How often each shape occurs in what the model knows; 0 is a shape it has never seen. */
export type Prior = readonly number[];
export const EVEN: Prior = [1, 1, 1, 1];

export interface Estimate {
  /** The average of the known shapes, each counted by its probability. */
  clean: Float64Array;
  /** The probability of each shape, in the order of SHAPES. */
  weights: number[];
}

/**
 * The exact posterior over the known shapes under Gaussian noise, and its mean.
 * This is computed, not learned: an analytical stand-in for a trained network.
 */
export function estimate(sample: Float64Array, t: number, prior: Prior = EVEN): Estimate {
  if (!prior.some((p) => p > 0)) throw new Error("At least one shape must be known");
  const a = alpha(t);
  const scale = Math.sqrt(a) / Math.max(1 - a, 1e-10);
  // Every shape has pixels of ±1 and so the same length: of the squared
  // distance to a sample, only the product with the shape is its own.
  const logits = prior.map((p, id) => {
    if (p <= 0) return -Infinity;
    const shape = TEMPLATES[id]!;
    let product = 0;
    for (let i = 0; i < sample.length; i++) product += sample[i]! * shape[i]!;
    return Math.log(p) + scale * product;
  });
  const max = Math.max(...logits);
  const raw = logits.map((v) => Math.exp(v - max));
  const total = raw.reduce((x, y) => x + y, 0);
  const weights = raw.map((v) => v / total);
  const clean = new Float64Array(sample.length);
  weights.forEach((w, id) => {
    if (w > 0) for (let i = 0; i < clean.length; i++) clean[i]! += w * TEMPLATES[id]![i]!;
  });
  return { clean, weights };
}

/**
 * Deterministic DDIM update (eta = 0) from step `t` to any lower step `to`.
 * It receives no original shape and no original noise: only the sample.
 */
export function reverse(sample: Float64Array, t: number, to: number, prior?: Prior): Float64Array {
  if (t <= 0 || to >= t) return sample.slice();
  const now = alpha(t);
  const next = alpha(to);
  const { clean } = estimate(sample, t, prior);
  // The page takes 2,400 of these steps when it opens, 256 pixels each, so the
  // factors that are the same for every pixel are worked out once.
  const signalNow = Math.sqrt(now);
  const noiseNow = Math.sqrt(1 - now);
  const signalNext = Math.sqrt(next);
  const noiseNext = Math.sqrt(1 - next);
  const out = new Float64Array(sample.length);
  for (let i = 0; i < out.length; i++) {
    const epsilon = (sample[i]! - signalNow * clean[i]!) / noiseNow;
    out[i] = signalNext * clean[i]! + noiseNext * epsilon;
  }
  return out;
}

/** The steps visited on the way from `from` to 0 in `count` equal jumps. */
export const schedule = (count: number, from = STEPS): number[] =>
  Array.from({ length: count + 1 }, (_, i) => Math.round(from * (1 - i / count)));

/** Follow a schedule to its end. */
export function denoise(sample: Float64Array, stops: readonly number[], prior?: Prior) {
  let current = sample;
  for (let i = 0; i + 1 < stops.length; i++)
    current = reverse(current, stops[i]!, stops[i + 1]!, prior);
  return current;
}

/** The known shape an image is closest to, and how close: 1 is that shape exactly. */
export function nearest(image: ArrayLike<number>): { shape: number; match: number } {
  let shape = 0;
  let match = -Infinity;
  TEMPLATES.forEach((pixels, id) => {
    let product = 0;
    for (let i = 0; i < pixels.length; i++) product += pixels[i]! * image[i]!;
    if (product / pixels.length > match) {
      match = product / pixels.length;
      shape = id;
    }
  });
  return { shape, match };
}

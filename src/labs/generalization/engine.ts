import { createRng } from "@/lib/random";

export interface Point {
  x: number;
  y: number;
  label: 0 | 1;
}

/** Three independent, deterministic streams. Dataset parameters never depend on k. */
export function dataset(seed: number, count: number, noise: number): Point[] {
  const random = createRng(seed);
  return Array.from({ length: count }, () => {
    const x = random() * 2 - 1;
    const y = random() * 2 - 1;
    const truth = truthAt(x, y);
    const label = random() < noise ? 1 - truth : truth;
    return { x, y, label: label as 0 | 1 };
  });
}

/** Odd k prevents vote ties. Exact distance ties retain original input order. */
export function predict(training: readonly Point[], x: number, y: number, k: number): 0 | 1 {
  if (!training.length) throw new Error("Training data is required");
  const neighbours = training
    .map((p, index) => ({ p, index, d: (x - p.x) ** 2 + (y - p.y) ** 2 }))
    .sort((a, b) => a.d - b.d || a.index - b.index)
    .slice(0, Math.min(training.length, Math.max(1, Math.floor(k))));
  return neighbours.reduce((sum, n) => sum + n.p.label, 0) > neighbours.length / 2 ? 1 : 0;
}

export function accuracy(
  training: readonly Point[],
  evaluation: readonly Point[],
  k: number,
): number {
  if (!evaluation.length) throw new Error("Evaluation data is required");
  return (
    evaluation.filter((p) => predict(training, p.x, p.y, k) === p.label).length / evaluation.length
  );
}

/** The circle the labels come from, before any of them is flipped. */
export const truthAt = (x: number, y: number): 0 | 1 => (x * x + y * y < 0.48 ? 1 : 0);

/** Odd k from 1 up to `most`: every k the lab lets anyone choose. */
export const oddUpTo = (most: number): number[] =>
  Array.from({ length: Math.ceil(most / 2) }, (_, i) => 2 * i + 1);

/** Centres of a `size` × `size` grid over the square, row by row from the top. */
export function gridPoints(size: number): { x: number; y: number }[] {
  return Array.from({ length: size * size }, (_, i) => ({
    x: ((i % size) + 0.5) * (2 / size) - 1,
    y: 1 - (Math.floor(i / size) + 0.5) * (2 / size),
  }));
}

/**
 * What `predict` answers at one place for every odd k at once.
 *
 * The neighbours are sorted once and the votes added up as k grows. Distance
 * and label share one number so that the sort is a plain numeric one: the
 * label is its last bit, far below any difference between two distances.
 */
export function predictEveryK(
  training: readonly Point[],
  x: number,
  y: number,
  scratch = new Float64Array(training.length),
): Uint8Array {
  for (let i = 0; i < training.length; i++) {
    const p = training[i]!;
    const d = (x - p.x) ** 2 + (y - p.y) ** 2;
    scratch[i] = Math.floor(d * 2 ** 45) * 2 + p.label;
  }
  scratch.sort();
  const out = new Uint8Array(Math.ceil(training.length / 2));
  let votes = 0;
  for (let i = 0; i < training.length; i++) {
    votes += scratch[i]! % 2;
    if (i % 2 === 0) out[i / 2] = votes * 2 > i + 1 ? 1 : 0;
  }
  return out;
}

/**
 * Accuracy on points nobody has drawn yet, without drawing them.
 *
 * `agreement` is the share of the square where the prediction is the circle's
 * own answer. A label there is flipped with probability `noise`, so the
 * prediction matches it 1 − noise of the time, and `noise` of the time where
 * the prediction is wrong about the circle.
 */
export const freshAccuracy = (agreement: number, noise: number): number =>
  agreement * (1 - noise) + (1 - agreement) * noise;

export interface CurvePoint {
  k: number;
  training: number;
  fresh: number;
}

/** Training accuracy and accuracy on new points, for every odd k. */
export function everyK(training: readonly Point[], noise: number, size = 48): CurvePoint[] {
  const scratch = new Float64Array(training.length);
  const ks = oddUpTo(training.length);
  const own = ks.map(() => 0);
  const agreed = ks.map(() => 0);
  for (const p of training)
    predictEveryK(training, p.x, p.y, scratch).forEach((v, i) => {
      if (v === p.label) own[i]!++;
    });
  for (const { x, y } of gridPoints(size)) {
    const truth = truthAt(x, y);
    predictEveryK(training, x, y, scratch).forEach((v, i) => {
      if (v === truth) agreed[i]!++;
    });
  }
  return ks.map((k, i) => ({
    k,
    training: own[i]! / training.length,
    fresh: freshAccuracy(agreed[i]! / size ** 2, noise),
  }));
}

/** The predicted class at every place of a `size` × `size` grid. */
export function regions(training: readonly Point[], k: number, size: number): Uint8Array {
  const scratch = new Float64Array(training.length);
  return Uint8Array.from(
    gridPoints(size),
    ({ x, y }) => predictEveryK(training, x, y, scratch)[(k - 1) / 2]!,
  );
}

/** Accuracy on new points of a map that `regions` made. */
export function accuracyOfRegions(map: Uint8Array, size: number, noise: number): number {
  const right = gridPoints(size).filter(({ x, y }, i) => map[i] === truthAt(x, y)).length;
  return freshAccuracy(right / map.length, noise);
}

/**
 * Where k = 1 ends up with endless data. The nearest neighbour is then in the
 * same place, so the prediction is right when neither label is flipped, or
 * when both are. Cover and Hart's bound for two classes, met exactly.
 */
export const oneNeighbourLimit = (noise: number): number => (1 - noise) ** 2 + noise ** 2;

export interface Fold {
  held: readonly Point[];
  rest: readonly Point[];
  correct: number;
}

/**
 * k-fold cross-validation. The points are independent draws, so taking every
 * `folds`-th one is as random a split as a shuffle would be.
 */
export function crossValidate(points: readonly Point[], folds: number, k: number): Fold[] {
  return Array.from({ length: folds }, (_, f) => {
    const held = points.filter((_, i) => i % folds === f);
    const rest = points.filter((_, i) => i % folds !== f);
    const correct = held.filter((p) => predict(rest, p.x, p.y, k) === p.label).length;
    return { held, rest, correct };
  });
}

/** One guesser: how many of `questions` coin flips came out right. */
const guess = (random: () => number, questions: number): number => {
  let right = 0;
  for (let i = 0; i < questions; i++) if (random() < 0.5) right++;
  return right;
};

/** Scores of `count` guessers. Raising `count` keeps the ones already there. */
export function guessers(seed: number, count: number, questions: number): number[] {
  const random = createRng(seed);
  return Array.from({ length: count }, () => guess(random, questions));
}

/** The same guesser on questions that had no part in choosing it. */
export const guessAgain = (seed: number, questions: number): number =>
  guess(createRng(seed), questions);

/** Expected best score of `count` guessers: the sum over s of P(best > s). */
export function expectedBest(count: number, questions: number): number {
  let density = 0.5 ** questions;
  let below = 0;
  let total = 0;
  for (let s = 0; s < questions; s++) {
    below += density;
    total += 1 - below ** count;
    density *= (questions - s) / (s + 1);
  }
  return total;
}

import { createRng } from "@/lib/random";

/**
 * Simple linear regression, fitted by least squares.
 *
 * Notation, as in the statistics books the lab cites: a line is ŷ = a + b·x,
 * a residual is e = y − ŷ (what was observed minus what the line says), and
 * the line of least squares is the one with the smallest Σe².
 */

export interface Point {
  readonly x: number;
  readonly y: number;
}

/** ŷ = a + b·x: `a` is the intercept, `b` the slope. */
export interface Line {
  readonly a: number;
  readonly b: number;
}

export const predict = (line: Line, x: number): number => line.a + line.b * x;

/** Positive above the line, negative below it. */
export const residual = (line: Line, p: Point): number => p.y - predict(line, p.x);

/** The sum of the squared residuals: the number a fit makes small. */
export const squaredError = (points: readonly Point[], line: Line): number =>
  points.reduce((sum, p) => sum + residual(line, p) ** 2, 0);

export interface Summary {
  readonly n: number;
  readonly meanX: number;
  readonly meanY: number;
  /** Σ(x − x̄)² */
  readonly sxx: number;
  /** Σ(x − x̄)(y − ȳ) */
  readonly sxy: number;
  /** Σ(y − ȳ)² */
  readonly syy: number;
}

export function summarise(points: readonly Point[]): Summary {
  const n = points.length;
  const meanX = points.reduce((sum, p) => sum + p.x, 0) / n;
  const meanY = points.reduce((sum, p) => sum + p.y, 0) / n;
  let sxx = 0;
  let sxy = 0;
  let syy = 0;
  for (const p of points) {
    sxx += (p.x - meanX) ** 2;
    sxy += (p.x - meanX) * (p.y - meanY);
    syy += (p.y - meanY) ** 2;
  }
  return { n, meanX, meanY, sxx, sxy, syy };
}

/** The line of least squares: b = Sxy / Sxx, and through the point of means. */
export function fit(points: readonly Point[]): Line {
  const { meanX, meanY, sxx, sxy } = summarise(points);
  const b = sxy / sxx;
  return { a: meanY - b * meanX, b };
}

/** The share of y's variation that the fitted line accounts for. */
export const rSquared = (points: readonly Point[]): number =>
  1 - squaredError(points, fit(points)) / summarise(points).syy;

/**
 * Every line whose squared error is `extra` above the smallest, as a closed
 * ring of lines.
 *
 * The squared error is a quadratic in (a, b), so the ring is an ellipse. With
 * u = √n·(Δa + x̄·Δb) and v = √Sxx·Δb the extra error is exactly u² + v², a
 * circle, and the ring is that circle mapped back.
 */
export function errorRing(points: readonly Point[], extra: number, steps = 72): Line[] {
  const { n, meanX, sxx } = summarise(points);
  const best = fit(points);
  const r = Math.sqrt(extra);
  return Array.from({ length: steps }, (_, i) => {
    const angle = (i / steps) * 2 * Math.PI;
    const db = (r * Math.cos(angle)) / Math.sqrt(sxx);
    const da = (r * Math.sin(angle)) / Math.sqrt(n) - meanX * db;
    return { a: best.a + da, b: best.b + db };
  });
}

/** One draw from the standard normal distribution (Box–Muller). */
function normal(rng: () => number): number {
  return Math.sqrt(-2 * Math.log(1 - rng())) * Math.cos(2 * Math.PI * rng());
}

/** `n` values of x, evenly spread over [from, to]. */
export const spread = (n: number, from: number, to: number): number[] =>
  Array.from({ length: n }, (_, i) => from + ((to - from) * i) / (n - 1));

/**
 * A sample from the model the books start from: y = α + β·x + ε, where ε is
 * normal with mean 0 and standard deviation `sigma`, drawn anew for each x.
 */
export function drawSample(
  xs: readonly number[],
  truth: Line,
  sigma: number,
  seed: number,
): Point[] {
  const rng = createRng(seed * 7919);
  return xs.map((x) => ({ x, y: predict(truth, x) + sigma * normal(rng) }));
}

/** How far fitted slopes spread from sample to sample: σ / √Sxx. */
export function slopeSpread(xs: readonly number[], sigma: number): number {
  const mean = xs.reduce((sum, x) => sum + x, 0) / xs.length;
  return sigma / Math.sqrt(xs.reduce((sum, x) => sum + (x - mean) ** 2, 0));
}

/** The standard deviation of a list, dividing by n − 1. */
export function deviation(values: readonly number[]): number {
  const mean = values.reduce((sum, v) => sum + v, 0) / values.length;
  return Math.sqrt(values.reduce((sum, v) => sum + (v - mean) ** 2, 0) / (values.length - 1));
}

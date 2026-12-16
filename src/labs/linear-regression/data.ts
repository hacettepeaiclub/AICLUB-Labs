import type { Line, Point } from "./engine";

/**
 * Nine students: hours studied in a week, and their exam score. Made up.
 *
 * The hours are 1 to 9 so that one student sits exactly on the mean (5). That
 * student's score cannot change the slope at all, which section 2 shows.
 */
export const STUDENTS: readonly Point[] = [48, 45, 60, 57, 70, 64, 82, 75, 88].map((y, i) => ({
  x: i + 1,
  y,
}));

/** Where the visitor's own line starts: flat, so there is something to fix. */
export const START_LINE: Line = { a: 50, b: 0 };

/** The rule behind section 4's samples: score = 30 + 4 × hours, plus chance. */
export const TRUTH: Line = { a: 30, b: 4 };

export const QUARTET_IDS = ["I", "II", "III", "IV"] as const;
export type QuartetId = (typeof QUARTET_IDS)[number];

const pairs = (xs: readonly number[], ys: readonly number[]): Point[] =>
  xs.map((x, i) => ({ x, y: ys[i]! }));
const X = [10, 8, 13, 9, 11, 14, 6, 4, 12, 7, 5];

/** Anscombe (1973), "Graphs in Statistical Analysis": four sets of eleven. */
export const QUARTET: Readonly<Record<QuartetId, readonly Point[]>> = {
  I: pairs(X, [8.04, 6.95, 7.58, 8.81, 8.33, 9.96, 7.24, 4.26, 10.84, 4.82, 5.68]),
  II: pairs(X, [9.14, 8.14, 8.74, 8.77, 9.26, 8.1, 6.13, 3.1, 9.13, 7.26, 4.74]),
  III: pairs(X, [7.46, 6.77, 12.74, 7.11, 7.81, 8.84, 6.08, 5.39, 8.15, 6.42, 5.73]),
  IV: pairs(
    [8, 8, 8, 8, 8, 8, 8, 19, 8, 8, 8],
    [6.58, 5.76, 7.71, 8.84, 8.47, 7.04, 5.25, 12.5, 5.56, 7.91, 6.89],
  ),
};

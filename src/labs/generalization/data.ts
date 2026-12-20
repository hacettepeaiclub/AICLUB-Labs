/** The chance that a label is flipped, in every section after the first. */
export const NOISE = 0.15;
/** Cells along one side of a map. */
export const MAP_SIZE = 32;

/** Section 2. With this sample the best k is 9, and both ends are far below it. */
export const CURVE_COUNT = 96;
export const CURVE_SEED = 4;

/** Section 3: sample sizes, and the mean accuracy on new points at each. */
export const SIZES = [16, 32, 64, 128, 256, 512, 1024];
/** A sample that stays near the averages, with islands to see from the start. */
export const DATA_SEED = 52;
/**
 * Averages over many samples, too slow to make in the page. The test makes
 * them again, with fewer samples, and compares.
 */
export const MEANS = {
  "1": [0.647, 0.681, 0.701, 0.713, 0.72, 0.725, 0.731],
  "15": [0.536, 0.569, 0.675, 0.76, 0.796, 0.814, 0.826],
} as const;

/** Section 4. With this sample the five scores run from 3 to 7 out of 8. */
export const FOLD_POINTS = 40;
export const FOLD_COUNT = 5;
export const FOLD_SEED = 163;
export const FOLD_K = 5;

/** Section 5: how many models guess, at how many points. */
export const GUESSERS = [1, 2, 5, 10, 20, 50, 100, 200, 500, 1000];
export const QUESTIONS = 20;
export const TEST_QUESTIONS = 200;
// Opens near what is expected: the best of 1,000 has 17, and half on new points.
export const GUESS_SEED = 111;

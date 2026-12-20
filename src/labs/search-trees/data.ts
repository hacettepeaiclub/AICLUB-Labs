import { createRng, shuffle } from "@/lib/random";

/** Section 1: the tree a visitor starts from, in arrival order. */
export const START = [52, 27, 74, 13, 38, 61, 89, 33, 66];
/** Past this the nodes are too close together to read on a phone. */
export const MOST_KEYS = 15;

/** Sections 2 and 5: the same fifteen keys in three orders. */
export const SORTED = Array.from({ length: 15 }, (_, i) => i + 1);
export const MIDDLE_FIRST = [8, 4, 12, 2, 6, 10, 14, 1, 3, 5, 7, 9, 11, 13, 15];
export const shuffled = (seed: number): number[] => shuffle(createRng(seed), SORTED);

/** Section 4: the line to straighten, and the fewest rotations that do it. */
export const LINE = [1, 2, 3, 4, 5, 6, 7];
export const FEWEST_TURNS = 4;
/** A shuffle to open with: height 7 and a mean of 4.0, where 4.1 is expected. */
export const FIRST_SHUFFLE = 4;

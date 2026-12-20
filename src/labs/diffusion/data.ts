/** Section 1. */
export const NOISE_SEED = 7;
/** Enough noise to notice, and the shape still easy to tell. */
export const NOISE_STEP = 15;

/** Section 2: into how many jumps the way back is cut. */
export const JUMPS = [1, 2, 3, 5, 10, 20, 60];
/** A start that ends at the cross whether it takes two steps or sixty. */
export const STEP_SEED = 4;

/** Section 3: the ring is still plain to see under this much noise. */
export const KNOWN_STEP = 20;
export const KNOWN_SEED = 7;

/** Section 4. */
export const MANY = 40;
export const COLUMNS = 8;
/** Few enough steps to spoil the proportions, enough to give sharp shapes. */
export const FEW = 2;
export const MANY_SEED = 1;

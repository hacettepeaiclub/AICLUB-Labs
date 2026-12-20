import type { LabEntry } from "./types";
import { findLab } from "./registry";

/**
 * Short routes through the collection, for someone who does not know where to
 * start.
 *
 * The collection has one reading order (`LAB_ORDER`), and it is some twenty
 * labs long. A path is a handful of them that build on each other: each lab uses
 * what the one before it showed. Their names and descriptions are in the
 * shell dictionary (`home.paths.items`).
 *
 * ## How a lab knows it was opened from a path
 *
 * The link says so, in the router's state, the way every link to a lab says
 * where it is (`fromState`). So a path lasts exactly as long as it is being
 * followed: opening a lab any other way leaves it, and nothing is stored.
 * Which labs a visitor has opened is already remembered (`visits.ts`), and
 * that is all the home page needs to say "continue".
 */
export const LEARNING_PATHS = [
  {
    id: "ai",
    labs: [
      "generalization",
      "multilayer-perceptrons",
      // The error as a valley, and then the walk down it.
      "linear-regression",
      "gradient-descent",
      "backpropagation",
      "convolution",
    ],
  },
  { id: "language", labs: ["tokenization", "word-embeddings", "attention", "language-model"] },
  {
    id: "algorithms",
    // Hashing before the tables built on it; then the order a table loses and
    // a tree keeps, and trees before graphs.
    labs: ["sorting", "cryptographic-hashing", "hash-tables", "search-trees", "graph-search"],
  },
] as const satisfies readonly { id: string; labs: readonly string[] }[];

export type LearningPath = (typeof LEARNING_PATHS)[number];
export type PathId = LearningPath["id"];

/** The path's labs, in order. */
export const pathLabs = (path: LearningPath): LabEntry[] =>
  path.labs.map((slug) => findLab(slug)).filter((lab) => lab !== undefined);

export const pathMinutes = (path: LearningPath): number =>
  pathLabs(path).reduce((sum, lab) => sum + lab.meta.minutes, 0);

/** Where to enter a path: its first lab not opened yet, or its first once all are. */
export const pathEntry = (path: LearningPath, visited: ReadonlySet<string>): string =>
  path.labs.find((slug) => !visited.has(slug)) ?? path.labs[0];

/** The router state a link to a lab carries when it is a step of a path. */
export const pathState = (id: PathId) => ({ from: "path" as const, path: id });

export interface PathStep {
  path: LearningPath;
  /** This lab's place in the path, from 0. */
  index: number;
  /** The lab after it, or undefined at the end. */
  next: LabEntry | undefined;
}

/** The path `slug` was opened from, read off the router's state, if any. */
export function pathStep(state: unknown, slug: string): PathStep | null {
  const id = (state as { path?: unknown } | null)?.path;
  const path = LEARNING_PATHS.find((candidate) => candidate.id === id);
  if (!path) return null;
  const labs: readonly string[] = path.labs;
  const index = labs.indexOf(slug);
  if (index === -1) return null;
  const next = labs[index + 1];
  return { path, index, next: next === undefined ? undefined : findLab(next) };
}

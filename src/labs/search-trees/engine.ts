/**
 * Binary search trees: pure functions, no drawing.
 *
 * Trees are immutable. Every operation returns a new tree that shares what it
 * did not touch, so a stage can keep "before" beside "after" for free.
 *
 * **Height** is counted in nodes: the number on the longest path from the root
 * down, which is also the most comparisons a search can make. Some books count
 * the edges instead and get one less.
 */

export interface Node {
  readonly key: number;
  readonly left: Tree;
  readonly right: Tree;
}
export type Tree = Node | null;

const node = (key: number, left: Tree, right: Tree): Node => ({ key, left, right });

// ------------------------------------------------------- building, asking --

/** Add a key where a search for it would have ended. A key already there changes nothing. */
export function insert(tree: Tree, key: number): Node {
  if (!tree) return node(key, null, null);
  if (key < tree.key) return node(tree.key, insert(tree.left, key), tree.right);
  if (key > tree.key) return node(tree.key, tree.left, insert(tree.right, key));
  return tree;
}

/** Keys in the order they arrive. */
export const build = (keys: readonly number[]): Tree => keys.reduce<Tree>(insert, null);

export const height = (tree: Tree): number =>
  tree ? 1 + Math.max(height(tree.left), height(tree.right)) : 0;

export const inOrder = (tree: Tree): number[] =>
  tree ? [...inOrder(tree.left), tree.key, ...inOrder(tree.right)] : [];

export interface Search {
  /** The keys compared with, from the root down. Its length is the cost. */
  readonly path: readonly number[];
  readonly found: boolean;
}

export function search(tree: Tree, key: number): Search {
  const path: number[] = [];
  for (let at = tree; at; at = key < at.key ? at.left : at.right) {
    path.push(at.key);
    if (at.key === key) return { path, found: true };
  }
  return { path, found: false };
}

export interface Placed {
  readonly key: number;
  /** 0 for the root. Finding the key takes `depth + 1` comparisons. */
  readonly depth: number;
  readonly parent: number | null;
}

/** Every node with its depth and its parent, from left to right. */
export function places(tree: Tree, depth = 0, parent: number | null = null): Placed[] {
  if (!tree) return [];
  return [
    ...places(tree.left, depth + 1, tree.key),
    { key: tree.key, depth, parent },
    ...places(tree.right, depth + 1, tree.key),
  ];
}

/** Mean comparisons to find a key that is in the tree, every key equally likely. */
export function meanComparisons(tree: Tree): number {
  const all = places(tree);
  return all.length ? all.reduce((sum, p) => sum + p.depth + 1, 0) / all.length : 0;
}

// --------------------------------------------------------------- rotation --

/**
 * Lift `key` into its parent's place: one rotation. The parent becomes its
 * child, and the subtree between the two changes sides. Read from left to
 * right the keys are unchanged. The root has no parent and stays where it is.
 */
export function lift(tree: Tree, key: number): Tree {
  if (!tree || tree.key === key) return tree;
  if (key < tree.key) {
    if (tree.left?.key !== key) return node(tree.key, lift(tree.left, key), tree.right);
    return rotateRight(tree, tree.left);
  }
  if (tree.right?.key !== key) return node(tree.key, tree.left, lift(tree.right, key));
  return rotateLeft(tree, tree.right);
}

const rotateRight = (top: Node, left: Node): Node =>
  node(left.key, left.left, node(top.key, left.right, top.right));
const rotateLeft = (top: Node, right: Node): Node =>
  node(right.key, node(top.key, top.left, right.left), right.right);

// -------------------------------------------------------------------- AVL --

/** One repair: the node whose sides differed by two, and the rotations it took. */
export interface Repair {
  readonly at: number;
  /** One, or two when the tall subtree leans inwards. */
  readonly rotations: 1 | 2;
}

/** How much taller the left side is than the right. */
export const lean = (tree: Node): number => height(tree.left) - height(tree.right);

/**
 * Insert, then repair on the way back up: wherever the two sides of a node
 * differ in height by two, rotate (Adelson-Velsky and Landis, 1962). One
 * insertion needs at most one repair.
 */
export function insertBalanced(tree: Tree, key: number): { tree: Node; repair: Repair | null } {
  if (!tree) return { tree: node(key, null, null), repair: null };
  if (key === tree.key) return { tree, repair: null };
  const goesLeft = key < tree.key;
  const below = insertBalanced(goesLeft ? tree.left : tree.right, key);
  const next = goesLeft
    ? node(tree.key, below.tree, tree.right)
    : node(tree.key, tree.left, below.tree);
  if (Math.abs(lean(next)) < 2) return { tree: next, repair: below.repair };

  // `below` is the tall side. If it leans the other way, straighten it first.
  const inwards = goesLeft ? lean(below.tree) < 0 : lean(below.tree) > 0;
  const inner = goesLeft ? below.tree.right : below.tree.left;
  const straight =
    inwards && inner
      ? goesLeft
        ? rotateLeft(below.tree, inner)
        : rotateRight(below.tree, inner)
      : below.tree;
  return {
    tree: goesLeft ? rotateRight(next, straight) : rotateLeft(next, straight),
    repair: { at: tree.key, rotations: inwards ? 2 : 1 },
  };
}

export interface BalancedBuild {
  readonly tree: Tree;
  readonly rotations: number;
  /** What the last key needed. */
  readonly repair: Repair | null;
}

export function buildBalanced(keys: readonly number[]): BalancedBuild {
  let tree: Tree = null;
  let rotations = 0;
  let repair: Repair | null = null;
  for (const key of keys) {
    ({ tree, repair } = insertBalanced(tree, key));
    rotations += repair?.rotations ?? 0;
  }
  return { tree, rotations, repair };
}

/**
 * The tallest an AVL tree of n keys can be. The sparsest tree of height h is a
 * root over the sparsest of heights h − 1 and h − 2, so its size is
 * N(h) = N(h − 1) + N(h − 2) + 1 (the paper's Lemma 1).
 */
export function tallestBalanced(n: number): number {
  let [shorter, size, h] = [0, 1, 1];
  if (n < 1) return 0;
  while (size + shorter + 1 <= n) {
    [shorter, size] = [size, size + shorter + 1];
    h++;
  }
  return h;
}

// ------------------------------------------------------------------- cost --

/** The least height n keys fit in. */
export const leastHeight = (n: number): number => Math.ceil(Math.log2(n + 1));

/** Mean comparisons when the keys arrived sorted: the tree is a list. */
export const sortedMean = (n: number): number => (n + 1) / 2;

/** Mean comparisons in the flattest possible tree: every level full but the last. */
export function flattestMean(n: number): number {
  let total = 0;
  for (let left = n, level = 1, width = 1; left > 0; level++, width *= 2) {
    const here = Math.min(left, width);
    total += here * level;
    left -= here;
  }
  return n ? total / n : 0;
}

/**
 * Expected mean comparisons when every arrival order is equally likely:
 * 2(1 + 1/n)H(n) − 3 (Hibbard, 1962).
 */
export function randomMean(n: number): number {
  let harmonic = 0;
  for (let i = 1; i <= n; i++) harmonic += 1 / i;
  return n ? 2 * (1 + 1 / n) * harmonic - 3 : 0;
}

/**
 * Mean comparisons of the tree an arrival order builds, for large n: the same
 * insertions as `build`, in flat arrays instead of objects. `order` holds the
 * keys 0 … n − 1.
 */
export function measure(order: readonly number[]): number {
  const n = order.length;
  if (!n) return 0;
  const left = new Int32Array(n).fill(-1);
  const right = new Int32Array(n).fill(-1);
  const root = order[0] as number;
  let total = 1;
  for (let i = 1; i < n; i++) {
    const key = order[i] as number;
    let at = root;
    let depth = 1;
    for (;;) {
      depth++;
      const side = key < at ? left : right;
      const next = side[at] as number;
      if (next === -1) {
        side[at] = key;
        break;
      }
      at = next;
    }
    total += depth;
  }
  return total / n;
}

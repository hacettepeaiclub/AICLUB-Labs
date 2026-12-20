import { describe, expect, it } from "vitest";
import { createRng, shuffle } from "@/lib/random";
import { FEWEST_TURNS, FIRST_SHUFFLE, LINE, MIDDLE_FIRST, SORTED, START, shuffled } from "./data";
import {
  build,
  buildBalanced,
  flattestMean,
  height,
  inOrder,
  insert,
  insertBalanced,
  lean,
  leastHeight,
  lift,
  meanComparisons,
  measure,
  places,
  randomMean,
  search,
  sortedMean,
  tallestBalanced,
  type Tree,
} from "./engine";

const range = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

/** Every order of the first n keys. */
function* orders(keys: number[]): Generator<number[]> {
  if (keys.length < 2) yield keys;
  for (const [i, first] of keys.entries())
    if (keys.length > 1)
      for (const rest of orders(keys.filter((_, j) => j !== i))) yield [first, ...rest];
}

const balanced = (tree: Tree): boolean =>
  !tree || (Math.abs(lean(tree)) < 2 && balanced(tree.left) && balanced(tree.right));

describe("searching and inserting", () => {
  it("keeps the keys sorted from left to right, whatever the order they arrive in", () => {
    for (const order of orders(range(6))) expect(inOrder(build(order))).toEqual(range(6));
  });

  it("finds a key in as many comparisons as its depth says", () => {
    const tree = build(START);
    for (const { key, depth } of places(tree)) {
      const { path, found } = search(tree, key);
      expect({ key, found, cost: path.length }).toEqual({ key, found: true, cost: depth + 1 });
    }
    expect(Math.max(...START.map((k) => search(tree, k).path.length))).toBe(height(tree));
  });

  it("ends a search for a missing key at the place the key would go", () => {
    const tree = build(START);
    for (let key = 1; key < 100; key++) {
      const { path, found } = search(tree, key);
      if (found) continue;
      expect(places(insert(tree, key)).find((p) => p.key === key)).toEqual({
        key,
        depth: path.length,
        parent: path[path.length - 1],
      });
    }
  });

  it("changes nothing for a key that is already there", () => {
    expect(insert(build(START), 52)).toEqual(build(START));
  });
});

describe("the arrival orders the lab shows", () => {
  it("makes a list of a sorted arrival, and the flattest tree from the middle out", () => {
    expect(height(build(SORTED))).toBe(15);
    expect(meanComparisons(build(SORTED))).toBe(sortedMean(15));
    expect([...MIDDLE_FIRST].sort((a, b) => a - b)).toEqual(SORTED);
    expect(height(build(MIDDLE_FIRST))).toBe(leastHeight(15));
    expect(meanComparisons(build(MIDDLE_FIRST))).toBeCloseTo(flattestMean(15), 12);
  });

  it("opens with a shuffle that is neither", () => {
    const opening = build(shuffled(FIRST_SHUFFLE));
    const h = height(opening);
    expect(h).toBeGreaterThan(4);
    expect(h).toBeLessThan(9);
    expect(Math.abs(meanComparisons(opening) - randomMean(15))).toBeLessThan(0.1);
  });
});

describe("rotation", () => {
  it("lifts a key one level and leaves the order alone", () => {
    const tree = build(shuffled(2));
    for (const { key, depth, parent } of places(tree)) {
      const turned = lift(tree, key);
      expect(inOrder(turned)).toEqual(SORTED);
      const now = places(turned);
      if (parent === null) {
        expect(turned).toEqual(tree);
        continue;
      }
      expect(now.find((p) => p.key === key)?.depth).toBe(depth - 1);
      expect(now.find((p) => p.key === parent)?.parent).toBe(key);
      // Lifting the old parent again undoes it.
      expect(lift(turned, parent)).toEqual(tree);
    }
  });

  it("needs the four turns the lab says, and no fewer, to bring the line of seven to height 3", () => {
    let layer = [build(LINE)];
    const seen = new Set(layer.map((t) => JSON.stringify(t)));
    let turns = 0;
    while (!layer.some((t) => height(t) === 3)) {
      turns++;
      layer = layer.flatMap((t) =>
        LINE.map((k) => lift(t, k)).filter((next) => {
          const id = JSON.stringify(next);
          if (seen.has(id)) return false;
          seen.add(id);
          return true;
        }),
      );
    }
    expect(turns).toBe(FEWEST_TURNS);
    expect(leastHeight(LINE.length)).toBe(3);
  });
});

describe("the self-balancing tree", () => {
  it("stays balanced and sorted after every insertion, in every order of seven keys", () => {
    for (const order of orders(range(7))) {
      let tree: Tree = null;
      for (const key of order) {
        ({ tree } = insertBalanced(tree, key));
        if (!balanced(tree)) throw new Error(`unbalanced after ${key} of ${order.join()}`);
      }
      if (inOrder(tree).join() !== "1,2,3,4,5,6,7") throw new Error(order.join());
    }
  });

  it("names the node it repaired, and counts a double rotation as two", () => {
    expect(buildBalanced([1, 2, 3])).toMatchObject({ rotations: 1, repair: { at: 1 } });
    expect(buildBalanced([1, 3, 2])).toMatchObject({ rotations: 2, repair: { at: 1 } });
    expect(buildBalanced([3, 1, 2]).tree).toEqual(build([2, 1, 3]));
    expect(buildBalanced([2, 1, 3])).toMatchObject({ rotations: 0, repair: null });
  });

  it("turns the sorted arrival into the flattest tree", () => {
    const { tree, rotations } = buildBalanced(SORTED);
    expect(height(tree)).toBe(4);
    expect(rotations).toBe(11);
  });

  it("is never taller than the paper's bound, and 28 at most for a million keys", () => {
    expect([1, 2, 3, 4, 6, 7, 11, 12].map(tallestBalanced)).toEqual([1, 2, 2, 3, 3, 4, 4, 5]);
    expect(tallestBalanced(1_000_000)).toBe(28);
    for (const n of [10, 1000, 1_000_000])
      expect(tallestBalanced(n)).toBeLessThan(1.5 * Math.log2(n + 1));
    const rng = createRng(5);
    for (let i = 0; i < 20; i++) {
      const { tree } = buildBalanced(shuffle(rng, range(200)));
      expect(height(tree)).toBeLessThanOrEqual(tallestBalanced(200));
    }
  });
});

describe("the cost formulas", () => {
  it("gives the exact mean over every order of six keys", () => {
    const means = [...orders(range(6))].map((order) => meanComparisons(build(order)));
    const average = means.reduce((a, b) => a + b, 0) / means.length;
    expect(average).toBeCloseTo(randomMean(6), 10);
  });

  it("measures the same trees as `build`", () => {
    const order = shuffle(createRng(3), range(300));
    expect(measure(order.map((k) => k - 1))).toBeCloseTo(meanComparisons(build(order)), 12);
  });

  it("agrees with large measured trees", () => {
    const rng = createRng(11);
    const n = 4096;
    const keys = range(n).map((k) => k - 1);
    let sum = 0;
    for (let i = 0; i < 20; i++) sum += measure(shuffle(rng, keys));
    expect(Math.abs(sum / 20 - randomMean(n))).toBeLessThan(0.4);
  });

  it("says what the lab says about a million keys", () => {
    const n = 2 ** 20;
    expect(randomMean(n)).toBeCloseTo(25.9, 0);
    expect(flattestMean(n)).toBeCloseTo(19, 1);
    expect(sortedMean(n)).toBe(524_288.5);
    // Doubling n adds 2 ln 2 = 1.39 comparisons.
    expect(randomMean(2 * n) - randomMean(n)).toBeCloseTo(1.386, 3);
  });
});

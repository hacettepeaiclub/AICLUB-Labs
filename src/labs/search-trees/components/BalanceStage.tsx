import { useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button, Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { FIRST_SHUFFLE, shuffled, SORTED } from "../data";
import { build, buildBalanced, height, type Tree } from "../engine";
import { Arrivals } from "./Arrivals";
import { TreeView } from "./TreeView";

type Order = "sorted" | "shuffled";
const ORDERS = { sorted: SORTED, shuffled: shuffled(FIRST_SHUFFLE) };

/**
 * Section 5: the same arrivals into a plain tree and into an AVL tree.
 *
 * Adding one number at a time is the point: the balanced tree's nodes slide to
 * their new places, and the line under it names the node whose sides came to
 * differ by two.
 */
export function BalanceStage() {
  const lab = useLabCopy("search-trees");
  const c = lab.balance;
  const [order, setOrder] = useState<Order>("sorted");
  const [count, setCount] = useState(6);

  const arrivals = ORDERS[order];
  const keys = arrivals.slice(0, count);
  const plain = build(keys);
  const { tree, rotations, repair } = buildBalanced(keys);
  const latest = arrivals[count - 1] as number;
  const status = repair ? c.repaired(latest, repair.at, repair.rotations) : c.untouched(latest);
  const picture = (name: string, shown: Tree, rows: number) => (
    <div className="rounded border border-line/10 bg-ink-950 p-3">
      <p className="mb-2 text-caption text-fg-muted">{name}</p>
      <TreeView
        tree={shown}
        label={c.treeLabel(name, count, height(shown))}
        columns={SORTED}
        rows={rows}
        rowHeight={24}
        marks={new Map([[latest, "end"]])}
      />
    </div>
  );

  return (
    <Stage
      width="wide"
      controls="stack"
      caption={c.caption}
      announcement={status}
      viewport={
        // The balanced tree comes second, so that on a phone it and the line
        // about it are next to the button that changes them.
        <div className="grid gap-2 md:grid-cols-2">
          {picture(c.plain, plain, order === "sorted" ? 15 : height(build(arrivals)))}
          <div className="space-y-2">
            {picture(c.avl, tree, 5)}
            <Arrivals label={lab.arrivals} keys={arrivals} count={count} legend={status} />
          </div>
        </div>
      }
      primary={
        <div className="space-y-4">
          <Button onClick={() => setCount(count + 1)} disabled={count === SORTED.length}>
            {count === SORTED.length ? c.all : c.add}
          </Button>
          <LabSlider
            label={lab.added}
            min={1}
            max={SORTED.length}
            value={count}
            onChange={setCount}
            format={(n) => `${n} / ${SORTED.length}`}
          />
          <Segmented
            label={lab.arrivals}
            value={order}
            options={(["sorted", "shuffled"] as const).map((value) => ({
              value,
              label: lab.orders[value],
            }))}
            onChange={setOrder}
          />
        </div>
      }
      figures={
        <>
          <Figure label={c.avlHeight} value={String(height(tree))} tone="accent" />
          <Figure label={c.plainHeight} value={String(height(plain))} />
          <Figure label={lab.rotations} value={String(rotations)} hint={c.rotationsHint} />
        </>
      }
    />
  );
}

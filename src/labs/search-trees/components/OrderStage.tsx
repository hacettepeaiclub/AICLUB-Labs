import { useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button, Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { FIRST_SHUFFLE, MIDDLE_FIRST, shuffled, SORTED } from "../data";
import { build, height, leastHeight, meanComparisons } from "../engine";
import { Arrivals } from "./Arrivals";
import { TreeView } from "./TreeView";
import { useFixed } from "./useFixed";

type Order = "shuffled" | "sorted" | "middle";

/**
 * Section 2: the same fifteen numbers in three arrival orders.
 *
 * The columns never move, so a change of order is seen as what it is: every
 * number keeps its place from left to right and only its level changes.
 */
export function OrderStage() {
  const lab = useLabCopy("search-trees");
  const c = lab.order;
  const { fixed } = useFixed();
  const [order, setOrder] = useState<Order>("shuffled");
  const [seed, setSeed] = useState(FIRST_SHUFFLE);
  const [count, setCount] = useState(SORTED.length);

  const arrivals = order === "sorted" ? SORTED : order === "middle" ? MIDDLE_FIRST : shuffled(seed);
  const tree = build(arrivals.slice(0, count));
  const h = height(tree);
  const mean = fixed(meanComparisons(tree), 1);

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(count, h, mean)}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <TreeView
            tree={tree}
            label={c.treeLabel(lab.orders[order], count, h)}
            columns={SORTED}
            rows={SORTED.length}
            rowHeight={25}
          />
        </div>
      }
      readout={<Arrivals label={lab.arrivals} keys={arrivals} count={count} legend={c.legend} />}
      primary={
        <div className="space-y-4">
          <Segmented
            label={lab.arrivals}
            value={order}
            options={(["shuffled", "sorted", "middle"] as const).map((value) => ({
              value,
              label: lab.orders[value],
            }))}
            onChange={setOrder}
          />
          <LabSlider
            label={lab.added}
            min={1}
            max={SORTED.length}
            value={count}
            onChange={setCount}
            format={(n) => `${n} / ${SORTED.length}`}
          />
          <Button
            variant="secondary"
            onClick={() => {
              setOrder("shuffled");
              setSeed(seed + 1);
            }}
          >
            {c.again}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure
            label={lab.height}
            value={String(h)}
            tone="accent"
            hint={c.heightHint(leastHeight(count))}
          />
          <Figure label={c.mean} value={mean} hint={c.meanHint} />
        </>
      }
    />
  );
}

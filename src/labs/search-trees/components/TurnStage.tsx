import { useState } from "react";
import { Figure, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { FEWEST_TURNS, LINE } from "../data";
import { build, height, inOrder, leastHeight, lift, type Tree } from "../engine";
import { TreeView } from "./TreeView";

const START = build(LINE);
const GOAL = leastHeight(LINE.length);

/**
 * Section 4: straighten a line of seven by hand.
 *
 * One press is one rotation. Nodes move only up and down, because a column
 * belongs to a key, so "the order survives" is something seen rather than
 * something claimed.
 */
export function TurnStage() {
  const lab = useLabCopy("search-trees");
  const c = lab.turn;
  const [tree, setTree] = useState<Tree>(START);
  const [turns, setTurns] = useState(0);
  const [lifted, setLifted] = useState<number | null>(null);

  const h = height(tree);
  const done = h === GOAL;
  const status = done
    ? `${c.done} ${turns > FEWEST_TURNS ? c.shorter(FEWEST_TURNS) : c.shortest}`
    : lifted === null
      ? c.legend
      : c.turned(lifted, h);

  return (
    <Stage
      width="column"
      controls="stack"
      caption={c.caption}
      announcement={status}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <TreeView
            tree={tree}
            label={c.treeLabel(h)}
            columns={LINE}
            rows={LINE.length}
            rowHeight={46}
            marks={new Map(lifted === null ? [] : [[lifted, "end" as const]])}
            onPress={(key) => {
              setTree(lift(tree, key));
              setTurns(turns + 1);
              setLifted(key);
            }}
            pressLabel={(key, parent) => (parent === null ? c.root(key) : c.lift(key, parent))}
          />
        </div>
      }
      readout={
        <div className="rounded border border-line/10 bg-ink-950 p-4">
          <p className="font-mono text-body-sm text-fg">{c.sorted(inOrder(tree).join(" "))}</p>
          <p className="mt-1 text-caption text-fg-muted">{status}</p>
        </div>
      }
      primary={
        <Button
          variant="secondary"
          disabled={turns === 0}
          onClick={() => {
            setTree(START);
            setTurns(0);
            setLifted(null);
          }}
        >
          {c.reset}
        </Button>
      }
      figures={
        <>
          <Figure label={lab.height} value={String(h)} tone="accent" hint={c.goal(GOAL)} />
          <Figure label={lab.rotations} value={String(turns)} />
        </>
      }
    />
  );
}

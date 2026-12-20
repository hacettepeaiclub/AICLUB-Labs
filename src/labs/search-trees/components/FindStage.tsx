import { useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { MOST_KEYS, START } from "../data";
import { build, height, inOrder, search } from "../engine";
import { TreeView, type Mark } from "./TreeView";

/**
 * Section 1: one search, set by a slider.
 *
 * The path is redrawn at every step of the slider, so it is seen to flip from
 * left to right as the target passes a node's number. A search that finds
 * nothing ends at an empty place, and that place is where the number would be
 * added: inserting is the same walk.
 */
export function FindStage() {
  const lab = useLabCopy("search-trees");
  const c = lab.find;
  const [keys, setKeys] = useState<readonly number[]>(START);
  const [target, setTarget] = useState(66);

  const tree = build(keys);
  const { path, found } = search(tree, target);
  const last = path[path.length - 1] as number;
  const marks = new Map<number, Mark>(path.map((key) => [key, "path"]));
  if (found) marks.set(target, "end");
  const full = keys.length >= MOST_KEYS;
  const result = found ? c.found(target, path.length) : c.missing(target, path.length);

  return (
    <Stage
      caption={c.caption}
      announcement={result}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <TreeView
            tree={tree}
            label={c.treeLabel(keys.length, path.join(", "), result)}
            columns={inOrder(tree)}
            rows={Math.max(5, height(tree) + 1)}
            rowHeight={38}
            marks={marks}
            gap={found ? null : { key: target, parent: last }}
            onPick={setTarget}
          />
        </div>
      }
      readout={
        <div className="rounded border border-line/10 bg-ink-950 p-4">
          <ol className="space-y-1 font-mono text-body-sm text-fg">
            {path.map((key) => (
              <li key={key}>
                {key === target
                  ? c.stop(key)
                  : key === last
                    ? c.nothing(target, key)
                    : target < key
                      ? c.left(target, key)
                      : c.right(target, key)}
              </li>
            ))}
          </ol>
          <p className="mt-2 text-caption text-fg-muted">{c.legend}</p>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LabSlider label={c.target} min={1} max={99} value={target} onChange={setTarget} />
          <Button
            variant="secondary"
            onClick={() => setKeys([...keys, target])}
            disabled={found || full}
          >
            {found ? c.present : full ? c.full : c.add}
          </Button>
          {keys.length > START.length && (
            <Button variant="ghost" onClick={() => setKeys(START)}>
              {c.reset}
            </Button>
          )}
        </div>
      }
      figures={
        <>
          <Figure label={c.comparisons} value={String(path.length)} tone="accent" />
          <Figure label={lab.height} value={String(height(tree))} hint={c.heightHint} />
          <Figure label={c.list} value={String(keys.length)} hint={c.listHint} />
        </>
      }
    />
  );
}

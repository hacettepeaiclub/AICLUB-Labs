import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { FOLD_COUNT, FOLD_K, FOLD_POINTS, FOLD_SEED, MAP_SIZE, NOISE } from "../data";
import { accuracyOfRegions, crossValidate, dataset, predict, regions } from "../engine";
import { Example, RegionMap } from "./RegionMap";

/** With 32 points left to learn from, the largest odd k. */
const MOST = 31;

/**
 * Section 4: choosing k when there are only forty points.
 *
 * Eight points are a poor judge, and the five turns show by how much: the same
 * model gets a different score from each. Every point judges once and teaches
 * four times. The total stays hidden until all five have been seen.
 */
export function FoldStage() {
  const t = useLabCopy("generalization");
  const c = t.folds;
  const [seed, setSeed] = useState(FOLD_SEED);
  const [k, setK] = useState(FOLD_K);
  const [fold, setFold] = useState(0);
  const [seen, setSeen] = useState(1);
  const points = useMemo(() => dataset(seed, FOLD_POINTS, NOISE), [seed]);
  const folds = useMemo(() => crossValidate(points, FOLD_COUNT, k), [points, k]);
  const { held, rest } = folds[fold]!;
  const cells = useMemo(() => regions(rest, k, MAP_SIZE), [rest, k]);
  // What the score stands in for: the model made from all forty points.
  const fresh = useMemo(
    () => accuracyOfRegions(regions(points, k, MAP_SIZE), MAP_SIZE, NOISE),
    [points, k],
  );
  const done = seen === FOLD_COUNT;
  const total = folds.reduce((sum, f) => sum + f.correct, 0);
  const percent = (v: number) => t.percent(Math.round(v * 100));
  const score = (f: number) => `${folds[f]!.correct}/${folds[f]!.held.length}`;

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(fold + 1, score(fold))}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <RegionMap cells={cells} label={c.mapLabel(fold + 1, score(fold))}>
            {rest.map((p, i) => (
              <Example key={`r${i}`} point={p} faint />
            ))}
            {held.map((p, i) => (
              <Example key={`h${i}`} point={p} wrong={predict(rest, p.x, p.y, k) !== p.label} />
            ))}
          </RegionMap>
          <p className="mt-3 text-caption text-fg-muted">{c.legend}</p>
        </div>
      }
      readout={
        <ol
          aria-label={c.scores}
          className="flex flex-wrap gap-x-5 gap-y-1 rounded border border-line/10 bg-ink-950 p-3 text-body-sm text-fg-muted"
        >
          {folds.map((_, f) => (
            <li
              key={f}
              aria-current={f === fold || undefined}
              className={f === fold ? "text-accent" : ""}
            >
              {c.part(f + 1)} {f < seen ? score(f) : "—"}
            </li>
          ))}
        </ol>
      }
      primary={
        <div className="space-y-4">
          <Button
            onClick={() => {
              const next = (fold + 1) % FOLD_COUNT;
              setFold(next);
              setSeen(Math.max(seen, next + 1));
            }}
          >
            {c.next}
          </Button>
          <LabSlider
            label={t.k}
            min={1}
            max={MOST}
            step={2}
            value={k}
            onChange={setK}
            format={String}
          />
          <Button
            variant="secondary"
            onClick={() => {
              setSeed(seed + 1);
              setFold(0);
              setSeen(1);
            }}
          >
            {t.redraw}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure
            label={c.one}
            value={percent(folds[fold]!.correct / held.length)}
            hint={c.oneHint}
          />
          <Figure
            label={c.all}
            value={done ? percent(total / points.length) : "—"}
            tone="accent"
            hint={done ? `${total}/${points.length}` : c.allHint}
          />
          <Figure label={t.curve.fresh} value={done ? percent(fresh) : "—"} hint={c.freshHint} />
        </>
      }
    />
  );
}

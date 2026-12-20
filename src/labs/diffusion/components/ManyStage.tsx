import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button, Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { COLUMNS, FEW, MANY, MANY_SEED } from "../data";
import { denoise, nearest, noise, schedule, SHAPES } from "../engine";
import { Pixels } from "./Pixels";

/**
 * Section 4: forty starts at once.
 *
 * Each start is settled by its noise, so the randomness of the output is all
 * in the start. What share of the starts ends at a shape is settled by how
 * often the model has seen it, provided the steps are small enough.
 */
export function ManyStage() {
  const t = useLabCopy("diffusion");
  const c = t.many;
  const [share, setShare] = useState(25);
  const [steps, setSteps] = useState<"60" | "2">("60");
  const [seed, setSeed] = useState(MANY_SEED);
  const starts = useMemo(
    () => Array.from({ length: MANY }, (_, i) => noise(seed * 1000 + i)),
    [seed],
  );
  const { tiles, counts } = useMemo(() => {
    const rest = (100 - share) / 3;
    const stops = schedule(steps === "2" ? FEW : Number(steps));
    const counts = SHAPES.map(() => 0);
    const tiles = starts.map((start) => {
      const values = denoise(start, stops, [share, rest, rest, rest]);
      const { shape } = nearest(values);
      counts[shape]!++;
      return { values, tone: shape === 0 ? ("accent" as const) : ("fgMuted" as const) };
    });
    return { tiles, counts };
  }, [starts, share, steps]);
  const summary = counts.map((n, i) => `${t.shapes[i]}: ${n}`).join(", ");

  return (
    <Stage
      caption={c.caption}
      announcement={summary}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <Pixels tiles={tiles} columns={COLUMNS} label={c.gridLabel(MANY, summary)} />
        </div>
      }
      readout={
        <ul
          aria-label={c.counts}
          className="flex flex-wrap gap-x-5 gap-y-1 rounded border border-line/10 bg-ink-950 p-3 text-body-sm text-fg-muted"
        >
          {counts.map((n, i) => (
            <li key={SHAPES[i]} className={i === 0 ? "text-accent" : ""}>
              {t.shapes[i]}: {n}
            </li>
          ))}
        </ul>
      }
      primary={
        <div className="space-y-4">
          <LabSlider
            label={c.share}
            min={5}
            max={95}
            step={10}
            value={share}
            onChange={setShare}
            format={(v) => t.percent(v / 100)}
            valueText={(v) => t.percent(v / 100)}
          />
          <Segmented
            label={t.steps.count}
            value={steps}
            onChange={setSteps}
            options={[
              { value: "60", label: "60" },
              { value: "2", label: String(FEW) },
            ]}
          />
          <Button variant="secondary" onClick={() => setSeed(seed + 1)}>
            {t.newNoise}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.rings} value={`${counts[0]}/${MANY}`} tone="accent" />
          <Figure
            label={c.expected}
            value={t.decimal((share / 100) * MANY)}
            hint={c.expectedHint}
          />
        </>
      }
    />
  );
}

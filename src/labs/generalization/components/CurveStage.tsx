import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { CURVE_COUNT, CURVE_SEED, MAP_SIZE, NOISE } from "../data";
import { dataset, everyK, regions } from "../engine";
import { AccuracyChart } from "./AccuracyChart";
import { Example, RegionMap } from "./RegionMap";

const MOST = CURVE_COUNT - 1;
const place = (k: number) => (k - 1) / (MOST - 1);

/**
 * Section 2: every k on one chart.
 *
 * The first section shows one k at a time; this one shows that the training
 * score says nothing about where the other curve turns. Accuracy on new points
 * is computed over the whole square, so the curve is the model's own and not
 * the luck of a second sample.
 */
export function CurveStage() {
  const t = useLabCopy("generalization");
  const c = t.curve;
  const [seed, setSeed] = useState(CURVE_SEED);
  const [k, setK] = useState(1);
  const training = useMemo(() => dataset(seed, CURVE_COUNT, NOISE), [seed]);
  const curve = useMemo(() => everyK(training, NOISE), [training]);
  const cells = useMemo(() => regions(training, k, MAP_SIZE), [training, k]);
  const now = curve[(k - 1) / 2]!;
  const best = curve.reduce((a, b) => (b.fresh > a.fresh ? b : a));
  const percent = (v: number) => t.percent(Math.round(v * 100));

  return (
    <Stage
      controls="stack"
      caption={c.caption}
      announcement={c.announce(k, percent(now.training), percent(now.fresh))}
      viewport={
        <div className="grid gap-2 md:grid-cols-2">
          <div className="rounded border border-line/10 bg-ink-950 p-3">
            <RegionMap cells={cells} label={c.mapLabel(k)}>
              {training.map((p, i) => (
                <Example key={i} point={p} />
              ))}
            </RegionMap>
          </div>
          <div className="rounded border border-line/10 bg-ink-950 p-3">
            <AccuracyChart
              label={c.chartLabel}
              xLabel={c.xAxis}
              xTicks={[1, 25, 49, 73, MOST].map((v) => [place(v), String(v)])}
              at={place(k)}
              series={[
                {
                  id: "ceiling",
                  label: c.ceiling,
                  tone: "signalAmber",
                  dash: "2 4",
                  points: [
                    [0, 1 - NOISE],
                    [1, 1 - NOISE],
                  ],
                },
                {
                  id: "training",
                  label: c.training,
                  tone: "signalRose",
                  dash: "8 4",
                  points: curve.map((p) => [place(p.k), p.training]),
                },
                {
                  id: "fresh",
                  label: c.fresh,
                  tone: "accent",
                  points: curve.map((p) => [place(p.k), p.fresh]),
                },
              ]}
              dots={[
                { tone: "signalRose", value: now.training },
                { tone: "accent", value: now.fresh },
              ]}
            />
          </div>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LabSlider
            label={t.k}
            min={1}
            max={MOST}
            step={2}
            value={k}
            onChange={setK}
            format={String}
          />
          <Button variant="secondary" onClick={() => setSeed(seed + 1)}>
            {t.redraw}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.training} value={percent(now.training)} />
          <Figure
            label={c.fresh}
            value={percent(now.fresh)}
            tone="accent"
            hint={c.best(percent(best.fresh), best.k)}
          />
        </>
      }
    />
  );
}

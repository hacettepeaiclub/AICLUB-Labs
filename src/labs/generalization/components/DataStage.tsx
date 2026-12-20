import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button, Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { DATA_SEED, MAP_SIZE, MEANS, NOISE, SIZES } from "../data";
import { accuracyOfRegions, dataset, oneNeighbourLimit, regions } from "../engine";
import { AccuracyChart } from "./AccuracyChart";
import { RegionMap, TrueCircle } from "./RegionMap";

type Choice = keyof typeof MEANS;
const place = (i: number) => i / (SIZES.length - 1);

/**
 * Section 3: what more data repairs, and what it does not.
 *
 * With k = 1 a flipped label keeps its own island however many examples there
 * are, so the curve runs into a limit; with k = 15 the neighbours outvote it.
 */
export function DataStage() {
  const t = useLabCopy("generalization");
  const c = t.data;
  const [size, setSize] = useState(1);
  const [choice, setChoice] = useState<Choice>("1");
  const [seed, setSeed] = useState(DATA_SEED);
  const count = SIZES[size]!;
  const training = useMemo(() => dataset(seed, count, NOISE), [seed, count]);
  const cells = useMemo(() => regions(training, Number(choice), MAP_SIZE), [training, choice]);
  const fresh = accuracyOfRegions(cells, MAP_SIZE, NOISE);
  const percent = (v: number) => t.percent(Math.round(v * 100));
  const flat = (v: number) =>
    [
      [0, v],
      [1, v],
    ] as const;

  return (
    <Stage
      controls="stack"
      caption={c.caption}
      announcement={c.announce(t.count(count), choice, percent(fresh))}
      viewport={
        <div className="grid gap-2 md:grid-cols-2">
          <div className="rounded border border-line/10 bg-ink-950 p-3">
            <RegionMap cells={cells} label={c.mapLabel(t.count(count), choice)}>
              <TrueCircle />
            </RegionMap>
            <p className="mt-3 text-caption text-fg-muted">{c.mapNote}</p>
          </div>
          <div className="rounded border border-line/10 bg-ink-950 p-3">
            <AccuracyChart
              label={c.chartLabel}
              xLabel={c.xAxis}
              xTicks={[0, 2, 4, 6].map((i) => [place(i), t.count(SIZES[i]!)])}
              at={place(size)}
              series={[
                {
                  id: "ceiling",
                  label: t.curve.ceiling,
                  tone: "signalAmber",
                  dash: "2 4",
                  points: flat(1 - NOISE),
                },
                {
                  id: "limit",
                  label: c.limit,
                  tone: "fgMuted",
                  dash: "2 4",
                  points: flat(oneNeighbourLimit(NOISE)),
                },
                {
                  id: "one",
                  label: c.mean("1"),
                  tone: "signalRose",
                  dash: "8 4",
                  points: MEANS["1"].map((v, i) => [place(i), v]),
                },
                {
                  id: "many",
                  label: c.mean("15"),
                  tone: "accent",
                  points: MEANS["15"].map((v, i) => [place(i), v]),
                },
              ]}
              dots={[{ tone: choice === "1" ? "signalRose" : "accent", value: fresh }]}
            />
          </div>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LabSlider
            label={c.size}
            min={0}
            max={SIZES.length - 1}
            value={size}
            onChange={setSize}
            format={(i) => t.count(SIZES[i]!)}
            valueText={(i) => t.count(SIZES[i]!)}
          />
          <Segmented
            label={t.k}
            value={choice}
            onChange={setChoice}
            options={[
              { value: "1", label: "k = 1" },
              { value: "15", label: "k = 15" },
            ]}
          />
          <Button variant="secondary" onClick={() => setSeed(seed + 1)}>
            {t.redraw}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.here} value={percent(fresh)} tone="accent" hint={c.hereHint} />
          <Figure label={c.average} value={percent(MEANS[choice][size]!)} hint={c.averageHint} />
        </>
      }
    />
  );
}

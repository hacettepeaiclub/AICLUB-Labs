import { useId, useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { labColor } from "@/design/tokens";
import { useElementSize, usePaletteVersion } from "@/hooks";
import { useLabCopy } from "@/i18n/labs";
import { createRng, shuffle } from "@/lib/random";
import { flattestMean, measure, randomMean, sortedMean } from "../engine";
import { useFixed } from "./useFixed";

/** The chart is over powers of two, from 8 keys to about a million. */
const FROM = 3;
const TO = 20;
/** Trees are really built up to here; past it they cost more than they show. */
const MEASURED_TO = 13;
const TOP = 30;
const POWERS = Array.from({ length: TO - FROM + 1 }, (_, i) => FROM + i);
const PAD = { left: 30, right: 10, top: 24, bottom: 40 };

const CURVES = {
  random: POWERS.map((p) => [p, randomMean(2 ** p)] as const),
  flattest: POWERS.map((p) => [p, flattestMean(2 ** p)] as const),
  // Finely stepped: it bends hard, and leaves the chart at 59 keys.
  sorted: Array.from({ length: 40 }, (_, i) => FROM + i * 0.1).map(
    (p) => [p, sortedMean(2 ** p)] as const,
  ),
};

/** One random tree at each size. */
const sample = (seed: number) => {
  const rng = createRng(seed);
  return POWERS.filter((p) => p <= MEASURED_TO).map((p) => {
    const keys = Array.from({ length: 2 ** p }, (_, i) => i);
    return [p, measure(shuffle(rng, keys))] as const;
  });
};

/**
 * Section 3: what the arrival order costs as the tree grows.
 *
 * The horizontal scale doubles at every step, so "grows with the logarithm"
 * is a straight line and the sorted arrival is the curve that leaves the
 * chart. The dots are trees built in the browser, not points on the formula.
 */
export function GrowthStage() {
  const lab = useLabCopy("search-trees");
  const c = lab.growth;
  const { fixed } = useFixed();
  usePaletteVersion();
  const clip = useId();
  const [power, setPower] = useState(10);
  const [seed, setSeed] = useState(2);
  const dots = useMemo(() => sample(seed), [seed]);
  const [box, size] = useElementSize<HTMLDivElement>();

  const n = 2 ** power;
  const values = {
    sorted: fixed(sortedMean(n), 1),
    random: fixed(randomMean(n), 1),
    flattest: fixed(flattestMean(n), 1),
  };

  const width = size.width || 480;
  const height = Math.round(Math.min(380, Math.max(260, width * 0.66)));
  const right = width - PAD.right;
  const bottom = height - PAD.bottom;
  const x = (p: number) => PAD.left + ((p - FROM) / (TO - FROM)) * (right - PAD.left);
  const y = (v: number) => bottom - (v / TOP) * (bottom - PAD.top);
  const line = (points: readonly (readonly [number, number])[]) =>
    points.map(([p, v], i) => `${i ? "L" : "M"}${x(p).toFixed(1)} ${y(v).toFixed(1)}`).join("");
  const text = labColor("fgMuted");
  const styles = {
    sorted: { stroke: labColor("signalAmber"), dash: "2 4" },
    random: { stroke: labColor("accent"), dash: undefined },
    flattest: { stroke: labColor("fgMuted"), dash: "8 4" },
  };

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(fixed(n, 0), values.sorted, values.random, values.flattest)}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <div ref={box} className="min-w-0">
            <svg
              role="img"
              aria-label={c.chartLabel}
              width={width}
              height={height}
              className="block max-w-full"
            >
              <clipPath id={clip}>
                <rect x={PAD.left} y={PAD.top} width={right - PAD.left} height={bottom - PAD.top} />
              </clipPath>
              {[0, 10, 20, 30].map((v) => (
                <g key={v}>
                  <line
                    x1={PAD.left}
                    x2={right}
                    y1={y(v)}
                    y2={y(v)}
                    stroke={labColor("fgFaint", 0.25)}
                  />
                  <text x={PAD.left - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill={text}>
                    {v}
                  </text>
                </g>
              ))}
              {[3, 10, 20].map((p, i) => (
                <text
                  key={p}
                  x={x(p)}
                  y={bottom + 17}
                  textAnchor={(["start", "middle", "end"] as const)[i]}
                  fontSize="12"
                  fill={text}
                >
                  {fixed(2 ** p, 0)}
                </text>
              ))}
              <text x={2} y={12} fontSize="12" fill={text}>
                {c.yAxis}
              </text>
              <text x={right} y={height - 5} textAnchor="end" fontSize="12" fill={text}>
                {c.xAxis}
              </text>
              <g clipPath={`url(#${clip})`}>
                <line
                  x1={x(power)}
                  x2={x(power)}
                  y1={PAD.top}
                  y2={bottom}
                  stroke={labColor("data")}
                />
                {(["flattest", "sorted", "random"] as const).map((id) => (
                  <path
                    key={id}
                    d={line(CURVES[id])}
                    fill="none"
                    stroke={styles[id].stroke}
                    strokeDasharray={styles[id].dash}
                    strokeWidth="2.5"
                  />
                ))}
                {dots.map(([p, v]) => (
                  <circle
                    key={p}
                    cx={x(p)}
                    cy={y(v)}
                    r="4"
                    fill={labColor("data")}
                    stroke={labColor("ink950")}
                  />
                ))}
              </g>
            </svg>
          </div>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-caption text-fg-muted">
            {(["sorted", "random", "flattest"] as const).map((id) => (
              <li key={id} className="flex items-center gap-2">
                <svg aria-hidden width="24" height="6">
                  <line
                    x2="24"
                    y1="3"
                    y2="3"
                    stroke={styles[id].stroke}
                    strokeDasharray={styles[id].dash}
                    strokeWidth="2.5"
                  />
                </svg>
                {c.legend[id]}
              </li>
            ))}
            <li className="flex items-center gap-2">
              <svg aria-hidden width="8" height="8">
                <circle cx="4" cy="4" r="4" fill={labColor("data")} />
              </svg>
              {c.legend.dots}
            </li>
          </ul>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LabSlider
            label={c.size}
            min={FROM}
            max={TO}
            value={power}
            onChange={setPower}
            format={(p) => fixed(2 ** p, 0)}
            valueText={(p) => fixed(2 ** p, 0)}
          />
          <Button variant="secondary" onClick={() => setSeed(seed + 1)}>
            {c.again}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.random} value={values.random} tone="accent" hint={c.meanHint} />
          <Figure label={c.sorted} value={values.sorted} />
          <Figure label={c.flattest} value={values.flattest} />
        </>
      }
    />
  );
}

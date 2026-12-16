import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { TRUTH } from "../data";
import { deviation, drawSample, fit, slopeSpread, spread } from "../engine";
import { HOURS, HOUR_TICKS, SCORES, SCORE_TICKS } from "./FitStage";
import { Dots, DrawnLine, INK, Plot } from "./Plot";
import { useFixed } from "./shared";

const MOST = 1000;
/** More lines than this are a solid wedge, and slow to draw. */
const DRAWN = 60;

const SLOPES = [-2, 10] as const;
const BIN = 0.25;
const BINS = (SLOPES[1] - SLOPES[0]) / BIN;

/**
 * Section 4 — the line is an estimate.
 *
 * Here the true rule is known, because the lab made it up, so a fitted line
 * can be seen missing it. The samples are numbered by their seed: changing
 * the noise or the size redraws the same samples under the new setting.
 */
export function SampleStage() {
  const lab = useLabCopy("linear-regression");
  const c = lab.sample;
  const { fixed } = useFixed();
  const [samples, setSamples] = useState(1);
  const [size, setSize] = useState(9);
  const [sigma, setSigma] = useState(8);

  const xs = useMemo(() => spread(size, 1, 9), [size]);
  const lines = useMemo(
    () => Array.from({ length: samples }, (_, i) => fit(drawSample(xs, TRUTH, sigma, i + 1))),
    [xs, sigma, samples],
  );
  const latest = useMemo(() => drawSample(xs, TRUTH, sigma, samples), [xs, sigma, samples]);
  const line = lines.at(-1)!;
  const bins = useMemo(() => {
    const counts = new Array<number>(BINS).fill(0);
    for (const { b } of lines) {
      const bin = Math.floor((b - SLOPES[0]) / BIN);
      if (bin >= 0 && bin < BINS) counts[bin]!++;
    }
    return counts;
  }, [lines]);
  const tallest = Math.max(4, ...bins);
  const found = samples > 1 ? fixed(deviation(lines.map((l) => l.b)), 2) : "–";

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(samples, fixed(line.b, 2), found)}
      viewport={
        <div className="space-y-3 rounded border border-line/10 bg-ink-950 p-3">
          <Plot
            label={c.plotLabel(size, fixed(line.b, 2))}
            xDomain={HOURS}
            yDomain={SCORES}
            xTicks={HOUR_TICKS}
            yTicks={SCORE_TICKS}
            xLabel={lab.hours}
            yLabel={lab.score}
            formatTick={String}
            ratio={0.6}
          >
            {(scale) => (
              <>
                {lines.slice(-DRAWN - 1, -1).map((l, i) => (
                  <DrawnLine
                    key={i}
                    line={l}
                    scale={scale}
                    domain={HOURS}
                    stroke={INK.faint(0.35)}
                    strokeWidth={1}
                  />
                ))}
                <DrawnLine
                  line={TRUTH}
                  scale={scale}
                  domain={HOURS}
                  stroke={INK.miss()}
                  strokeWidth={2}
                  dashed
                />
                <DrawnLine line={line} scale={scale} domain={HOURS} />
                <Dots points={latest} scale={scale} r={size > 20 ? 3.5 : 5} />
              </>
            )}
          </Plot>
          <p className="text-caption text-fg-muted">{c.legend}</p>
          <Plot
            label={c.histogramLabel(samples)}
            xDomain={SLOPES}
            yDomain={[0, tallest]}
            xTicks={[-2, 0, 2, 4, 6, 8, 10]}
            yTicks={[]}
            xLabel={c.slopeAxis}
            yLabel={c.histogram(samples)}
            formatTick={(v) => fixed(v, 0)}
            ratio={0.28}
            minHeight={140}
          >
            {(scale) => (
              <>
                {bins.map((count, i) => {
                  if (count === 0) return null;
                  const from = scale.x(SLOPES[0] + i * BIN);
                  return (
                    <rect
                      key={i}
                      x={from + 0.5}
                      width={Math.max(1, scale.x(SLOPES[0] + (i + 1) * BIN) - from - 1)}
                      y={scale.y(count)}
                      height={scale.bottom - scale.y(count)}
                      fill={INK.line()}
                    />
                  );
                })}
                <line
                  x1={scale.x(TRUTH.b)}
                  x2={scale.x(TRUTH.b)}
                  y1={scale.top}
                  y2={scale.bottom}
                  stroke={INK.miss()}
                  strokeWidth="2"
                  strokeDasharray="6 5"
                />
              </>
            )}
          </Plot>
        </div>
      }
      primary={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button onClick={() => setSamples(samples + 1)} disabled={samples >= MOST}>
              {c.one}
            </Button>
            <Button
              variant="secondary"
              onClick={() => setSamples(Math.min(MOST, samples + 100))}
              disabled={samples >= MOST}
            >
              {c.many}
            </Button>
          </div>
          <LabSlider label={c.size} min={5} max={40} value={size} onChange={setSize} />
          <LabSlider label={c.noise} min={2} max={12} value={sigma} onChange={setSigma} />
        </div>
      }
      figures={
        <>
          <Figure label={c.slope} value={fixed(line.b, 2)} hint={c.slopeHint(fixed(TRUTH.b, 0))} />
          <Figure label={c.found} value={found} tone="accent" hint={c.foundHint} />
          <Figure label={c.formula} value={fixed(slopeSpread(xs, sigma), 2)} hint="σ / √Sxx" />
        </>
      }
    />
  );
}

import { useState } from "react";
import { Figure, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { useFormat } from "@/lib/useFormat";
import { START_LINE, STUDENTS } from "../data";
import { errorRing, fit, squaredError, type Line } from "../engine";
import { HOURS, HOUR_TICKS, SCORES, SCORE_TICKS } from "./FitStage";
import { Dots, DrawnLine, INK, Misses, Plot } from "./Plot";
import { INTERCEPT, LineSliders, SLOPE, snap, useEquation, useFixed } from "./shared";

const BEST = fit(STUDENTS);
const SMALLEST = squaredError(STUDENTS, BEST);
/** Error above the smallest, ring by ring, widest first. */
const RINGS = [30000, 20000, 12000, 7000, 3500, 1500, 500, 100].map((extra) =>
  errorRing(STUDENTS, extra),
);

/**
 * Section 5 — every line is a place, and the error is a valley.
 *
 * The two pictures are one state: the left one draws the line, the right one
 * draws where that line is. What is new is that the search becomes a walk,
 * which is where the gradient descent lab starts.
 */
export function MapStage() {
  const lab = useLabCopy("linear-regression");
  const c = lab.map;
  const { formatNumber } = useFormat();
  const { fixed } = useFixed();
  const equation = useEquation();
  const [line, setLine] = useState<Line>(START_LINE);
  const error = squaredError(STUDENTS, line);

  return (
    <Stage
      caption={c.caption}
      viewport={
        <div className="grid gap-3 sm:grid-cols-2">
          <div className="min-w-0 rounded border border-line/10 bg-ink-950 p-3">
            <Plot
              label={c.mapLabel(equation(line), formatNumber(error, 0))}
              xDomain={[SLOPE.min, SLOPE.max]}
              yDomain={[INTERCEPT.min, INTERCEPT.max]}
              xTicks={[-2, 0, 2, 4, 6, 8, 10]}
              yTicks={[0, 20, 40, 60, 80]}
              xLabel={c.slopeAxis}
              yLabel={c.interceptAxis}
              formatTick={(v) => fixed(v, 0)}
              ratio={1.1}
              onPick={(b, a) => setLine(snap({ a, b }))}
            >
              {(scale) => (
                <>
                  {RINGS.map((ring, i) => (
                    <polygon
                      key={i}
                      points={ring.map((l) => `${scale.x(l.b)},${scale.y(l.a)}`).join(" ")}
                      fill={INK.point()}
                      fillOpacity="0.07"
                      stroke={INK.point()}
                      strokeOpacity="0.45"
                    />
                  ))}
                  <path
                    d={`M${scale.x(BEST.b) - 5} ${scale.y(BEST.a)}h10m-5 -5v10`}
                    stroke={INK.text()}
                    strokeWidth="1.5"
                  />
                  <circle cx={scale.x(line.b)} cy={scale.y(line.a)} r="7" fill={INK.line()} />
                </>
              )}
            </Plot>
          </div>
          <div className="min-w-0 rounded border border-line/10 bg-ink-950 p-3">
            <Plot
              label={c.plotLabel(equation(line))}
              xDomain={HOURS}
              yDomain={SCORES}
              xTicks={HOUR_TICKS}
              yTicks={SCORE_TICKS}
              xLabel={lab.hours}
              yLabel={lab.score}
              formatTick={String}
              ratio={1.1}
            >
              {(scale) => (
                <>
                  <Misses points={STUDENTS} line={line} scale={scale} />
                  <DrawnLine line={line} scale={scale} domain={HOURS} />
                  <Dots points={STUDENTS} scale={scale} r={4} />
                </>
              )}
            </Plot>
          </div>
        </div>
      }
      readout={
        <div className="rounded border border-line/10 bg-ink-950 p-4">
          <p className="font-mono text-body-sm text-fg">{equation(line)}</p>
          <p className="mt-1 text-caption text-fg-muted">{c.legend}</p>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LineSliders line={line} onChange={setLine} />
          <Button variant="secondary" onClick={() => setLine(BEST)}>
            {c.lowest}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={lab.fit.error} value={formatNumber(error, 0)} tone="accent" />
          <Figure label={lab.fit.smallest} value={formatNumber(SMALLEST, 0)} />
        </>
      }
    />
  );
}

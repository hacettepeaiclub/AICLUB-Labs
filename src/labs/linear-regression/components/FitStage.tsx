import { useState } from "react";
import { Figure, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { useFormat } from "@/lib/useFormat";
import { START_LINE, STUDENTS } from "../data";
import { fit, squaredError, type Line } from "../engine";
import { Dots, DrawnLine, Misses, Plot } from "./Plot";
import { LineSliders, useEquation } from "./shared";

export const HOURS = [0, 10] as const;
export const SCORES = [0, 100] as const;
export const HOUR_TICKS = [0, 2, 4, 6, 8, 10];
export const SCORE_TICKS = [0, 20, 40, 60, 80, 100];

const BEST = fit(STUDENTS);
const SMALLEST = squaredError(STUDENTS, BEST);

/**
 * Section 1 — set the line by hand, and see what "best" is measured by.
 *
 * The squares are drawn as squares. "Sum of squared residuals" is a phrase to
 * be learned; nine squares of which the biggest is plainly the problem is not.
 */
export function FitStage() {
  const lab = useLabCopy("linear-regression");
  const c = lab.fit;
  const { formatNumber } = useFormat();
  const equation = useEquation();
  const [line, setLine] = useState<Line>(START_LINE);
  const [lowest, setLowest] = useState(() => squaredError(STUDENTS, START_LINE));
  const [shown, setShown] = useState(false);

  const error = squaredError(STUDENTS, line);
  const change = (next: Line) => {
    setLine(next);
    setLowest(Math.min(lowest, squaredError(STUDENTS, next)));
  };

  return (
    <Stage
      caption={c.caption}
      announcement={shown ? c.announce(equation(BEST), formatNumber(SMALLEST, 0)) : ""}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <Plot
            label={c.plotLabel(equation(line), formatNumber(error, 0))}
            xDomain={HOURS}
            yDomain={SCORES}
            xTicks={HOUR_TICKS}
            yTicks={SCORE_TICKS}
            xLabel={lab.hours}
            yLabel={lab.score}
            formatTick={String}
          >
            {(scale) => (
              <>
                <Misses points={STUDENTS} line={line} scale={scale} squares />
                {shown && <DrawnLine line={BEST} scale={scale} domain={HOURS} dashed />}
                <DrawnLine line={line} scale={scale} domain={HOURS} />
                <Dots points={STUDENTS} scale={scale} />
              </>
            )}
          </Plot>
        </div>
      }
      readout={
        <div className="rounded border border-line/10 bg-ink-950 p-4">
          <p className="font-mono text-body-sm text-fg">{equation(line)}</p>
          <p className="mt-1 text-caption text-fg-muted">
            {shown ? c.bestLine(equation(BEST)) : c.legend}
          </p>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LineSliders line={line} onChange={change} />
          <Button variant="secondary" onClick={() => setShown(!shown)}>
            {shown ? c.hide : c.reveal}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.error} value={formatNumber(error, 0)} tone="accent" />
          <Figure
            label={shown ? c.smallest : c.lowest}
            value={formatNumber(shown ? SMALLEST : lowest, 0)}
          />
        </>
      }
    />
  );
}

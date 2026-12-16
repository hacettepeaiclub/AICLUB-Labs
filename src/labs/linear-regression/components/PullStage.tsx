import { useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button, Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { STUDENTS } from "../data";
import { fit, summarise } from "../engine";
import { HOURS, HOUR_TICKS, SCORES, SCORE_TICKS } from "./FitStage";
import { Dots, DrawnLine, INK, Misses, Plot } from "./Plot";
import { useEquation, useFixed } from "./shared";

/** The student at the mean, one halfway out, one at the edge. */
const PICKS = ["5", "7", "9"] as const;
type Pick = (typeof PICKS)[number];

const BEFORE = fit(STUDENTS);
const MEAN = summarise(STUDENTS).meanX;
const scoreOf = (pick: Pick) => STUDENTS.find((p) => p.x === Number(pick))!.y;

/**
 * Section 2 — one student's score, and what it does to everyone's line.
 *
 * The line is refitted at every step. The student at the mean can be moved
 * from 0 to 100 without turning the line at all, which is the half of
 * leverage that nobody expects; the one at the edge turns it.
 */
export function PullStage() {
  const lab = useLabCopy("linear-regression");
  const c = lab.pull;
  const { fixed, signed } = useFixed();
  const equation = useEquation();
  const [pick, setPick] = useState<Pick>("5");
  const [score, setScore] = useState(scoreOf("5"));

  const hours = Number(pick);
  const points = STUDENTS.map((p) => (p.x === hours ? { x: hours, y: score } : p));
  const line = fit(points);
  const turned = line.b - BEFORE.b;
  const original = scoreOf(pick);

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(pick, String(score), signed(turned, 2))}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <Plot
            label={c.plotLabel(equation(line))}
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
                <line
                  x1={scale.x(MEAN)}
                  x2={scale.x(MEAN)}
                  y1={scale.top}
                  y2={scale.bottom}
                  stroke={INK.faint(0.6)}
                  strokeDasharray="2 4"
                />
                <text x={scale.x(MEAN) + 6} y={scale.bottom - 8} fontSize="12" fill={INK.text()}>
                  {c.mean}
                </text>
                <DrawnLine
                  line={BEFORE}
                  scale={scale}
                  domain={HOURS}
                  stroke={INK.before()}
                  strokeWidth={1.5}
                  dashed
                />
                <Misses points={points.filter((p) => p.x === hours)} line={line} scale={scale} />
                <DrawnLine line={line} scale={scale} domain={HOURS} />
                <Dots points={points} scale={scale} />
                <circle
                  cx={scale.x(hours)}
                  cy={scale.y(original)}
                  r="5"
                  fill="none"
                  stroke={INK.before()}
                  strokeDasharray="2 2"
                />
                <circle
                  cx={scale.x(hours)}
                  cy={scale.y(score)}
                  r="9"
                  fill="none"
                  stroke={INK.miss()}
                  strokeWidth="2"
                />
              </>
            )}
          </Plot>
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
          <Segmented
            label={c.who}
            value={pick}
            options={PICKS.map((value) => ({ value, label: c.student(value) }))}
            onChange={(next) => {
              setPick(next);
              setScore(scoreOf(next));
            }}
          />
          <LabSlider label={c.slider} min={0} max={100} value={score} onChange={setScore} />
          <Button
            variant="secondary"
            onClick={() => setScore(original)}
            disabled={score === original}
          >
            {c.undo}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure
            label={c.turned}
            value={signed(turned, 2)}
            tone="accent"
            hint={c.turnedHint(fixed(BEFORE.b, 2), fixed(line.b, 2))}
          />
          <Figure
            label={c.lifted}
            value={signed(line.a + line.b * MEAN - (BEFORE.a + BEFORE.b * MEAN), 1)}
            hint={c.liftedHint}
          />
        </>
      }
    />
  );
}

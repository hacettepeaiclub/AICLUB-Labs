import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks";
import { Figure, LabSlider, Stage, Transport } from "@/components/lab";
import { Badge } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { useNumberFormat } from "@/lib/useNumberFormat";
import { cn } from "@/lib/cn";
import { gradient, type Point } from "../engine";
import {
  LANDSCAPES,
  LR_LIMIT_INDEX,
  landscapeFacts,
  learningRateAt,
  learningRateIndexOf,
  regimeAt,
  stepSizeFromTip,
  type LandscapeId,
} from "../landscape";
import { useDescentRun } from "../useDescentRun";
import { LandscapeCanvas, ObjectiveChart } from "./LandscapeCanvas";

/** How far past the stability limit the slider can reach. */
const LR_MAX_INDEX = Math.round(LR_LIMIT_INDEX * 1.3);

export const VIEW_EXTENT = 1.35;
export const TOLERANCE = 1e-3;
const MAX_STEPS = 300;

export interface Mark {
  key: string;
  /** Position along the slider track, 0–100. */
  position: number;
  label: string;
  value: string;
  strong?: boolean;
  /**
   * Second row. Section 4's two boundaries land on the same number when β = 0,
   * which is correct and would otherwise print one label on top of the other.
   * Stacking them keeps both readable and makes the coincidence legible.
   */
  row?: 0 | 1;
}

/**
 * Threshold marks under a step-size slider.
 *
 * Each mark carries its own value, so the strip is readable without colour,
 * and a mark near either end anchors its label inward instead of hanging off
 * the edge — which at 390px would push the page sideways.
 */
export function ThresholdMarks({ marks }: { marks: readonly Mark[] }) {
  const stacked = marks.some((m) => m.row === 1);
  return (
    <div className={cn("relative", stacked ? "h-[4.75rem]" : "h-9")} aria-hidden>
      <div className="absolute inset-x-0 top-0 h-px bg-line/10" />
      {marks.map((mark) => {
        const pos = Math.max(0, Math.min(100, mark.position));
        const edge = pos < 14 ? "start" : pos > 86 ? "end" : "middle";
        return (
          <div
            key={mark.key}
            className={cn(
              "absolute",
              // The second row starts below the first row's labels rather than
              // drawing a tick down through them.
              mark.row === 1 ? "top-9" : "top-0",
              edge === "start" && "translate-x-0 text-left",
              edge === "end" && "-translate-x-full text-right",
              edge === "middle" && "-translate-x-1/2 text-center",
            )}
            style={{ left: `${pos}%` }}
          >
            <div
              className={cn(
                "h-2 w-px",
                mark.strong ? "bg-accent" : "bg-fg-faint",
                edge === "start" && "mr-auto",
                edge === "end" && "ml-auto",
                edge === "middle" && "mx-auto",
              )}
            />
            <p className="mt-1 whitespace-nowrap text-overline uppercase text-fg-faint">
              {mark.label}
            </p>
            <p className="whitespace-nowrap font-mono text-overline text-fg-muted">{mark.value}</p>
          </div>
        );
      })}
    </div>
  );
}

export interface DescentStageProps {
  landscapeId: LandscapeId;
  /** Section 3 turns on the thresholds, the regime label and the loss curve. */
  detailed?: boolean;
  defaultLearningRateIndex: number;
  caption?: string;
}

/**
 * One landscape, one step size, one run.
 *
 * Section 1 uses the plain form: a map, a slider and a button, and no
 * vocabulary at all. Section 3 turns on everything the same stage can show —
 * the two thresholds marked on the slider track, the name of the regime the
 * current step size is in, and the objective plotted against step number.
 *
 * ## What the chassis changed
 *
 * The order used to be controls, then thresholds, then five figures, then the
 * map — so the surface a step size changes was the fourth block down, and on a
 * phone you moved the slider with the picture off-screen above you. It is now
 * one `Stage`: map, then the step slider and the transport, then the counters.
 *
 * The scrubber moved with it. It is the map's time axis and it used to sit
 * below everything else on the section, further from the picture it indexes
 * than any other control; it now sits in the readout strip directly under the
 * map, which is also where the threshold marks and the regime belong.
 */
export function DescentStage({
  landscapeId,
  detailed = false,
  defaultLearningRateIndex,
  caption,
}: DescentStageProps) {
  const g = useLabCopy("gradient-descent");
  const { formatNumber } = useNumberFormat();
  const reduced = useReducedMotion() ?? false;

  const preset = LANDSCAPES[landscapeId];
  const facts = landscapeFacts(preset.landscape);

  const [lrIndex, setLrIndex] = useState(defaultLearningRateIndex);
  const learningRate = learningRateAt(preset.landscape, lrIndex);
  const regime = regimeAt(lrIndex);
  // The visitor drops the ball wherever they like; the preset is only where
  // it starts the first time.
  const [start, setStart] = useState<Point>(preset.start);

  const run = useDescentRun({
    landscape: preset.landscape,
    start,
    config: { kind: "gd", learningRate },
    tolerance: TOLERANCE,
    maxSteps: MAX_STEPS,
    reduced,
  });
  const { view } = run;

  // Announced at transitions only — when a run settles or is rewound — never
  // once per frame while it is playing.
  const [announcement, setAnnouncement] = useState("");
  const settled = !run.playing && run.atEnd;
  useEffect(() => {
    if (settled) setAnnouncement(g.announce.finished(view.run.t, g.status[view.run.status]));
    else if (run.index === 0) setAnnouncement(g.announce.ready);
  }, [settled, run.index, view.run.t, view.run.status, g]);

  // The first step, to scale: where one step of size η from the start lands.
  const g0 = gradient(preset.landscape, start);
  const firstStep: Point = { x: start.x - learningRate * g0.x, y: start.y - learningRate * g0.y };

  // Dragging the arrow's tip sets η: see `stepSizeFromTip`.
  const stretch = (tip: Point) =>
    setLrIndex(
      Math.min(
        LR_MAX_INDEX,
        Math.max(
          1,
          learningRateIndexOf(preset.landscape, stepSizeFromTip(preset.landscape, start, tip)),
        ),
      ),
    );

  const summary = g.map.label(
    formatNumber(view.position.x, 3),
    formatNumber(view.position.y, 3),
    run.index,
    formatNumber(view.objective, 4),
    formatNumber(view.gradientNorm, 3),
    g.status[view.outcome],
  );

  const marks: Mark[] = [
    {
      key: "monotone",
      position: (LR_LIMIT_INDEX / 2 / LR_MAX_INDEX) * 100,
      label: g.rate.marks.monotone,
      value: formatNumber(facts.monotoneLimit, 5),
    },
    {
      key: "stability",
      position: (LR_LIMIT_INDEX / LR_MAX_INDEX) * 100,
      label: g.rate.marks.stability,
      value: formatNumber(facts.stabilityLimit, 5),
      strong: true,
    },
  ];

  return (
    <Stage
      width="full"
      caption={caption}
      announcement={announcement}
      viewport={
        <div
          className={
            detailed ? "grid gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:items-stretch" : ""
          }
        >
          <LandscapeCanvas
            landscape={preset.landscape}
            extent={VIEW_EXTENT}
            path={view.run.path}
            pathLength={view.shown + 1}
            start={start}
            current={view.position}
            diverged={view.status === "diverged"}
            step={{ from: start, to: firstStep }}
            label={`${summary} ${g.drop.mapHint}`}
            onMovePoint={setStart}
            homePoint={preset.start}
            onRelease={run.play}
            handles={[
              {
                id: "step",
                at: firstStep,
                label: g.drop.handleLabel,
                valueText: g.controls.learningRateValue(formatNumber(learningRate, 5)),
                onDrag: stretch,
                // Letting go of a longer step shows what it does.
                onDragEnd: run.play,
                onKey: (key) => {
                  const d =
                    key === "ArrowRight" || key === "ArrowUp"
                      ? 2
                      : key === "ArrowLeft" || key === "ArrowDown"
                        ? -2
                        : 0;
                  if (!d) return false;
                  setLrIndex((i) => Math.min(LR_MAX_INDEX, Math.max(1, i + d)));
                  return true;
                },
              },
            ]}
          />
          {detailed && (
            /* Secondary read, so it is capped on a phone: the map keeps its
               full square and the chart takes what is left. */
            <ObjectiveChart
              series={view.series}
              count={view.count}
              tolerance={TOLERANCE}
              cursor={view.shown}
              label={g.chart.label(formatNumber(view.objective, 4), run.index)}
              className="h-32 md:h-auto"
            />
          )}
        </div>
      }
      readout={
        <div className="space-y-2">
          {detailed && (
            <>
              <ThresholdMarks marks={marks} />
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <Badge>{g.rate.regimes[regime]}</Badge>
                <p className="text-caption text-fg-muted">{g.rate.regimeNote[regime]}</p>
              </div>
              {/* Landscape metadata, not a run figure: it does not change as
                  the run advances, and keeping it out of the figure row is
                  what holds that row at four. */}
              <p className="font-mono text-caption text-fg-faint">
                {g.figures.conditionNumber} {formatNumber(facts.conditionNumber, 0)}:{" "}
                {g.figures.conditionNumberHint}
              </p>
            </>
          )}
          {/* The map's time axis, against the map. */}
          <LabSlider
            label={g.controls.scrubber}
            value={run.index}
            min={0}
            max={Math.max(1, run.total)}
            onChange={run.setIndex}
            format={(value) => `${value} / ${run.total}`}
            valueText={(value) => g.controls.scrubberValue(value, run.total)}
          />
        </div>
      }
      primary={
        <div className="space-y-1.5">
          <p className="text-body-sm text-fg">{g.drop.instruction}</p>
          <p className="font-mono text-caption text-fg-muted">
            {detailed ? g.controls.learningRate : g.controls.stepSize} ={" "}
            {formatNumber(learningRate, 5)}
          </p>
        </div>
      }
      figures={
        <>
          <Figure label={g.figures.step} value={`${run.index} / ${run.total}`} />
          <Figure
            label={g.figures.objective}
            value={formatNumber(view.objective, 4)}
            tone="accent"
            hint={g.figures.objectiveHint}
          />
          <Figure label={g.figures.gradientNorm} value={formatNumber(view.gradientNorm, 3)} />
          <Figure label={g.figures.status} value={g.status[view.outcome]} />
        </>
      }
      secondaryLabel={g.drop.moreLabel}
      secondary={
        <>
          {/* The same two controls the map gives the hand, for a keyboard and
              for anyone who wants an exact value. */}
          <LabSlider
            label={detailed ? g.controls.learningRate : g.controls.stepSize}
            value={lrIndex}
            min={1}
            max={LR_MAX_INDEX}
            onChange={setLrIndex}
            format={() => formatNumber(learningRate, 5)}
            valueText={() => g.controls.learningRateValue(formatNumber(learningRate, 5))}
          />
          <Transport
            running={run.playing}
            onRun={run.play}
            onStep={run.stepOnce}
            onReset={() => {
              run.reset();
              setStart(preset.start);
            }}
            runLabel={g.controls.run}
            stepDisabled={run.atEnd}
          />
          {detailed && <p className="text-caption text-fg-faint">{g.rate.scope}</p>}
        </>
      }
    />
  );
}

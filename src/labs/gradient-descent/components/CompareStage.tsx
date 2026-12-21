import { useEffect, useState } from "react";
import { useReducedMotion } from "@/hooks";
import { Dial, Figure, LabSlider, Stage, Transport } from "@/components/lab";
import { useLabCopy } from "@/i18n/labs";
import { useNumberFormat } from "@/lib/useNumberFormat";
import type { OptimizerConfig, Point } from "../engine";
import {
  LANDSCAPES,
  LR_LIMIT_INDEX,
  landscapeFacts,
  learningRateAt,
  momentumLimitIndex,
  type LandscapeId,
} from "../landscape";
import { useDescentRuns, type RunView } from "../useDescentRun";
import { LandscapeCanvas } from "./LandscapeCanvas";
import { ThresholdMarks, TOLERANCE, VIEW_EXTENT } from "./DescentStage";

/** Far enough past the momentum boundary at the largest β to cross it. */
const LR_MAX_INDEX = 420;
const MAX_STEPS = 300;

export interface CompareStageProps {
  landscapeId: LandscapeId;
  defaultLearningRateIndex: number;
  defaultBeta: number;
  caption?: string;
}

/**
 * Section 4: plain descent and momentum, from the same point, at the same step
 * size, advancing in lockstep.
 *
 * Lockstep matters. If the two ran on a clock, finishing first would mean
 * being quicker to compute rather than needing fewer steps, and the comparison
 * would be about nothing. One index drives both; a run that has finished holds
 * at its last point while the other keeps going.
 *
 * Two boundaries are marked on the step-size track, and they are not the same
 * number. Plain descent needs η·max(a,b) < 2. The convention implemented here
 * — v ← βv + ∇f, θ ← θ − ηv — gives momentum η·max(a,b) < 2(1 + β), which is
 * *wider*. So momentum can take a larger step than plain descent, and what it
 * charges for the extra range is oscillation rather than blow-up.
 *
 * ## Why β is the primary control and η is not
 *
 * η is what section 3 was about, and repeating it here would make this section
 * a second helping of that one. The thing that carries this section's argument
 * is β: it is what moves the momentum limit along the step-size track, and
 * watching that mark slide right while the run gets shorter — and then longer
 * again — is the lesson. η keeps a useful default and goes in the disclosure.
 */
export function CompareStage({
  landscapeId,
  defaultLearningRateIndex,
  defaultBeta,
  caption,
}: CompareStageProps) {
  const g = useLabCopy("gradient-descent");
  const { formatNumber } = useNumberFormat();
  const reduced = useReducedMotion() ?? false;

  const preset = LANDSCAPES[landscapeId];
  const facts = landscapeFacts(preset.landscape);

  const [lrIndex, setLrIndex] = useState(defaultLearningRateIndex);
  const [betaPercent, setBetaPercent] = useState(Math.round(defaultBeta * 100));

  const learningRate = learningRateAt(preset.landscape, lrIndex);
  const beta = betaPercent / 100;
  // One ball for both maps: dropped on either, it starts both runs from there.
  const [start, setStart] = useState<Point>(preset.start);

  const configs: OptimizerConfig[] = [
    { kind: "gd", learningRate },
    { kind: "momentum", learningRate, beta },
  ];

  const runs = useDescentRuns({
    landscape: preset.landscape,
    start,
    configs,
    tolerance: TOLERANCE,
    maxSteps: MAX_STEPS,
    reduced,
  });

  const [plain, withMomentum] = runs.views;

  const [announcement, setAnnouncement] = useState("");
  const settled = !runs.playing && runs.atEnd;
  useEffect(() => {
    if (!settled || !plain || !withMomentum) return;
    setAnnouncement(
      g.momentumSection.announce(
        plain.run.t,
        g.status[plain.run.status],
        withMomentum.run.t,
        g.status[withMomentum.run.status],
      ),
    );
  }, [settled, plain, withMomentum, g]);

  const momentumIndex = momentumLimitIndex(beta);

  return (
    <>
      <Stage
        width="full"
        secondaryLabel={g.controls.stepSizeAndScale}
        caption={caption}
        announcement={announcement}
        viewport={
          <div className="grid gap-3 sm:grid-cols-2">
            <ComparePanel
              title={g.optimizers.gd}
              view={plain}
              landscapeId={landscapeId}
              index={runs.index}
              start={start}
              onPlace={setStart}
              onRelease={runs.play}
            />
            <ComparePanel
              title={g.optimizers.momentum}
              view={withMomentum}
              landscapeId={landscapeId}
              index={runs.index}
              start={start}
              onPlace={setStart}
              onRelease={runs.play}
              highlight
            />
          </div>
        }
        readout={
          <div className="space-y-2">
            {/* Both stability boundaries, on the same scale as the step-size
                slider in the disclosure. The momentum mark moves as β changes,
                and that movement is the lesson. It sits on its own row because
                at β = 0 the two are the same number — which is true, and would
                otherwise print one label over the other. */}
            <ThresholdMarks
              marks={[
                {
                  key: "plain",
                  position: (LR_LIMIT_INDEX / LR_MAX_INDEX) * 100,
                  label: g.momentumSection.marks.plain,
                  value: formatNumber(facts.stabilityLimit, 5),
                },
                {
                  key: "momentum",
                  position: (momentumIndex / LR_MAX_INDEX) * 100,
                  label: g.momentumSection.marks.momentum,
                  value: formatNumber(learningRateAt(preset.landscape, momentumIndex), 5),
                  strong: true,
                  row: 1,
                },
              ]}
            />
            <LabSlider
              label={g.controls.scrubber}
              value={runs.index}
              min={0}
              max={Math.max(1, runs.total)}
              onChange={runs.setIndex}
              format={(value) => `${value} / ${runs.total}`}
              valueText={(value) => g.controls.scrubberValue(value, runs.total)}
            />
          </div>
        }
        primary={
          <div className="flex items-center gap-5">
            {/* How much of the last step the ball keeps: a dial rather than a
                track, because β is an amount of carrying-over, and turning it
                up is the gesture. */}
            <Dial
              label={g.controls.beta}
              value={betaPercent}
              min={0}
              max={95}
              step={5}
              onChange={setBetaPercent}
              format={() => formatNumber(beta, 2)}
              valueText={() => g.controls.betaValue(formatNumber(beta, 2))}
            />
            <p className="max-w-[15rem] text-caption text-fg-muted">{g.drop.momentumHint}</p>
          </div>
        }
        secondary={
          <>
            <LabSlider
              label={g.controls.learningRate}
              value={lrIndex}
              min={1}
              max={LR_MAX_INDEX}
              onChange={setLrIndex}
              format={() => formatNumber(learningRate, 5)}
              valueText={() => g.controls.learningRateValue(formatNumber(learningRate, 5))}
            />
            <Transport
              running={runs.playing}
              onRun={runs.play}
              onStep={runs.stepOnce}
              onReset={() => {
                runs.reset();
                setStart(preset.start);
              }}
              runLabel={g.controls.run}
              stepDisabled={runs.atEnd}
            />
          </>
        }
      />
    </>
  );
}

function ComparePanel({
  title,
  view,
  landscapeId,
  index,
  start,
  onPlace,
  onRelease,
  highlight = false,
}: {
  title: string;
  view: RunView | undefined;
  landscapeId: LandscapeId;
  index: number;
  start: Point;
  onPlace: (point: Point) => void;
  onRelease: () => void;
  highlight?: boolean;
}) {
  const g = useLabCopy("gradient-descent");
  const { formatNumber } = useNumberFormat();
  const preset = LANDSCAPES[landscapeId];
  if (!view) return null;

  return (
    <div className="min-w-0 space-y-2">
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-body-sm font-semibold text-fg">{title}</h3>
        <p className="font-mono text-caption text-fg-muted">
          {g.figures.stepsTaken(Math.min(index, view.count - 1))}
        </p>
      </div>
      <LandscapeCanvas
        landscape={preset.landscape}
        extent={VIEW_EXTENT}
        path={view.run.path}
        pathLength={view.shown + 1}
        start={start}
        current={view.position}
        diverged={view.status === "diverged"}
        onMovePoint={onPlace}
        onRelease={onRelease}
        homePoint={preset.start}
        sizeClass="h-40 w-full sm:aspect-square sm:h-auto"
        label={g.map.label(
          formatNumber(view.position.x, 3),
          formatNumber(view.position.y, 3),
          view.shown,
          formatNumber(view.objective, 4),
          formatNumber(view.gradientNorm, 3),
          g.status[view.outcome],
        )}
      />
      <div className="flex flex-wrap items-start gap-x-8 gap-y-2">
        <Figure
          label={g.figures.objective}
          value={formatNumber(view.objective, 4)}
          tone={highlight ? "accent" : "default"}
        />
        <Figure label={g.figures.status} value={g.status[view.outcome]} />
      </div>
    </div>
  );
}

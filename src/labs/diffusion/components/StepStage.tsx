import { useEffect, useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useReducedMotion } from "@/hooks";
import { useLabCopy } from "@/i18n/labs";
import { JUMPS, STEP_SEED } from "../data";
import { denoise, estimate, noise, schedule } from "../engine";
import { Odds } from "./Odds";
import { Panel } from "./Pixels";

/**
 * Section 2: back from pure noise, in one jump or in sixty.
 *
 * The sample is worked out again from its noise for every step shown, so
 * there is nothing to fall out of date: changing the number of steps can only
 * give the picture those steps give.
 */
export function StepStage() {
  const t = useLabCopy("diffusion");
  const c = t.steps;
  const reduced = useReducedMotion() ?? false;
  const [choice, setChoice] = useState(0);
  const [done, setDone] = useState(0);
  const [running, setRunning] = useState(false);
  const [seed, setSeed] = useState(STEP_SEED);
  const count = JUMPS[choice]!;
  const stops = useMemo(() => schedule(count), [count]);
  const start = useMemo(() => noise(seed), [seed]);
  const sample = useMemo(() => denoise(start, stops.slice(0, done + 1)), [start, stops, done]);
  const finished = done === count;
  // At the end there is nothing left to estimate: show the estimate that the
  // last step was made from.
  const before = Math.min(done, count - 1);
  const { clean, weights } = useMemo(
    () => estimate(denoise(start, stops.slice(0, before + 1)), stops[before]!),
    [start, stops, before],
  );
  const likely = weights.indexOf(Math.max(...weights));
  const percent = t.percent(weights[likely]!);

  useEffect(() => {
    if (!running) return;
    if (finished) {
      setRunning(false);
      return;
    }
    const timer = setTimeout(() => setDone(done + 1), Math.min(400, 2400 / count));
    return () => clearTimeout(timer);
  }, [running, finished, done, count]);

  const restart = () => {
    setDone(0);
    setRunning(false);
  };

  return (
    <Stage
      caption={c.caption}
      announcement={finished ? c.announce(count, t.shapes[likely]!, percent) : ""}
      viewport={
        <div className="grid grid-cols-2 gap-2">
          <Panel
            title={done === 0 ? c.start : finished ? c.result : c.sample}
            label={done === 0 ? c.start : c.sampleLabel(done, count)}
            values={sample}
          />
          <Panel
            title={c.estimate}
            label={c.estimateLabel(t.shapes[likely]!, percent)}
            values={clean}
            tone="fgMuted"
          />
        </div>
      }
      readout={<Odds weights={weights} />}
      primary={
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            <Button
              disabled={finished || running}
              onClick={() => (reduced ? setDone(count) : setRunning(true))}
            >
              {c.run}
            </Button>
            <Button
              variant="secondary"
              disabled={finished || running}
              onClick={() => setDone(done + 1)}
            >
              {c.one}
            </Button>
          </div>
          <LabSlider
            label={c.count}
            min={0}
            max={JUMPS.length - 1}
            value={choice}
            onChange={(value) => {
              setChoice(value);
              restart();
            }}
            format={(i) => String(JUMPS[i])}
            valueText={(i) => String(JUMPS[i])}
          />
          <div className="flex flex-wrap gap-2">
            <Button variant="secondary" disabled={done === 0} onClick={restart}>
              {c.again}
            </Button>
            <Button
              variant="secondary"
              onClick={() => {
                setSeed(seed + 1);
                restart();
              }}
            >
              {t.newNoise}
            </Button>
          </div>
        </div>
      }
      figures={
        <>
          <Figure label={c.left} value={String(count - done)} />
          <Figure label={c.likely} value={percent} tone="accent" hint={t.shapes[likely]} />
        </>
      }
    />
  );
}

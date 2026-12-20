import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button, Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { NOISE_SEED, NOISE_STEP } from "../data";
import { alpha, corrupt, estimate, SHAPES, STEPS, TEMPLATES } from "../engine";
import { Odds } from "./Odds";
import { Panel } from "./Pixels";

/**
 * Section 1: the forward process.
 *
 * The reader's eye and the model read the same image. The model's certainty
 * is beside it, so the step where the shape stops being there at all can be
 * told apart from the step where it merely becomes hard to see.
 */
export function NoiseStage() {
  const t = useLabCopy("diffusion");
  const c = t.noise;
  const [shape, setShape] = useState(0);
  const [step, setStep] = useState(NOISE_STEP);
  const [seed, setSeed] = useState(NOISE_SEED);
  const sample = useMemo(() => corrupt(TEMPLATES[shape]!, step, seed), [shape, step, seed]);
  const { weights } = useMemo(() => estimate(sample, step), [sample, step]);
  const likely = weights.indexOf(Math.max(...weights));
  const guess = `${t.shapes[likely]}, ${t.percent(weights[likely]!)}`;

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(step, guess)}
      viewport={
        <div className="grid grid-cols-2 gap-2">
          <Panel
            title={c.clean}
            label={t.shapes[shape]!}
            values={TEMPLATES[shape]!}
            tone="fgMuted"
          />
          <Panel
            title={c.noisy(step)}
            label={c.noisyLabel(t.shapes[shape]!, step)}
            values={sample}
          />
        </div>
      }
      readout={<Odds weights={weights} />}
      primary={
        <div className="space-y-4">
          <LabSlider
            label={c.step}
            min={0}
            max={STEPS}
            value={step}
            onChange={setStep}
            format={String}
          />
          <Segmented
            label={t.shape}
            value={String(shape)}
            onChange={(value) => setShape(Number(value))}
            options={SHAPES.map((_, i) => ({ value: String(i), label: t.shapes[i]! }))}
          />
          <Button variant="secondary" onClick={() => setSeed(seed + 1)}>
            {t.newNoise}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.signal} value={t.percent(alpha(step))} hint={c.signalHint} />
          <Figure label={c.guess} value={guess} tone="accent" hint={c.guessHint} />
        </>
      }
    />
  );
}

import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { KNOWN_SEED, KNOWN_STEP } from "../data";
import { corrupt, denoise, nearest, schedule, SHAPES, STEPS, TEMPLATES } from "../engine";
import { Panel } from "./Pixels";

/**
 * Section 3: a model cannot return what it does not know.
 *
 * The noisy image is made from a shape the reader can take out of the model's
 * knowledge. Even where the shape is still plain to see, what comes back is
 * one of the shapes that are left.
 */
export function KnownStage() {
  const t = useLabCopy("diffusion");
  const c = t.known;
  const [shape, setShape] = useState(0);
  const [known, setKnown] = useState<readonly number[]>([1, 1, 1, 1]);
  const [step, setStep] = useState(KNOWN_STEP);
  const sample = useMemo(() => corrupt(TEMPLATES[shape]!, step, KNOWN_SEED), [shape, step]);
  const result = useMemo(() => denoise(sample, schedule(step, step), known), [sample, step, known]);
  const name = t.shapes[nearest(result).shape]!;
  const same = nearest(result).shape === shape;
  const last = known.filter((k) => k > 0).length === 1;

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(t.shapes[shape]!, name)}
      viewport={
        <div className="grid grid-cols-2 gap-2">
          <Panel
            title={c.noisy}
            label={t.noise.noisyLabel(t.shapes[shape]!, step)}
            values={sample}
          />
          <Panel title={c.result} label={name} values={result} />
        </div>
      }
      primary={
        <div className="space-y-4">
          <fieldset>
            <legend className="mb-2 text-caption font-medium text-fg-muted">{c.known}</legend>
            <div className="grid grid-cols-2 gap-2">
              {SHAPES.map((id, i) => (
                <label key={id} className="flex min-h-11 items-center gap-3 text-body-sm text-fg">
                  <input
                    type="checkbox"
                    checked={known[i]! > 0}
                    // One shape has to stay, or there is nothing to estimate from.
                    disabled={last && known[i]! > 0}
                    onChange={(event) =>
                      setKnown(known.map((k, j) => (j === i ? Number(event.target.checked) : k)))
                    }
                  />
                  {t.shapes[i]}
                </label>
              ))}
            </div>
          </fieldset>
          <Segmented
            label={c.source}
            value={String(shape)}
            onChange={(value) => setShape(Number(value))}
            options={SHAPES.map((_, i) => ({ value: String(i), label: t.shapes[i]! }))}
          />
          <LabSlider
            label={t.noise.step}
            min={5}
            max={STEPS}
            step={5}
            value={step}
            onChange={setStep}
            format={String}
          />
        </div>
      }
      figures={
        <Figure label={c.returned} value={name} tone="accent" hint={same ? c.same : c.other} />
      }
    />
  );
}

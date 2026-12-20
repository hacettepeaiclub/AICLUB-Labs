import { useMemo, useState } from "react";
import { Button } from "@/components/ui";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { useLabCopy } from "@/i18n/labs";
import { MAP_SIZE } from "../data";
import { accuracy, dataset, predict, regions } from "../engine";
import { Example, RegionMap } from "./RegionMap";

/** Section 1: fit, look at points the model has not met, then test once. */
export function ExperimentStage() {
  const t = useLabCopy("generalization");
  const [k, setK] = useState(1);
  const [count, setCount] = useState(32);
  const [noise, setNoise] = useState(0.15);
  const [seed, setSeed] = useState(71);
  const [reveal, setReveal] = useState(false);
  const [validationSeen, setValidationSeen] = useState(false);
  const [tested, setTested] = useState(false);
  const training = useMemo(() => dataset(seed, count, noise), [seed, count, noise]);
  const validation = useMemo(() => dataset(seed + 10000, 80, noise), [seed, noise]);
  const testing = useMemo(() => dataset(seed + 20000, 160, noise), [seed, noise]);
  const cells = useMemo(() => regions(training, k, MAP_SIZE), [training, k]);
  const trainScore = accuracy(training, training, k);
  const validScore = reveal ? accuracy(training, validation, k) : null;
  const testScore = tested ? accuracy(training, testing, k) : null;
  const points = tested ? testing : reveal ? validation : training;
  const percent = (n: number) => t.percent(Math.round(n * 100));
  return (
    <Stage
      width="full"
      caption={t.scope}
      announcement={tested ? t.finalNote : reveal ? t.revealed : ""}
      viewport={
        <div className="rounded-lg border border-line/20 bg-ink-900 p-3">
          <p className="mb-3 text-overline uppercase text-fg-muted">
            {tested ? t.test : reveal ? t.validation : t.training}
          </p>
          <RegionMap cells={cells} label={t.map}>
            {points.map((p, i) => (
              <Example key={i} point={p} wrong={predict(training, p.x, p.y, k) !== p.label} />
            ))}
          </RegionMap>
          <p className="mt-3 text-caption text-fg-muted">{t.legend}</p>
        </div>
      }
      primary={
        <div className="space-y-4">
          <fieldset disabled={tested} className="space-y-4 disabled:opacity-50">
            <legend className="sr-only">{t.settings}</legend>
            <LabSlider
              label={t.neighbours}
              min={1}
              max={Math.min(21, count - 1)}
              step={2}
              value={k}
              onChange={setK}
              format={() => String(k)}
            />
            <p className="text-body-sm text-fg-muted">{t.kHint}</p>
          </fieldset>
          <Button
            disabled={tested}
            variant="secondary"
            onClick={() => {
              setValidationSeen(true);
              setReveal(!reveal);
            }}
          >
            {reveal ? t.hide : t.show}
          </Button>
          <Button disabled={!reveal || tested} onClick={() => setTested(true)}>
            {t.lock}
          </Button>
          {tested && <p className="text-body-sm text-fg-muted">{t.finalNote}</p>}
          <Button
            variant="ghost"
            onClick={() => {
              setSeed(seed + 1);
              setTested(false);
              setReveal(false);
              setValidationSeen(false);
              setK(1);
            }}
          >
            {t.newData}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={t.training} value={percent(trainScore)} />
          <Figure label={t.validation} value={validScore === null ? "—" : percent(validScore)} />
          <Figure label={t.test} value={testScore === null ? "—" : percent(testScore)} />
        </>
      }
      secondaryLabel={t.dataSettings}
      secondaryCollapsible
      secondary={
        <fieldset disabled={tested || validationSeen} className="space-y-4 disabled:opacity-50">
          <legend className="sr-only">{t.dataSettings}</legend>
          <LabSlider
            label={t.samples}
            min={16}
            max={96}
            step={8}
            value={count}
            onChange={(value) => {
              setCount(value);
              setK(Math.min(k, value - 1));
            }}
            format={() => String(count)}
          />
          <LabSlider
            label={t.noise}
            min={0}
            max={0.3}
            step={0.05}
            value={noise}
            onChange={setNoise}
            format={() => percent(noise)}
          />
          <p className="text-caption text-fg-muted">{t.dataHint}</p>
        </fieldset>
      }
    />
  );
}

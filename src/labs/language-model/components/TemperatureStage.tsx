import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { useFormat } from "@/lib/useFormat";
import { heat, isFinished, predict, toText, write, type LanguageModel } from "../engine";
import type { LabText } from "../texts";
import { OptionBars } from "./OptionBars";
import { ORDER } from "./WriteStage";

const SENTENCES = 8;

/**
 * Section 3 — the same counts, a different pick.
 *
 * Eight sentences are written at once because temperature cannot be seen in
 * one: what it changes is how often the eight agree. They keep their draws
 * while the slider moves, so a sentence that changes was changed by the
 * temperature and not by new luck; new luck is the button's job.
 */
export function TemperatureStage({ model, text }: { model: LanguageModel; text: LabText }) {
  const c = useLabCopy("language-model").temperature;
  const { formatNumber, formatPercent } = useFormat();
  const [temperature, setTemperature] = useState(1);
  const [batch, setBatch] = useState(0);

  const counted = useMemo(() => predict(model, text.start, ORDER).options, [model, text]);
  const heated = useMemo(() => heat(counted, temperature), [counted, temperature]);
  const sentences = useMemo(
    () =>
      Array.from({ length: SENTENCES }, (_, i) =>
        write(model, text.start, {
          order: ORDER,
          temperature,
          seed: batch * SENTENCES + i + 1,
        }),
      ),
    [model, text, temperature, batch],
  );
  const different = new Set(sentences.map(toText)).size;
  const top = heated[0]!;

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(
        formatNumber(temperature, 1),
        top.word,
        formatPercent(top.probability),
        different,
        SENTENCES,
      )}
      viewport={
        <div className="space-y-4">
          <div className="rounded border border-line/10 bg-ink-950 p-4 sm:p-5">
            <p className="mb-4 text-body-sm text-fg-muted">{c.barsLabel}</p>
            <OptionBars options={heated} before={counted} label={c.listLabel} />
            <p className="mt-4 text-caption text-fg-faint">{c.tick}</p>
          </div>
          <div className="rounded border border-line/10 bg-ink-950 p-4 sm:p-5">
            <p className="text-body-sm text-fg-muted">{c.sentencesLabel}</p>
            <ol className="mt-3 space-y-2">
              {sentences.map((words, i) => (
                <li key={i} className="flex gap-3 text-body-sm text-fg">
                  <span aria-hidden className="w-4 shrink-0 text-fg-faint">
                    {i + 1}
                  </span>
                  <span className="min-w-0">
                    {toText(words)}
                    {!isFinished(words) && "…"}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LabSlider
            label={c.slider}
            value={temperature}
            min={0.1}
            max={2}
            step={0.1}
            onChange={setTemperature}
            format={(value) => formatNumber(value, 1)}
          />
          <p className="min-h-14 text-caption text-fg-muted">
            {temperature < 1 ? c.cold : temperature > 1 ? c.hot : c.neutral}
          </p>
          <Button variant="secondary" onClick={() => setBatch(batch + 1)}>
            {c.again}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure label={c.different} value={`${different} / ${SENTENCES}`} tone="accent" />
          <Figure label={c.top} value={formatPercent(top.probability)} hint={top.word} />
        </>
      }
    />
  );
}

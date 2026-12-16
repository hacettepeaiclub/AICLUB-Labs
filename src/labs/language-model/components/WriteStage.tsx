import { useMemo, useRef, useState } from "react";
import { Figure, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { createRng } from "@/lib/random";
import { useFormat } from "@/lib/useFormat";
import { STOP, draw, isCopy, isFinished, predict, toText, type LanguageModel } from "../engine";
import type { LabText } from "../texts";
import { OptionBars } from "./OptionBars";

/** How many of the last words it looks at here. The next section changes it. */
export const ORDER = 2;
const SEED = 7;
/** One row of the list, in rem: its 44px and the gap under it. */
const ROW = 3;

/**
 * Section 1 — the loop, with the visitor inside it.
 *
 * Nothing here runs on its own. The visitor is the part of a language model
 * that picks, and can hand that part back with one button, so "probability,
 * pick, append, again" is something they have done before it is named.
 *
 * The list keeps the height of the longest one this text can produce. Without
 * that the buttons under it, which a phone visitor presses over and over,
 * moved after every word.
 */
export function WriteStage({ model, text }: { model: LanguageModel; text: LabText }) {
  const lab = useLabCopy("language-model");
  const c = lab.write;
  const { formatPercent } = useFormat();
  const rng = useRef(createRng(SEED));
  const [written, setWritten] = useState<readonly string[]>(text.start);
  const [announcement, setAnnouncement] = useState("");

  const prediction = useMemo(() => predict(model, written, ORDER), [model, written]);
  const tallest = useMemo(
    () =>
      Math.max(
        ...model.sentences.flatMap((words) =>
          words.map((_, i) => predict(model, words.slice(0, i), ORDER).options.length),
        ),
      ),
    [model],
  );
  const finished = isFinished(written);
  const best = prediction.options[0];
  const named = (word: string) => (word === STOP ? lab.bars.stop : word);

  const add = (word: string) => {
    const next = [...written, word];
    setWritten(next);
    setAnnouncement(
      word === STOP
        ? c.announceDone(toText(next), isCopy(model, next))
        : c.announceAdded(word, predict(model, next, ORDER).options.length),
    );
  };
  const undo = () => {
    setWritten(written.slice(0, -1));
    setAnnouncement(c.announceUndone);
  };
  const restart = () => {
    setWritten(text.start);
    setAnnouncement(c.announceRestart);
  };

  return (
    <Stage
      caption={lab.honesty(model.sentences.length)}
      announcement={announcement}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-4 sm:p-5">
          <p className="text-overline uppercase text-fg-faint">{c.sentenceLabel}</p>
          <p className="mt-2 min-h-14 text-title text-fg">
            {toText(written)}
            {!finished && (
              <span aria-hidden className="text-accent">
                {written.length > 0 && " "}▁
              </span>
            )}
          </p>
          <div className="mt-4" style={{ minHeight: `${tallest * ROW + 2}rem` }}>
            <p className="mb-3 text-body-sm text-fg-muted">
              {finished
                ? isCopy(model, written)
                  ? c.copied
                  : c.original
                : c.optionsLabel(prediction.options.length)}
            </p>
            {!finished && (
              <OptionBars options={prediction.options} label={c.listLabel} onPick={add} />
            )}
          </div>
        </div>
      }
      primary={
        <div className="flex flex-wrap gap-2">
          <Button
            onClick={() => (finished ? restart() : add(draw(prediction.options, rng.current())))}
          >
            {finished ? c.restart : c.draw}
          </Button>
          <Button variant="ghost" onClick={undo} disabled={written.length <= text.start.length}>
            {c.undo}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure
            label={c.candidates}
            value={finished ? "0" : String(prediction.options.length)}
            tone="accent"
          />
          <Figure
            label={c.mostLikely}
            value={finished || !best ? "–" : formatPercent(best.probability)}
            hint={finished || !best ? undefined : named(best.word)}
          />
        </>
      }
    />
  );
}

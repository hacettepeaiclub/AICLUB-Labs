import { useEffect, useMemo, useRef, useState } from "react";
import { Figure, Stage } from "@/components/lab";
import { Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { isCopy, predict, toText, write, type LanguageModel, type Match } from "../engine";
import { PROMPT_IDS, type LabText, type PromptId } from "../texts";
import { OptionBars } from "./OptionBars";

const ORDERS = ["1", "2", "3"] as const;
type Order = (typeof ORDERS)[number];
/** The sentences written at each setting. The same draws for all three. */
const SEEDS = [1, 2, 3, 4];

/**
 * The model's whole text, with every place the current count came from.
 *
 * The words looked for are tinted; the word that followed is underlined as
 * well, so the two are told apart without colour.
 */
function Corpus({
  model,
  matches,
  back,
  label,
}: {
  model: LanguageModel;
  matches: readonly Match[];
  back: number;
  label: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const marks = useMemo(() => {
    const map = new Map<string, "context" | "next">();
    for (const { sentence, next } of matches) {
      for (let i = Math.max(0, next - back); i < next; i++) {
        if (!map.has(`${sentence}:${i}`)) map.set(`${sentence}:${i}`, "context");
      }
      map.set(`${sentence}:${next}`, "next");
    }
    return map;
  }, [matches, back]);

  // On a phone the text is taller than its box: bring the first match into it.
  useEffect(() => {
    const first = box.current?.querySelector<HTMLElement>("mark");
    if (box.current && first) box.current.scrollTop = Math.max(0, first.offsetTop - 40);
  }, [marks]);

  return (
    <div
      ref={box}
      role="group"
      aria-label={label}
      tabIndex={0}
      className="relative overflow-y-auto rounded border border-line/10 bg-ink-950 p-4 text-caption leading-relaxed text-fg-muted"
      style={{ maxHeight: "16rem" }}
    >
      {model.sentences.map((words, sentence) => (
        <span key={sentence}>
          {words.map((word, i) => {
            const mark = marks.get(`${sentence}:${i}`);
            const last = i === words.length - 1;
            return (
              <span key={i}>
                {i > 0 && !last && " "}
                {mark ? (
                  <mark
                    className={
                      mark === "next"
                        ? "bg-transparent font-semibold text-accent underline"
                        : "bg-accent/15 text-fg"
                    }
                  >
                    {word}
                  </mark>
                ) : (
                  word
                )}
              </span>
            );
          })}{" "}
        </span>
      ))}
    </div>
  );
}

/**
 * Section 2 — where a percentage comes from.
 *
 * The lever is how far back the model looks. One word back, it has plenty to
 * count and no idea what the sentence is about; three words back, it knows
 * and has hardly anything left to count, so what it writes is mostly the text
 * itself. The sentences under the counts are there for that second half,
 * which the counts alone do not show.
 */
export function CountStage({ model, text }: { model: LanguageModel; text: LabText }) {
  const lab = useLabCopy("language-model");
  const c = lab.count;
  const [order, setOrder] = useState<Order>("1");
  const [prompt, setPrompt] = useState<PromptId>("wide");
  const back = Number(order);

  const written = text.prompts[prompt];
  const { asked, used, matches, options } = useMemo(
    () => predict(model, written, back),
    [model, written, back],
  );
  const samples = useMemo(
    () => SEEDS.map((seed) => write(model, text.start, { order: back, temperature: 1, seed })),
    [model, text, back],
  );
  const unused = written.slice(0, written.length - used.length);

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(used.join(" "), matches.length, options.length)}
      viewport={
        <div className="space-y-4">
          <Corpus model={model} matches={matches} back={used.length} label={c.textLabel} />
          <div>
            <p className="text-title text-fg">
              <span className="text-fg-faint">{unused.join(" ")}</span>{" "}
              <span className="bg-accent/15">{used.join(" ")}</span>{" "}
              <span aria-hidden className="text-accent">
                ▁
              </span>
            </p>
            <p className="mb-4 mt-1 min-h-11 text-body-sm text-fg-muted">
              {used.length < asked.length
                ? c.backedOff(asked.length, used.length)
                : c.looking(used.length)}
            </p>
            <div style={{ minHeight: "14rem" }}>
              <OptionBars options={options} label={c.listLabel} counts limit={5} />
            </div>
          </div>
        </div>
      }
      primary={
        <div className="space-y-4">
          <Segmented
            label={c.orderLabel}
            value={order}
            options={ORDERS.map((value) => ({ value, label: c.last(value) }))}
            onChange={setOrder}
          />
          <Segmented
            label={c.promptLabel}
            value={prompt}
            options={PROMPT_IDS.map((value) => ({ value, label: toText(text.prompts[value]) }))}
            onChange={setPrompt}
          />
        </div>
      }
      figures={
        <>
          <Figure label={c.found} value={String(matches.length)} tone="accent" hint={c.foundHint} />
          <Figure label={c.different} value={String(options.length)} />
        </>
      }
      readout={
        <div className="rounded border border-line/10 bg-ink-950 p-4">
          <p className="text-body-sm text-fg-muted">{c.samplesLabel(back)}</p>
          <ul className="mt-3 space-y-2">
            {samples.map((words, i) => (
              <li key={i} className="text-body-sm text-fg">
                {toText(words)}
                {!words.at(-1)?.endsWith(".") && "…"}{" "}
                <span className={isCopy(model, words) ? "text-fg-faint" : "text-accent"}>
                  {isCopy(model, words) ? c.copied : c.original}
                </span>
              </li>
            ))}
          </ul>
        </div>
      }
    />
  );
}

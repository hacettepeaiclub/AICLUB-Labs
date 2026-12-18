import { useEffect, useReducer, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { MODEL_STORAGE_KEY } from "@/calculator/storage";
import { track } from "@/app/analytics";
import { calculatorMeta } from "@/app/siteMeta";
import { useDocumentHead } from "@/app/useDocumentHead";
import { CALCULATOR_COPY } from "@/calculator/copy";
import { display } from "@/calculator/engine/machine";
import { initialBench, keysOf, lessonById, reduceBench } from "@/calculator/bench";
import { MODEL_IDS, MODELS } from "@/calculator/engine/models";
import type { ModelId } from "@/calculator/engine/types";
import type { Lesson } from "@/calculator/lessons";
import { CalcDevice } from "@/calculator/ui/CalcDevice";
import { summarize } from "@/calculator/ui/CalcScreen";
import { KeyChip, LessonPanel } from "@/calculator/ui/LessonPanel";
import { LabSection } from "@/components/lab/LabSection";
import { Badge, Segmented } from "@/components/ui";
import { useReducedMotion } from "@/hooks";
import { useLanguage, useT } from "@/i18n";
import { cn } from "@/lib/cn";

/**
 * "How to use my calculator": pick your model, then learn it one key at a time.
 *
 * ## Why it is here
 *
 * Students in the club's courses lose marks to their calculator rather than
 * to the mathematics: an angle in the wrong unit, a variance they cannot find
 * because there is no key for it, a matrix menu they have never opened. The
 * page teaches the device itself, on a simulation of the model they own.
 *
 * ## Why it is not a lab in the collection
 *
 * The collection is an argument with an order, from what a hash does to what
 * attention is, and the home page counts it. This page is a tool every lab
 * might need, so it has its own address and sits beside the collection rather
 * than inside it.
 *
 * ## How a lesson runs
 *
 * In a lesson, the calculator accepts only the key the lesson wants next and
 * lights it; any other key is refused with the name of the right one, so the
 * screen can never drift away from the text beside it. Free use takes every
 * key. "Show me" presses the remaining keys itself, a beat apart, or all at
 * once for a visitor who asked for less motion.
 */

// The page's state and every transition of it live in
// src/calculator/bench.ts, where they are tested without a browser.

/** A beat between keys when the lesson plays itself. */
const PLAY_MS = 350;

export function CalculatorPage() {
  const t = useT();
  const { language } = useLanguage();
  const copy = CALCULATOR_COPY[language];
  useDocumentHead(calculatorMeta(copy.title, copy.description, language));
  const reduced = useReducedMotion();
  const [bench, dispatch] = useReducer(reduceBench, undefined, () => initialBench());

  const model = MODELS[bench.model];
  const lesson = lessonById(bench.lesson);
  const keys = keysOf(bench);
  const inLesson = bench.practice === "lesson";
  const target = inLesson ? (keys[bench.progress] ?? null) : null;
  const view = display(bench.calc);

  // Remember the model: a student has one calculator and comes back with it.
  useEffect(() => {
    try {
      window.localStorage.setItem(MODEL_STORAGE_KEY, bench.model);
    } catch {
      // Not remembered; nothing else depends on it.
    }
  }, [bench.model]);

  // A lesson counts once, when its last key goes in.
  const lessonDone =
    inLesson && keys.length > 0 && bench.progress >= keys.length && lesson.done(bench.calc);
  const wasDone = useRef(lessonDone);
  useEffect(() => {
    if (lessonDone && !wasDone.current) {
      track("calc_lesson_done", { lesson: bench.lesson, model: bench.model });
    }
    wasDone.current = lessonDone;
  }, [lessonDone, bench.lesson, bench.model]);

  // "Show me": one key a beat, or the rest at once under reduced motion.
  useEffect(() => {
    if (!bench.playing) return;
    if (reduced) {
      dispatch({ type: "finish" });
      return;
    }
    const id = window.setTimeout(() => dispatch({ type: "advance" }), PLAY_MS);
    return () => window.clearTimeout(id);
  }, [bench.playing, bench.progress, reduced]);

  const notice =
    bench.calc.notice === "unsupported"
      ? copy.unsupported
      : bench.calc.notice === "full"
        ? copy.full
        : null;

  return (
    <div className="lab-workspace lab-console shell py-7 md:py-10">
      <nav aria-label={t.shell.breadcrumb} className="mb-6">
        <Link
          to="/"
          className="-my-3 inline-flex min-h-11 items-center rounded text-body-sm text-fg-muted transition-colors duration-fast hover:text-fg"
        >
          {t.shell.backToLabs}
        </Link>
      </nav>

      <header className="lab-header mb-9 max-w-prose">
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <Badge dotClassName="bg-accent">{copy.badge}</Badge>
          <Badge>{copy.minutes}</Badge>
        </div>
        <p className="mb-2 text-overline uppercase text-fg-faint">{copy.overline}</p>
        <h1 className="text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.025em] text-fg">
          {copy.title}
        </h1>
        <p className="mt-4 text-body text-fg-muted">{copy.description}</p>
      </header>

      <LabSection kicker={copy.pickKicker} title={copy.pickTitle} lede={copy.pickLede}>
        <Segmented
          label={copy.modelLabel}
          value={bench.model}
          options={MODEL_IDS.map((id) => ({
            value: id,
            label: MODELS[id].name,
          }))}
          onChange={(next) => dispatch({ type: "model", model: next })}
          className="max-w-2xl"
        />
        <p className="mt-2 text-caption text-fg-faint">{copy.sameKeys(model.siblings)}</p>
        <p className="mt-1 max-w-prose text-caption text-fg-faint">{copy.notListed}</p>
      </LabSection>

      <div className="calc-section" role="region" aria-label={copy.practiseTitle}>
        <LabSection
          kicker={copy.practiseKicker}
          title={copy.practiseTitle}
          lede={copy.practiseLede}
        >
          <div className="stage-chassis rounded-lg border border-line/15 bg-ink-800 p-3 md:p-5">
            <Segmented
              label={copy.practiceLabel}
              value={bench.practice}
              options={[
                { value: "lesson", label: copy.lessonMode },
                { value: "free", label: copy.freeMode },
              ]}
              onChange={(next) => dispatch({ type: "practice", practice: next })}
              className="mb-5 max-w-sm"
            />

            <div className="calc-bench">
              <div className="min-w-0 space-y-3">
                {/* On a phone the lesson panel is below the device; the step
                    you are on stays here, beside the keys it is about. */}
                {inLesson && target && (
                  <CurrentStep
                    text={currentStepText(lesson, bench.model, bench.progress, language)}
                    chip={<KeyChip model={model} id={target} state="next" />}
                    label={copy.nextKey}
                  />
                )}
                <CalcDevice
                  model={model}
                  view={view}
                  target={target}
                  onKey={(key) => dispatch({ type: "key", key })}
                  label={copy.device(model.name)}
                />
                <p aria-live="polite" className="sr-only">
                  {summarize(view)}
                </p>
                <p className={cn("calc-notice", notice ? "text-signal-amber" : "text-fg-faint")}>
                  {notice ?? (view.shift ? copy.shiftLabel : "")}
                </p>
              </div>

              {inLesson ? (
                <LessonPanel
                  copy={copy}
                  language={language}
                  model={model}
                  lesson={lesson}
                  progress={bench.progress}
                  miss={bench.miss}
                  playing={bench.playing}
                  completed={lesson.done(bench.calc)}
                  onPick={(id) => dispatch({ type: "lesson", id })}
                  onShowMe={() => dispatch({ type: "play" })}
                  onRestart={() => dispatch({ type: "restart" })}
                />
              ) : (
                <p className="max-w-prose text-body-sm text-fg-muted">{copy.freeHint}</p>
              )}
            </div>
          </div>
          <p className="mt-3 hidden max-w-prose text-body-sm text-fg-muted md:block">
            {copy.keyboardHint}
          </p>
          <p className="mt-3 max-w-prose text-caption text-fg-faint">{copy.disclaimer}</p>
        </LabSection>
      </div>
    </div>
  );
}

function currentStepText(
  lesson: Lesson,
  model: ModelId,
  progress: number,
  language: "en" | "tr",
): string {
  let at = 0;
  for (const step of lesson.steps[model] ?? []) {
    at += step.keys.length;
    if (progress < at) return step.say[language];
  }
  return "";
}

function CurrentStep({ text, chip, label }: { text: string; chip: ReactNode; label: string }) {
  return (
    <div className="calc-now">
      <p className="text-body-sm text-fg">{text}</p>
      <p className="mt-1.5 flex items-center gap-2 text-caption text-fg-muted">
        {label} {chip}
      </p>
    </div>
  );
}

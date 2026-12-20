import { initialState, press, type CalcState } from "./engine/machine";
import type { KeyId, ModelId } from "./engine/types";
import { LESSONS, type Lesson } from "./lessons";
import { isModelId, MODEL_STORAGE_KEY } from "./storage";

/**
 * The calculator page's state: which model, which lesson or mode, and what the
 * simulated calculator holds.
 *
 * Kept apart from the page so every transition can be tested without a
 * browser. The page renders a `Bench` and dispatches `BenchAction`s; nothing
 * here touches the DOM, and storage is read only by `initialBench`.
 *
 * ## The rules it enforces
 *
 * - In a lesson, only the key the lesson wants next goes in; any other is
 *   refused and named (`miss`), so the screen never drifts from the text.
 * - Free use takes every key.
 * - Changing model, lesson or mode starts over with a cleared calculator.
 */
export interface Bench {
  model: ModelId;
  lesson: string;
  practice: "lesson" | "free";
  calc: CalcState;
  progress: number;
  miss: KeyId | null;
  playing: boolean;
}

export type BenchAction =
  | { type: "key"; key: KeyId }
  | { type: "advance" }
  | { type: "finish" }
  | { type: "play" }
  | { type: "model"; model: ModelId }
  | { type: "lesson"; id: string }
  | { type: "practice"; practice: Bench["practice"] }
  | { type: "restart" };

/** The model a visitor gets before choosing one. */
export const DEFAULT_MODEL: ModelId = "fx991ex";

export const lessonById = (id: string): Lesson => LESSONS.find((l) => l.id === id) ?? LESSONS[0]!;

/** Every key of a lesson on a model, in order. */
export const keysOf = (bench: Pick<Bench, "lesson" | "model">): KeyId[] =>
  (lessonById(bench.lesson).steps[bench.model] ?? []).flatMap((step) => step.keys);

function restart(bench: Bench, changes: Partial<Bench> = {}): Bench {
  const next = { ...bench, ...changes };
  return {
    ...next,
    calc: initialState(next.model),
    progress: 0,
    miss: null,
    playing: false,
  };
}

export function reduceBench(bench: Bench, action: BenchAction): Bench {
  switch (action.type) {
    case "key": {
      const keys = keysOf(bench);
      const playing = false;
      if (bench.practice !== "lesson" || bench.progress >= keys.length) {
        return { ...bench, calc: press(bench.calc, action.key), miss: null, playing };
      }
      const expected = keys[bench.progress]!;
      if (action.key !== expected) return { ...bench, miss: expected, playing };
      return {
        ...bench,
        calc: press(bench.calc, expected),
        progress: bench.progress + 1,
        miss: null,
        playing,
      };
    }
    case "advance": {
      const expected = keysOf(bench)[bench.progress];
      if (!expected) return { ...bench, playing: false };
      return {
        ...bench,
        calc: press(bench.calc, expected),
        progress: bench.progress + 1,
        miss: null,
      };
    }
    case "finish": {
      const keys = keysOf(bench);
      const calc = keys.slice(bench.progress).reduce(press, bench.calc);
      return { ...bench, calc, progress: keys.length, miss: null, playing: false };
    }
    case "play":
      return { ...bench, playing: true, miss: null };
    case "model":
      return restart(bench, { model: action.model });
    case "lesson":
      return restart(bench, { lesson: action.id, practice: "lesson" });
    case "practice":
      return restart(bench, { practice: action.practice });
    case "restart":
      return restart(bench);
  }
}

/**
 * A fresh bench on the model this browser chose last, or the default one.
 * Storage that is blocked or holds something else leaves the default.
 *
 * `storage` is the browser's own unless given; `null` means none. The
 * browser's is looked up inside the guard, because reading
 * `window.localStorage` itself throws where storage is blocked.
 */
export function initialBench(storage?: Pick<Storage, "getItem"> | null): Bench {
  let model = DEFAULT_MODEL;
  try {
    const store =
      storage === undefined
        ? typeof window === "undefined"
          ? null
          : window.localStorage
        : storage;
    const stored = store?.getItem(MODEL_STORAGE_KEY);
    if (isModelId(stored)) model = stored;
  } catch {
    // Storage blocked: the default model stands.
  }
  return {
    model,
    lesson: LESSONS[0]!.id,
    practice: "lesson",
    calc: initialState(model),
    progress: 0,
    miss: null,
    playing: false,
  };
}

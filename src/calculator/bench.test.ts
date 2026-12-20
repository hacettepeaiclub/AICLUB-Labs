import { describe, expect, it } from "vitest";
import {
  DEFAULT_MODEL,
  initialBench,
  keysOf,
  lessonById,
  reduceBench,
  type Bench,
  type BenchAction,
} from "./bench";
import { initialState, pressAll } from "./engine/machine";
import { MODEL_IDS } from "./engine/models";
import type { KeyId } from "./engine/types";
import { LESSONS } from "./lessons";
import { MODEL_STORAGE_KEY } from "./storage";

const run = (bench: Bench, ...actions: BenchAction[]) => actions.reduce(reduceBench, bench);
const keys = (...ids: KeyId[]): BenchAction[] => ids.map((key) => ({ type: "key", key }));
const storage = (value: string | null) => ({ getItem: () => value });

const start = initialBench(null);
const lesson = start.lesson;
const lessonKeys = keysOf(start);

describe("initialBench", () => {
  it("starts on the first lesson of the default model with a clear calculator", () => {
    expect(start).toMatchObject({
      model: DEFAULT_MODEL,
      lesson: LESSONS[0]!.id,
      practice: "lesson",
      progress: 0,
      miss: null,
      playing: false,
    });
    expect(start.calc).toEqual(initialState(DEFAULT_MODEL));
  });

  it("takes the model this browser chose last", () => {
    const other = MODEL_IDS.find((id) => id !== DEFAULT_MODEL)!;
    expect(initialBench(storage(other)).model).toBe(other);
  });

  it("ignores a stored value that is not a model, and storage that throws", () => {
    expect(initialBench(storage("casio-9000")).model).toBe(DEFAULT_MODEL);
    const blocked = {
      getItem: () => {
        throw new Error("SecurityError");
      },
    };
    expect(initialBench(blocked).model).toBe(DEFAULT_MODEL);
  });

  it("falls back when reading window.localStorage itself throws", () => {
    const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
    const throwing = {};
    Object.defineProperty(throwing, "localStorage", {
      get() {
        throw new DOMException("The operation is insecure.", "SecurityError");
      },
    });
    Object.defineProperty(globalThis, "window", { value: throwing, configurable: true });
    try {
      expect(initialBench().model).toBe(DEFAULT_MODEL);
    } finally {
      if (previous) Object.defineProperty(globalThis, "window", previous);
      else delete (globalThis as { window?: unknown }).window;
    }
  });

  it("reads the browser's storage when none is given", () => {
    const other = MODEL_IDS.find((id) => id !== DEFAULT_MODEL)!;
    const previous = Object.getOwnPropertyDescriptor(globalThis, "window");
    Object.defineProperty(globalThis, "window", {
      value: { localStorage: storage(other) },
      configurable: true,
    });
    try {
      expect(initialBench().model).toBe(other);
    } finally {
      if (previous) Object.defineProperty(globalThis, "window", previous);
      else delete (globalThis as { window?: unknown }).window;
    }
    expect(MODEL_STORAGE_KEY).toBe("aiclub-labs-calculator-model");
  });
});

describe("reduceBench", () => {
  it("key, in a lesson: takes the expected key and moves on", () => {
    const next = run(start, ...keys(lessonKeys[0]!));
    expect(next.progress).toBe(1);
    expect(next.miss).toBeNull();
    expect(next.calc).toEqual(pressAll(initialState(start.model), [lessonKeys[0]!]));
  });

  it("key, in a lesson: refuses any other key and names the right one", () => {
    const wrong = (["7", "8", "9"] as KeyId[]).find((k) => k !== lessonKeys[0])!;
    const next = run(start, ...keys(wrong));
    expect(next.progress).toBe(0);
    expect(next.miss).toBe(lessonKeys[0]);
    expect(next.calc).toBe(start.calc);
  });

  it("key, in free use: takes every key and clears a refusal", () => {
    const free = run(start, { type: "practice", practice: "free" });
    const next = run({ ...free, miss: "eq" }, ...keys("7", "plus", "1", "eq"));
    expect(next.miss).toBeNull();
    expect(next.calc).toEqual(pressAll(initialState(start.model), ["7", "plus", "1", "eq"]));
  });

  it("key, after a lesson's last key: the calculator stays free to use", () => {
    const done = run(start, ...keys(...lessonKeys));
    expect(done.progress).toBe(lessonKeys.length);
    const after = run(done, ...keys("ac"));
    expect(after.progress).toBe(lessonKeys.length);
    expect(after.calc).toEqual(pressAll(done.calc, ["ac"]));
  });

  it("key: stops 'Show me'", () => {
    const playing = run(start, { type: "play" });
    expect(run(playing, ...keys(lessonKeys[0]!)).playing).toBe(false);
  });

  it("play: starts 'Show me' and clears a refusal", () => {
    expect(run({ ...start, miss: "eq" }, { type: "play" })).toMatchObject({
      playing: true,
      miss: null,
    });
  });

  it("advance: presses the next key itself, and stops at the end", () => {
    const one = run(start, { type: "play" }, { type: "advance" });
    expect(one.progress).toBe(1);
    expect(one.playing).toBe(true);
    const end = run(one, ...lessonKeys.slice(1).map((): BenchAction => ({ type: "advance" })));
    expect(end.progress).toBe(lessonKeys.length);
    expect(run(end, { type: "advance" }).playing).toBe(false);
  });

  it("finish: presses every remaining key at once", () => {
    const done = run(start, { type: "play" }, { type: "finish" });
    expect(done).toMatchObject({ progress: lessonKeys.length, playing: false, miss: null });
    expect(done.calc).toEqual(pressAll(initialState(start.model), lessonKeys));
    expect(lessonById(lesson).done(done.calc)).toBe(true);
  });

  it("model: starts over on the new model", () => {
    const other = MODEL_IDS.find((id) => id !== start.model)!;
    const next = run(start, ...keys(lessonKeys[0]!), { type: "model", model: other });
    expect(next).toMatchObject({ model: other, lesson, progress: 0, playing: false });
    expect(next.calc).toEqual(initialState(other));
  });

  it("lesson: opens another lesson from its first key, in lesson mode", () => {
    const other = LESSONS[1]!.id;
    const free = run(start, { type: "practice", practice: "free" }, ...keys("5"));
    const next = run(free, { type: "lesson", id: other });
    expect(next).toMatchObject({ lesson: other, practice: "lesson", progress: 0 });
    expect(next.calc).toEqual(initialState(start.model));
  });

  it("lesson: an unknown id falls back to the first lesson's keys", () => {
    expect(keysOf({ lesson: "no-such-lesson", model: start.model })).toEqual(lessonKeys);
  });

  it("practice: switches mode and starts over", () => {
    const next = run(start, ...keys(lessonKeys[0]!), { type: "practice", practice: "free" });
    expect(next).toMatchObject({ practice: "free", progress: 0, miss: null });
    expect(next.calc).toEqual(initialState(start.model));
  });

  it("restart: clears the calculator and the lesson's progress", () => {
    const next = run(start, ...keys(lessonKeys[0]!), { type: "restart" });
    expect(next).toMatchObject({ lesson, practice: "lesson", progress: 0 });
    expect(next.calc).toEqual(initialState(start.model));
  });
});

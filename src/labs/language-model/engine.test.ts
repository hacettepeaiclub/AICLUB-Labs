import { describe, expect, it } from "vitest";
import {
  MAX_WORDS,
  START,
  STOP,
  createModel,
  draw,
  findMatches,
  heat,
  isCopy,
  isFinished,
  predict,
  toText,
  write,
} from "./engine";
import { PROMPT_IDS, TEXTS } from "./texts";

const tiny = createModel("a b c. a b d. a b c. b a.");
const counts = (written: string[], order: number, model = tiny) =>
  Object.fromEntries(predict(model, written, order).options.map((o) => [o.word, o.count]));

describe("counting what comes next", () => {
  it("counts every word that followed the context, commonest first", () => {
    const { options, matches } = predict(tiny, ["a", "b"], 2);
    expect(options.map((o) => [o.word, o.count])).toEqual([
      ["c", 2],
      ["d", 1],
    ]);
    expect(matches).toHaveLength(3);
    expect(options[0]!.probability).toBeCloseTo(2 / 3);
  });

  it("looks only as far back as it is told", () => {
    expect(counts(["a", "b"], 1)).toEqual({ c: 2, d: 1, a: 1 });
    expect(counts(["a", "b"], 2)).toEqual({ c: 2, d: 1 });
  });

  it("starts from the words sentences start with", () => {
    expect(counts([], 2)).toEqual({ a: 3, b: 1 });
    // "b" at a sentence's start is followed by "a", elsewhere by "c" or "d".
    expect(counts(["b"], 2)).toEqual({ a: 1 });
  });

  it("points at the very words it counted", () => {
    for (const { sentence, next } of findMatches(tiny, ["a", "b"])) {
      expect(tiny.sentences[sentence]!.slice(next - 2, next)).toEqual(["a", "b"]);
    }
  });

  it("drops the earliest word when the whole context never occurs", () => {
    const prediction = predict(tiny, ["d", "b"], 2);
    expect(prediction.asked).toEqual(["d", "b"]);
    expect(prediction.used).toEqual(["b"]);
    expect(prediction.options.length).toBeGreaterThan(0);
  });
});

describe("temperature", () => {
  const { options } = predict(tiny, ["a", "b"], 2);

  it("leaves the counts alone at 1", () => {
    heat(options, 1).forEach((o, i) => expect(o.probability).toBeCloseTo(options[i]!.probability));
  });

  it("is a softmax of log-probabilities divided by T", () => {
    for (const T of [0.1, 0.5, 2]) {
      const exps = options.map((o) => Math.exp(Math.log(o.probability) / T));
      const total = exps.reduce((a, b) => a + b, 0);
      heat(options, T).forEach((o, i) => expect(o.probability).toBeCloseTo(exps[i]! / total, 10));
    }
  });

  it("favours the likeliest when low, evens out when high, and always adds up to 1", () => {
    const top = (T: number) => heat(options, T)[0]!.probability;
    expect(top(0.1)).toBeGreaterThan(top(1));
    expect(top(2)).toBeLessThan(top(1));
    for (const T of [0.1, 1, 2]) {
      expect(heat(options, T).reduce((sum, o) => sum + o.probability, 0)).toBeCloseTo(1);
    }
  });
});

describe("drawing and writing", () => {
  it("gives each word the stretch of [0, 1) its probability takes", () => {
    const { options } = predict(tiny, ["a", "b"], 2);
    expect(draw(options, 0)).toBe("c");
    expect(draw(options, 0.66)).toBe("c");
    expect(draw(options, 0.67)).toBe("d");
    expect(draw(options, 0.999999)).toBe("d");
  });

  it("writes the same sentence from the same seed", () => {
    const go = () => write(tiny, [], { order: 2, temperature: 1, seed: 5 });
    expect(go()).toEqual(go());
  });

  it("puts no space before the full stop", () => {
    expect(toText(["a", "b", STOP])).toBe("a b.");
    expect(toText(["a", "b"])).toBe("a b");
  });
});

describe.each(["en", "tr"] as const)("the %s text", (language) => {
  const { text, start, prompts } = TEXTS[language];
  const model = createModel(text);
  const many = (order: number, temperature = 1, n = 400) =>
    Array.from({ length: n }, (_, seed) => write(model, start, { order, temperature, seed }));
  const copies = (sentences: string[][]) =>
    sentences.filter((s) => isCopy(model, s)).length / sentences.length;

  it("has no sentence twice, and none longer than the model may write", () => {
    expect(model.known.size).toBe(model.sentences.length);
    for (const words of model.sentences) expect(words.length).toBeLessThanOrEqual(MAX_WORDS);
    expect(text).not.toContain(START);
  });

  it("narrows the candidates as the model looks further back", () => {
    for (const id of PROMPT_IDS) {
      const found = [1, 2, 3].map((order) => predict(model, prompts[id], order).matches.length);
      expect(found[0]!).toBeGreaterThan(found[1]!);
      expect(found[1]!).toBeGreaterThanOrEqual(found[2]!);
    }
    expect(predict(model, prompts.narrow, 3).options).toHaveLength(1);
  });

  it("has an opening whose last three words never stand together", () => {
    expect(predict(model, prompts.unseen, 3).used).toHaveLength(2);
    expect(predict(model, prompts.wide, 3).used).toHaveLength(3);
    expect(predict(model, prompts.narrow, 3).used).toHaveLength(3);
  });

  it("copies its text more often the further back it looks", () => {
    const [one, two, three] = [1, 2, 3].map((order) => copies(many(order)));
    expect(one!).toBeLessThan(two!);
    expect(two!).toBeLessThan(three!);
    // What the second section says: mostly its own words at three.
    expect(three!).toBeGreaterThan(0.8);
  });

  it("writes nearly one sentence at a low temperature, and many at 1", () => {
    const different = (temperature: number) => new Set(many(2, temperature, 8).map(toText)).size;
    expect(different(0.1)).toBeLessThanOrEqual(2);
    expect(different(1)).toBeGreaterThanOrEqual(6);
  });

  it("finishes its sentences at the setting the lab writes with", () => {
    const finished = many(2).filter(isFinished).length;
    expect(finished / 400).toBeGreaterThan(0.95);
  });
});

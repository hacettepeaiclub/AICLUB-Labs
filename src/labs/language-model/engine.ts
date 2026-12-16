import { createRng } from "@/lib/random";

/**
 * A language model small enough to read.
 *
 * It does the one thing every language model does: given the words so far, it
 * gives each possible next word a probability. The probabilities are counted,
 * not computed by a neural network: look up every place in the text where the
 * last few words occur, and count what came next.
 *
 * ## Looking back, and looking back less
 *
 * `order` is how many of the last words it looks at. When those words never
 * stand together in the text there is nothing to count, so it drops the
 * earliest one and looks again (the "backoff" of Katz, 1987, without his
 * discounting). One word is always enough here, because every word it can
 * write came from the text.
 *
 * ## Temperature
 *
 * Sampling at temperature T raises each probability to the power 1/T and
 * divides by the sum, which is the same as a softmax over log-probabilities
 * divided by T. T = 1 leaves the counts as they are.
 */

/** Marks where a sentence begins, so the first word has something before it. */
export const START = "^";
/** The full stop is a word like any other; writing it ends the sentence. */
export const STOP = ".";

export interface LanguageModel {
  /** Every sentence as its words and a full stop, without the start mark. */
  readonly sentences: readonly (readonly string[])[];
  /** Each sentence as one string, for telling a copy from a new sentence. */
  readonly known: ReadonlySet<string>;
}

export function createModel(text: string): LanguageModel {
  const sentences = text
    .split(STOP)
    .map((sentence) => sentence.trim())
    .filter(Boolean)
    .map((sentence) => [...sentence.split(/\s+/), STOP]);
  return { sentences, known: new Set(sentences.map((words) => words.join(" "))) };
}

/** A place in the text where a context occurs: the word at `next` followed it. */
export interface Match {
  readonly sentence: number;
  readonly next: number;
}

/** Every place where `context` occurs with a word after it. */
export function findMatches(model: LanguageModel, context: readonly string[]): Match[] {
  const matches: Match[] = [];
  model.sentences.forEach((words, sentence) => {
    for (let next = 0; next < words.length; next++) {
      const fits = context.every((word, i) => {
        const at = next - context.length + i;
        return at === -1 ? word === START : words[at] === word;
      });
      if (fits) matches.push({ sentence, next });
    }
  });
  return matches;
}

export interface Option {
  readonly word: string;
  readonly count: number;
  readonly probability: number;
}

export interface Prediction {
  /** The last words it was asked to look at, earliest first. */
  readonly asked: readonly string[];
  /** The ones it could use: `asked`, or its end when the whole never occurs. */
  readonly used: readonly string[];
  readonly matches: readonly Match[];
  /** The candidates for the next word, commonest first. */
  readonly options: readonly Option[];
}

export function predict(
  model: LanguageModel,
  written: readonly string[],
  order: number,
): Prediction {
  const asked = [START, ...written].slice(-order);
  let used = asked;
  let matches = findMatches(model, used);
  while (matches.length === 0 && used.length > 0) {
    used = used.slice(1);
    matches = findMatches(model, used);
  }
  const counts = new Map<string, number>();
  for (const { sentence, next } of matches) {
    const word = model.sentences[sentence]![next]!;
    counts.set(word, (counts.get(word) ?? 0) + 1);
  }
  const options = [...counts]
    // A stable sort: words counted equally often stay in the text's order.
    .sort((a, b) => b[1] - a[1])
    .map(([word, count]) => ({ word, count, probability: count / matches.length }));
  return { asked, used, matches, options };
}

/** The same candidates, their probabilities reshaped by a temperature. */
export function heat(options: readonly Option[], temperature: number): Option[] {
  const most = Math.max(...options.map((option) => option.count));
  // Relative to the largest, so a low temperature cannot overflow.
  const weights = options.map((option) => Math.pow(option.count / most, 1 / temperature));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  return options.map((option, i) => ({ ...option, probability: weights[i]! / total }));
}

/** Draw one word: `u` in [0, 1) falls somewhere along the probabilities laid end to end. */
export function draw(options: readonly Option[], u: number): string {
  let sum = 0;
  for (const option of options) {
    sum += option.probability;
    if (u < sum) return option.word;
  }
  return options.at(-1)!.word;
}

/** Longer than any sentence in the texts; a model this small can go round in circles. */
export const MAX_WORDS = 14;

export const isFinished = (written: readonly string[]): boolean => written.at(-1) === STOP;

/**
 * Write on from `start` until a full stop, one draw per word.
 *
 * The draws depend only on `seed`, so the same seed at another temperature
 * gets the same luck: whatever differs is the temperature's doing.
 */
export function write(
  model: LanguageModel,
  start: readonly string[],
  { order, temperature, seed }: { order: number; temperature: number; seed: number },
): string[] {
  const rng = createRng(seed);
  const words = [...start];
  while (!isFinished(words) && words.length < MAX_WORDS) {
    words.push(draw(heat(predict(model, words, order).options, temperature), rng()));
  }
  return words;
}

/** Whether the finished sentence stands, word for word, in the text. */
export const isCopy = (model: LanguageModel, written: readonly string[]): boolean =>
  model.known.has(written.join(" "));

/** Words as a reader writes them: no space before the full stop. */
export const toText = (words: readonly string[]): string => words.join(" ").replace(/ \.$/, ".");

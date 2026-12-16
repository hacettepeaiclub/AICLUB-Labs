/** English prose for the language model lab. Its shape is the contract `tr/language-model.ts` must meet. */

const copy = {
  sources: {
    title: "Sources",
    shannon:
      "Supports writing text by drawing each word from the frequencies that follow the words before it.",
    katz: "Supports looking at fewer words when the longer run never occurs. The lab leaves out the paper's discounting.",
    neuralLm:
      "Supports the closing note: a neural network can give probabilities to word sequences it has never seen. The lab itself only counts.",
    degeneration:
      "Supports sampling with a temperature, and why always taking the likeliest word gives repetitive text.",
  },

  honesty: (sentences: number) =>
    `This model has read ${sentences} short sentences and finds its probabilities by counting. A large language model does not count: a neural network trained on a huge amount of text computes the probabilities, for tokens rather than whole words. The loop is the same.`,

  bars: {
    stop: ". (full stop)",
    times: (n: number) => `×${n}`,
    underOne: "<1%",
    rest: (n: number, share: string) => `and ${n} more, ${share} together`,
  },

  write: {
    title: "Write a sentence, one word at a time",
    question:
      "A language model does not write a sentence all at once. It picks the next word, adds it, and looks again.",
    lede: "This time you do the picking. The model gives each possible next word a probability; press the one you want, or let the model pick.",
    sentenceLabel: "The sentence so far",
    optionsLabel: (n: number) =>
      n === 1 ? "Only one word can come next:" : `${n} words can come next:`,
    listLabel: "Candidates for the next word. Press one to add it.",
    draw: "Let the model pick",
    undo: "Undo",
    restart: "New sentence",
    candidates: "Candidates",
    mostLikely: "Likeliest",
    copied: "The sentence is finished. It also stands in the model's text, word for word.",
    original:
      "The sentence is finished. It is nowhere in the model's text: the model has joined pieces it had read in different sentences.",
    announceAdded: (word: string, n: number) =>
      `“${word}” added. ${n === 1 ? "One candidate" : `${n} candidates`} for the next word.`,
    announceDone: (sentence: string, copied: boolean) =>
      `Finished: ${sentence} ${copied ? "It is in the model's text." : "It is not in the model's text."}`,
    announceUndone: "Last word removed.",
    announceRestart: "New sentence started.",
  },

  count: {
    kicker: "Where do the percentages come from?",
    title: "Find the last words in the text and count what came next",
    lede: "Below is everything this model has read. The highlighted places are where it found the last words of the sentence; the underlined word is what followed. Change how many words it looks at.",
    textLabel: "The model's whole text",
    listLabel: "Words that followed, with how often",
    orderLabel: "Words it looks at",
    last: (n: string) => `last ${n}`,
    promptLabel: "Start of the sentence",
    looking: (used: number) =>
      used === 1
        ? "The model looks only at the last word."
        : `The model looks at the last ${used} words.`,
    backedOff: (asked: number, used: number) =>
      `These ${asked} words never stand together in the text, so there is nothing to count. The model looks at the last ${used} instead.`,
    found: "Places found",
    foundHint: "in the text",
    different: "Different next words",
    samplesLabel: (n: number) =>
      n === 1
        ? "Four sentences written by looking at 1 word:"
        : `Four sentences written by looking at ${n} words:`,
    copied: "(in the text)",
    original: "(new)",
    caption:
      "The fewer words it looks at, the more easily a sentence falls apart. The more it looks at, the more often it repeats its text word for word.",
    announce: (context: string, places: number, words: number) =>
      `“${context}” found ${places} ${places === 1 ? "time" : "times"}, followed by ${words} different ${words === 1 ? "word" : "words"}.`,
  },

  temperature: {
    kicker: "Always the likeliest word?",
    title: "Temperature changes the pick, not the counts",
    lede: "The same model writes eight sentences. Lower the temperature and the likeliest words take almost the whole share; raise it and the shares draw closer together.",
    barsLabel: "Candidates for the model's first pick:",
    listLabel: "Candidates for the first pick, at this temperature",
    tick: "Bar: the share at this temperature. Tick: the share from the counts (temperature 1).",
    sentencesLabel: "Eight sentences at this temperature:",
    slider: "Temperature",
    cold: "Below 1: the likely words become likelier still.",
    neutral: "At 1: the shares are exactly the counts.",
    hot: "Above 1: rare words are picked more often.",
    again: "Write eight more",
    different: "Different sentences",
    top: "Largest share",
    caption:
      "While you move the slider, each sentence keeps its random draws. If a sentence changes, the temperature changed it.",
    announce: (temperature: string, word: string, share: string, n: number, total: number) =>
      `Temperature ${temperature}: “${word}” has ${share}; ${n} of ${total} sentences are different.`,
  },

  recap: {
    lessons: [
      "A language model repeats one move: give every possible next word a probability, pick one, add it to the text.",
      "In this model the probabilities are counts: how often each word followed the last few words in its text.",
      "Looking further back makes the next word fit better, but longer runs are rarer in the text, and the model starts to copy it.",
      "Temperature reshapes the probabilities before the pick: low gives the same few sentences, high gives more varied ones.",
    ],
    footer:
      "A probability says which word is likely to follow, not whether the sentence is true. Counting also fails on words that never stood together; large models get past that with a neural network, embeddings and attention.",
  },

  // The guided tours, one per experiment (components/lab/guide/tours.ts).
  tour: {
    intro:
      "A language model writes by choosing the next word, over and over. Start by choosing it yourself, then see where the percentages come from.",
    stages: {
      write: {
        options: "The sentence so far, and every word that can come next with its probability.",
        pick: "Press a word to add it. The list is worked out again for the longer sentence.",
        draw: "Here the model picks: likelier words come up more often, but not always.",
      },
      count: {
        text: "Everything the model has read. The places it counted from are highlighted.",
        order:
          "The tour set it to three words. There are fewer places to count now, and fewer words that can follow.",
        samples: "Sentences written at this setting, and whether each one is already in the text.",
      },
      temperature: {
        bars: "The candidates for the first pick. The tick is the share from the counts.",
        cool: "The tour lowered the temperature. The likeliest word took almost the whole share.",
        again: "This draws new random numbers, so the sentences change at the same temperature.",
      },
    },
  },

  // The learning guide (src/labs/learning.ts): idea names, and why each resource is here.
  study: {
    topics: {
      loop: "One word, then the next",
      counting: "Probabilities from counts",
      sampling: "Choosing a word, and temperature",
    },
    notes: {
      "3b1b-llm": "What a large language model does when it writes an answer, in eight minutes.",
      "karpathy-gpt": "The same loop with a small neural network in place of the counts.",
      "karpathy-makemore":
        "A model like this one built in code, with letters instead of words: first by counting, then with a neural network.",
      "slp-ngrams":
        "The textbook chapter on counting models, and what to do with word runs never seen.",
      "3b1b-transformers":
        "Ends with how a transformer's scores become probabilities, and what the temperature does to them.",
      "holtzman-degeneration":
        "The paper on why the likeliest text is dull, and how the way of sampling changes it.",
    },
  },
};

export default copy;

/**
 * English — the source of truth for the translation shape.
 *
 * `types.ts` derives `Translation` from this object, so every other dictionary
 * must match it exactly: a key added here is a compile error in `tr.ts` until
 * it is translated, and a key removed here makes the leftover an excess
 * property. Interpolated strings are functions so their arguments are checked
 * too — a translation cannot drop a count or reorder two parameters silently.
 *
 * Only user-visible text lives here. Algorithm names, token strings, corpus
 * text and storage keys stay where they are.
 */

export const en = {
  // ------------------------------------------------------------- chrome ----
  shell: {
    // The figure beside a lab's title (LabPlate.tsx): its number, its subject,
    // and what the drawing shows (`labMeta[slug].figure`).
    labPlate: (n: string, term: string, figure: string) => `Fig. ${n}. ${term}: ${figure}`,
    skipToContent: "Skip to content",
    brand: "AI Club",
    brandSuffix: "Labs",
    primaryNav: "Primary",
    mobileNav: "Navigation",
    allLabs: "All labs",
    // The calculator page (pages/CalculatorPage.tsx), in the header.
    calculator: "Calculator",
    breadcrumb: "Breadcrumb",
    backToLabs: "← All labs",
    footerTagline: "AI Club Labs: Learn computer science by playing with it.",
    parentOrg: "Hacettepe AI Club",
    hashtag: "#AIForAll",
    footerRights: (year: number) => `© ${year} Hacettepe AI Club`,
    footerCredit: "A project by Hacettepe AI Club",
    // Who made this, and where to write. `{org}` is where the club's name
    // goes, as a link — it is a placeholder rather than two strings because
    // the two languages put it at opposite ends of the sentence.
    developedBy: "Developed by Metehan Özcan for {org}",
    feedback: "Spotted a problem or have feedback?",
    sourceLink: "Source on GitHub",
    // The one sentence on what the site counts, linked to the full list.
    privacy: "Visits are counted anonymously: no cookies, no personal data.",
    privacyLink: "What is counted",
    minutes: (n: number) => `${n} min`,
    loadingLab: "Loading lab",
    openLab: "Open lab →",

    /**
     * The error screens (ErrorBoundary, ErrorPanel). Each says what happened
     * once, in its title, and what the visitor can do; nothing technical.
     * "We'll try again" is only said where the boundary really does retry on
     * its own, which is after a failed download, once the browser is online.
     */
    errors: {
      // The state in the panel's top bar while it waits for the connection.
      waiting: "waiting",
      trying: "trying",
      retry: "Try again",
      retrying: "Trying…",
      reload: "Reload page",
      backToLabs: "Back to all labs",
      unreachable: "Still can't reach the site.",
      offline: {
        title: "No connection.",
        lab: "This lab hasn't loaded yet. We'll try again when your connection is back.",
        page: "This page hasn't loaded yet. We'll try again when your connection is back.",
      },
      load: {
        lab: "The lab couldn't load.",
        page: "The page couldn't load.",
        body: "Its files couldn't be downloaded. You can try again.",
        stale:
          "The site was updated while this page was open. Reload the page to get the new version.",
      },
      runtime: {
        title: "Something went wrong.",
        lab: "The experiment stopped because of an unexpected error.",
        page: "This page stopped because of an unexpected error.",
        restartLab: "Restart the experiment",
        restartPage: "Try again",
        // Beside the button: what restarting costs.
        restartNoteLab: "It starts over from the beginning.",
        restartNotePage: "The page starts over.",
        restartFailed: "It stopped again. You can try reloading the page.",
      },
    },

    // The line along the bottom while the browser says it is offline (PageShell).
    offlineNotice:
      "You're offline. The open page keeps working; opening a new one needs a connection.",
  },

  preferences: {
    languageLabel: "Language",
    english: "EN",
    englishFull: "English",
    turkish: "TR",
    turkishFull: "Türkçe",
    themeLabel: "Theme",
    light: "Light",
    dark: "Dark",
    // Beside the language switch when the other language could not be
    // downloaded. Said in the language the page is still in.
    languageFailed: (language: string) =>
      `Couldn't switch to ${language}. Check your connection and try again.`,
    dismiss: "Dismiss",
  },

  home: {
    kicker: "AI Club Labs",
    title: "Learn computer science and AI by experimenting.",
    lede: "Run algorithms and neural networks. Change a setting and see what happens.",
    cta: "Start experimenting",
    labs: "Labs",
    labCount: (n: number) => `${n} instruments`,
    experiments: "Experiments",
    emptyTitle: "First experiments are brewing.",
    emptyBody: "The platform is ready: labs register themselves and appear here automatically.",
    // The hero's link down to the collection, and the one-line way back into
    // the lab a returning visitor last opened.
    browse: "Browse labs",
    // The hero's second door: the calculator page.
    calculator: "Learn your calculator",
    continueLab: (title: string) => `Continue: ${title}`,
    // Field filter above the grid.
    filterLabel: "Filter labs by field",
    allFields: "All",
    otherLabs: "Other labs",
    showing: (shown: number, total: number, field: string) =>
      `${shown} of ${total} labs · ${field}`,
    visited: "Visited",
    // How many of the collection this browser has opened, beside the count.
    opened: (n: number) => `${n} opened`,
    // Short routes through the collection, above the grid (labs/learningPaths.ts).
    paths: {
      heading: "Where to start?",
      size: (labs: number, minutes: number) => `${labs} labs · ${minutes} min`,
      opened: (n: number, total: number) => `${n} / ${total} opened`,
      start: "Start this path",
      resume: "Continue this path",
      again: "Start again",
      // At the end of a lab opened from a path.
      next: "Next in this path",
      place: (name: string, n: number, total: number) => `${name} · ${n} / ${total}`,
      done: "You have completed this path.",
      others: "Other paths",
      items: {
        ai: {
          name: "Start AI from zero",
          body: "See, step by step, how a model learns from data.",
        },
        language: {
          name: "How language models begin",
          body: "See how text becomes numbers and how a model relates words to each other.",
        },
        algorithms: {
          name: "Algorithms and data structures",
          body: "Compare what different methods for the same job cost.",
        },
      },
    },
    // The game in the hero's mark. Times are seconds, to one decimal.
    game: {
      play: "Rebuild the mark",
      again: "Play again",
      stop: "Stop",
      hint: "Sweep the cursor over the points, or use the arrow keys",
      hintTouch: "Drag a finger over the points",
      progress: (pct: number) => `${pct}% home`,
      time: (seconds: number) => `${seconds.toFixed(1)} s`,
      done: (seconds: number) => `Rebuilt in ${seconds.toFixed(1)} s`,
      best: (seconds: number) => `best ${seconds.toFixed(1)} s`,
      newBest: "a new best",
      // Links to the gradient descent lab.
      lesson: "That was gradient descent, with momentum",
    },
  },

  notFound: {
    title: "This page could not be found.",
    body: "The address may be mistyped, or the page may have been removed.",
    back: "Back to all labs",
  },

  category: {
    algorithms: "Algorithms",
    "data-structures": "Data Structures",
    "machine-learning": "Machine Learning",
    "neural-networks": "Neural Networks",
    systems: "Systems",
    theory: "Theory",
  },

  difficulty: {
    intro: "intro",
    intermediate: "intermediate",
    advanced: "advanced",
  },

  // Controls that mean the same thing in more than one lab.
  common: {
    run: "Run",
    pause: "Pause",
    step: "Step",
    reset: "Reset",
    clear: "Clear",
    startOver: "Start over",
    tryAgain: "Try again",
    solved: (done: number, total: number) => `${done} of ${total} solved`,
    recapTitle: "Today you learned",
    controlsLabel: "Simulation controls",
    // Names what a stage's disclosure holds. Never "Advanced", never a
    // gear icon: a visitor should know what is behind it before opening it.
    moreControls: "Settings and help",
    optionalSection: "Go deeper · Optional",
    keyboardHint: "With the chart focused,",
    // The way out of a lab, at the bottom of it. The collection is written as
    // a sequence, and until this existed the sequence stopped at the grid: a
    // lab ended with its sources and then the footer, 6,000px below the only
    // link anywhere else.
    nextLab: "Next in the collection",
    endOfCollection: "That is the whole collection.",
    endOfCollectionBody:
      "Every lab, in the order the argument runs. Go back to the grid to pick any one again.",
    backToCollection: "All labs",
  },

  /**
   * The lab finder, on ⌘K / Ctrl+K and behind the header's search button.
   *
   * It finds labs and nothing else. There is no site to search beyond eleven
   * instruments, and a box that promised more would be a box that mostly
   * returned nothing.
   */
  // The guided tour on a lab page (components/lab/guide).
  guide: {
    howItWorks: "How does it work?",
    welcomeKicker: "First time here?",
    show: "Show me",
    explore: "I'll explore on my own",
    later: "You can watch the tour again any time from “How does it work?” under the title.",
    tourLabel: "Guided tour",
    progress: (n: number, total: number) => `${n}/${total}`,
    next: "Next",
    back: "Back",
    done: "Got it",
    close: "Close the tour",
  },

  // The learning guide at the foot of a lab (components/lab/LabLearning).
  learn: {
    kicker: "Keep learning",
    title: "Take this lab's ideas further",
    body: "Videos, university lectures and readings, grouped under the ideas you just used.",
    open: "Open the learning guide",
    // In the guide's own section when its window could not be downloaded.
    failed: "The learning guide couldn't load. You can try again.",
    retry: "Try again",
    retrying: "Trying…",
    dialogKicker: "Learning guide",
    close: "Close",
    kinds: {
      video: "Video",
      lecture: "Lecture",
      book: "Book",
      notes: "Notes",
      article: "Article",
      interactive: "Interactive",
    },
    inEnglish: "Every resource here is in English.",
    newTab: "(opens in a new tab)",
  },

  palette: {
    open: "Find a lab",
    label: "Find a lab",
    loading: "Opening lab finder…",
    unavailable: "Finder unavailable.",
    placeholder: "Search by name or field",
    results: (n: number) => (n === 1 ? "1 lab" : `${n} labs`),
    empty: (query: string) => `No lab matches “${query}”.`,
    current: "You are here",
    navigate: "move",
    select: "open",
    dismiss: "close",
  },
  /**
   * Lab terms this language leaves in English, by slug.
   *
   * Each is marked `lang="en"` where it is shown, for two reasons. A screen
   * reader then says "Attention" in an English voice. And the term is set in
   * capitals on the cards and in a lab's header, where Turkish rules turn `i`
   * into `İ`: "Attention" came out as "ATTENTİON". Empty here, where every term
   * is English and the page already says so.
   */
  englishTerms: [] as readonly string[],
  /**
   * What each lab is called, and the one sentence under it.
   *
   * Here rather than with the lab's own prose because the grid says all of it
   * before any lab is opened — and `meta.ts` keeps the structural facts (slug,
   * category, minutes) so a lab can be listed without being loaded at all.
   */
  labMeta: {
    diffusion: {
      title: "From noise to a guess",
      term: "Diffusion",
      figure: "noise on the left is taken away in steps until a ring is left.",
      description:
        "Take noise away step by step, and see why a model can only return what it knows.",
    },
    pca: {
      title: "The Widest Shadow",
      term: "Principal component analysis",
      figure: "a cloud of points and the line it spreads widest along.",
      description:
        "Find the directions a matrix only stretches, then the line where a cloud of data spreads widest.",
    },
    jepa: {
      title: "The Missing Piece",
      term: "Self-supervised learning",
      figure:
        "a hidden patch’s four-number representation is predicted from its visible neighbours.",
      description:
        "Hide part of a picture and explore how a model learns to predict its representation from visible neighbours.",
    },
    generalization: {
      title: "Learned or memorised?",
      term: "Generalisation",
      figure: "a flexible boundary fits familiar points, then meets new examples.",
      description: "Fit the points you can see. Then reveal the ones your model has never met.",
    },
    "word-embeddings-3d": {
      title: "The Map of Meaning, in 3D",
      term: "Word embeddings, prototype",
      figure: "words as points, and the four nearest to one of them.",
      description:
        "An experiment: the same 318 words projected onto three PCA axes instead of two.",
    },
    "word-embeddings": {
      title: "The Map of Meaning",
      term: "Word embeddings",
      figure: "words as points in a space, and the four nearest to one of them.",
      description:
        "Guess which word a model thinks is closest to APPLE, then find out what the map of those words is hiding.",
    },
    "hypothesis-testing": {
      title: "The Price of Certainty",
      term: "Hypothesis testing",
      figure:
        "two sampling distributions, the line that decides between them, and the tail past it.",
      description:
        "Move two hypotheses apart and watch what it costs to be sure: the rejection region, the errors you accept, and the power you get back.",
    },
    "reinforcement-learning": {
      title: "Exactly What You Asked",
      term: "Reinforcement learning",
      figure:
        "a room of squares, where the robot starts, and the square it is rewarded for reaching.",
      description: "Decide what one square is worth to a robot, and watch it obey you exactly.",
    },
    attention: {
      title: "Where the Model Looks",
      term: "Attention",
      figure:
        "one word looking at the rest of its sentence; the heaviest arc is where it looks most.",
      description: "Pick a word and watch which part of the sentence the model leans on.",
    },
    "language-model": {
      title: "One Word at a Time",
      term: "Language models",
      figure: "the words so far, and the candidates for the next one with their probabilities.",
      description:
        "Write a sentence with a tiny language model and see where its percentages come from.",
    },
    "linear-regression": {
      title: "The Line That Misses Least",
      term: "Linear regression",
      figure: "a line through a handful of points, and the square of what it misses at each.",
      description: "Fit a line through nine points by hand and see what makes one line the best.",
    },
    "gradient-descent": {
      title: "The Size of a Step",
      term: "Gradient descent",
      figure: "a bowl seen from above, and the path that steps take down to its floor.",
      description:
        "Watch how the shape of a landscape decides how big a step you are allowed to take.",
    },
    backpropagation: {
      title: "Who Is to Blame?",
      term: "Backpropagation",
      figure:
        "a small network with the error flowing back from its output, thicker where more of the blame goes.",
      description:
        "Pull a network's output and watch every weight learn its share of the blame, then run the backward pass yourself.",
    },
    convolution: {
      title: "Nine Weights",
      term: "Convolution",
      figure: "a 3×3 window on a picture, and the cell of the output it is writing.",
      description:
        "Slide nine weights across a picture and watch them find edges, then let gradient descent find the weights for you.",
    },
    "floating-point": {
      title: "0.1 + 0.2",
      term: "Floating point",
      figure:
        "a number as sign, exponent and fraction bits, above the ruler of values those bits can hold.",
      description:
        "Type 0.1 and see the number your computer actually keeps, then find out why 0.1 + 0.2 is not 0.3.",
    },
    "cache-locality": {
      title: "The Neighbours Come Free",
      term: "Cache locality",
      figure: "rows of eight numbers; reading one fetches its whole line, its neighbours with it.",
      description:
        "Add up the same numbers in two orders, time both on your own computer, and find out why one is several times slower.",
    },
    "race-condition": {
      title: "Lost Update",
      term: "Race condition",
      figure:
        "two threads' steps interleaved; both read before either writes, and one update is lost.",
      description:
        "Be the scheduler for two threads that each add 1 to a counter, and make it end at 1 with your own hand.",
    },
    "hash-tables": {
      title: "Computed Address",
      term: "Hash tables",
      figure: "a key that lands on a taken slot and steps right to the first free one.",
      description:
        "Turn a word into an address, then fill the table and watch the cost of finding anything explode.",
    },
    "search-trees": {
      title: "The Leaning Tree",
      term: "Binary search trees",
      figure: "a search going down a tree, left and then right, to the node it ends on.",
      description:
        "Search a tree by going left or right, and see how the order numbers arrive in makes it quick or slow.",
    },
    "cryptographic-hashing": {
      title: "Digital Fingerprint",
      term: "Cryptographic hashing",
      figure:
        "two inputs of different lengths through one function, and two outputs of the same size.",
      description: "Change one character. Watch everything change.",
    },
    "multilayer-perceptrons": {
      title: "Bending the Line",
      term: "Multilayer perceptrons",
      figure: "three inputs, a hidden layer of four and two outputs, every connection drawn.",
      description: "Draw two kinds of dots. Watch a network learn to tell them apart.",
    },
    "graph-search": {
      title: "The Spreading Search",
      term: "Graph search",
      figure: "a search spreading through a grid from its start; the bright ring is the frontier.",
      description: "Draw obstacles and watch BFS, Dijkstra, and A* search for a path.",
    },
    probability: {
      title: "Guess, Then Count",
      term: "Probability",
      figure: "three doors, and the one the host has opened.",
      description:
        "Six experiments that challenge your intuition about chance. Guess first, then find out how wrong the guess was.",
    },
    sorting: {
      title: "The Cost of Order",
      term: "Sorting algorithms",
      figure: "bars in order from shortest to tallest, the last ones placed lit.",
      description: "Draw the data and watch how much work each algorithm needs to sort it.",
    },
    tokenization: {
      title: "Cheap Words",
      term: "BPE tokenization",
      figure: "a sentence cut into tokens of different lengths, one of them lit.",
      description:
        "Train a tokenizer by hand and find out why what it read decides what is cheap to say.",
    },
  },
};

const copy = {
  percent: (n: number) => `${n}%`,
  decimal: (n: number) => n.toFixed(1),
  count: (n: number) => n.toLocaleString("en-US"),
  accuracy: "accuracy",
  k: "k (number of neighbours)",
  redraw: "Draw new points",
  curve: {
    kicker: "Which k?",
    title: "The training score cannot choose k",
    lede: "The same kind of data, with 96 training points. The chart holds every k at once. Move k and look for the highest point of the solid line.",
    caption:
      "Small k: the model copies flipped labels too, and draws islands around them. This is overfitting. Very large k: distant points vote as well, and the circle disappears. This is underfitting. The dotted line is the limit: 15% of all labels are flipped, so on new points no model can be right more than 85% of the time.",
    chartLabel:
      "Accuracy against k. The training line starts at 100% and falls. The line for new points starts lower, rises to a small k, then falls towards 60%.",
    mapLabel: (k: number) => `Predicted classes at k = ${k}, with the 96 training points.`,
    xAxis: "k",
    training: "Training accuracy",
    fresh: "Accuracy on new points",
    ceiling: "highest possible (85%)",
    best: (percent: string, k: number) => `highest: ${percent}, at k = ${k}`,
    announce: (k: number, training: string, fresh: string) =>
      `k = ${k}. Training accuracy ${training}, accuracy on new points ${fresh}.`,
  },
  data: {
    kicker: "Does more data help?",
    title: "More data does not cure k = 1",
    lede: "Go from 16 training points to 1,024, first with k = 1, then with k = 15. The dashed circle is the true boundary.",
    caption:
      "With k = 1, every flipped label keeps its own island, however many points there are. The average approaches 74.5% and stops there: the prediction is right only when the point and its neighbour are both unflipped, or both flipped. With k = 15 the neighbours outvote a flipped label, but only once there are enough points nearby.",
    chartLabel:
      "Average accuracy on new points against the number of training points. The k = 1 line rises slowly towards 74.5%. The k = 15 line starts lower, passes it between 64 and 128 points, and reaches 83%.",
    mapLabel: (count: string, k: string) =>
      `Predicted classes at k = ${k} with ${count} training points. A dashed circle marks the true boundary.`,
    mapNote: "Training points are not drawn here. Dashed circle: the true boundary.",
    xAxis: "training points (doubling scale)",
    limit: "limit of k = 1 (74.5%)",
    mean: (k: string) => `k = ${k}, average`,
    size: "Training points",
    here: "This sample",
    hereHint: "accuracy on new points",
    average: "Average",
    averageHint: "over many samples of this size",
    announce: (count: string, k: string, fresh: string) =>
      `${count} training points, k = ${k}. Accuracy on new points ${fresh}.`,
  },
  folds: {
    kicker: "What if there are only 40 points?",
    title: "Every point takes a turn as the judge",
    lede: "Setting points aside for validation leaves fewer to learn from. So split the 40 points into five parts. Hold one part out, learn from the other four, and check. Then pass the turn to the next part.",
    caption:
      "This is 5-fold cross-validation. A single part has 8 points, so its score misses the model's real accuracy by 14 percentage points on average at k = 5; the five parts together miss it by 8. It is still an estimate: draw new points and compare.",
    mapLabel: (part: number, score: string) =>
      `Predicted classes learned from four parts. Part ${part} is held out: ${score} correct.`,
    legend: "Bright points: the part held out. Faint points: the four parts learned from.",
    scores: "Correct predictions in each part",
    part: (n: number) => `Part ${n}:`,
    next: "Hold out the next part",
    one: "This part",
    oneHint: "8 points",
    all: "Five parts together",
    allHint: "after all five turns",
    freshHint: "computed over the whole square",
    announce: (part: number, score: string) => `Part ${part} held out: ${score} correct.`,
  },
  guess: {
    kicker: "Why test only once?",
    title: "The best of many guessers looks skilled",
    lede: "None of these models looks at the data. For each of 20 validation points they toss a coin. Add more models, then test the best one on new points.",
    caption:
      "The best score grows with the number of models, although none of them knows anything. Choosing by a score makes that score too high. That is why the final test uses points that had no part in the choice, and is used once.",
    chartLabel: (count: string, best: number, total: number) =>
      `How many of ${count} guessing models got each score. The best has ${best} of ${total} correct.`,
    yAxis: "number of models",
    xAxis: "correct out of 20",
    best: "best",
    count: "Models that guess",
    test: "Test the best one on 200 new points",
    again: "New guessers",
    chosen: "Best model, validation",
    chosenHint: (best: number, total: number, expected: string) =>
      `${best}/${total}; expected about ${expected}`,
    fresh: "Same model, new points",
    announce: (count: string, best: number, total: number) =>
      `${count} models. The best has ${best} of ${total} correct.`,
    announceTest: (score: string) => `On new points, the same model scores ${score}.`,
  },
  sources: {
    title: "Sources",
    islBook:
      "Training error, error on new data and the choice of k (chapter 2); cross-validation (chapter 5).",
    coverHart:
      "The limit of k = 1: with endless data its error is at most twice the lowest possible error.",
    stone: "Cross-validation for choosing a model and for assessing it.",
  },
  question: "Perfect on familiar points. What about new ones?",
  training: "Training accuracy",
  validation: "Validation accuracy",
  test: "Final test accuracy",
  map: "Classifier regions and labelled examples. Circles and triangles are different classes; amber rings mark mistakes.",
  legend: "Circle / triangle: true class. Background: predicted class. Amber ring: a mistake.",
  settings: "Model settings",
  neighbours: "Neighbours voting (k)",
  kHint: "At k = 1, each training point votes for itself. Raise k to let more neighbours vote.",
  hide: "Show training points",
  show: "Reveal unseen examples",
  lock: "Lock model & test once",
  finalNote:
    "This score used a separate test set. Settings are locked: tuning against this score would turn the test into another validation set. Start a new dataset to explore again.",
  revealed: "New examples are visible. Compare their errors with the training result.",
  newData: "New dataset",
  dataSettings: "Sample size & label noise",
  samples: "Training examples",
  noise: "Label flip probability",
  dataHint:
    "Choose these before revealing validation points. Once seen, hiding them does not make them unseen again. Start a new dataset to change these settings.",
  scope:
    "A real k-nearest-neighbour classifier on synthetic circle data, with independent training, validation and test samples. Labels may be flipped at the chosen probability. No neural network is trained here; larger k smooths the boundary. Scores vary with the sample, and more smoothing is not always better.",
  bridgeTitle: "The same question applies to a neural network.",
  bridge:
    "A flexible boundary can fit noise. The model here memorises neighbours; a neural network adjusts weights. Both need evaluation on examples that did not choose their parameters.",
  link: "Explore neural network capacity",
  recap: {
    lessons: [
      "Training performance is not an estimate of performance on new data.",
      "Use validation examples to choose a model; keep a separate test for the final evaluation.",
      "More capacity and more smoothing are tradeoffs, not guarantees of improvement.",
      "More data helps a model that can outvote noise. It does not cure one that copies every label.",
      "With little data, let every point judge once. Remember that the best of many scores is too high.",
    ],
    footer:
      "The data are synthetic: a circle, with labels flipped at random. After the first section the flip probability is fixed at 15%. Accuracy on new points is computed over a grid on the whole square, not from a second sample.",
  },
  tour: {
    intro: "Reveal the points the classifier has never seen.",
    stages: {
      experiment: {
        map: "The background is computed by neighbour voting. At k = 1, the training points classify themselves perfectly.",
        reveal:
          "Reveal a separate sample. Amber rings show predictions that disagree with its labels.",
        smooth:
          "Let more neighbours vote. Compare validation accuracy with the training score; neither is guaranteed to rise.",
      },
      curve: {
        lines:
          "Dashed line: accuracy on the training points. Solid line: accuracy on new points. They are far apart at k = 1.",
        large: "Now a very large k. The circle has disappeared, and both lines are low.",
        best: "Under this number is the highest accuracy on new points, and the k that gives it.",
      },
      data: {
        islands:
          "32 training points at k = 1. Each flipped label also changes the prediction around it.",
        more: "1,024 points. The boundary is closer to the circle, but the flipped labels remain as islands.",
        vote: "Now k = 15. The neighbours outvote the flipped labels, and the islands are gone.",
      },
      folds: {
        held: "The bright points were held out: the model has not learned from them. Amber rings are mistakes.",
        next: "The next part is held out, and the first one goes back to the training points.",
        total: "Go on until all five parts have been held out. Then the scores are added up here.",
      },
      guess: {
        bars: "Each model guessed the labels of 20 points. Most are right about 10 times.",
        many: "With 1,000 models, the best one is right far more often. It is still guessing.",
        test: "On 200 new points the same model falls back to about half.",
      },
    },
  },
  study: {
    topics: {
      generalisation: "Generalisation and model selection",
      choosing: "Neighbours and cross-validation",
    },
    notes: {
      "sq-knn": "What k means in a nearest-neighbour classifier, in under six minutes.",
      "sq-cross-validation": "How every block of the data takes a turn as the test.",
      "sklearn-generalization":
        "How to split training and evaluation data without leaking the test into model selection.",
      "isl-courses":
        "Start with the video lectures on statistical learning and resampling. R and Python options are available; edX access may require an account.",
      "isl-book":
        "Read the free book’s classification and resampling chapters. Connect the choice of k and validation data to why the final test must stay separate.",
      "d2l-generalization":
        "A mathematical follow-up on training error versus error on new data. Read after the lab; the examples use regression rather than k-nearest neighbours.",
    },
  },
};
export default copy;

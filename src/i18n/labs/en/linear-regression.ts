/** English copy: linear-regression. The Turkish file has the same shape. */
export default {
  sources: {
    title: "Sources",
    statisticalInference:
      "Simple linear regression is Section 11.3 (from p. 539). The book treats least squares first as a mathematical solution and then under a statistical model; the lab keeps the two apart in the same way.",
    openIntro:
      "Chapter 8 (Sections 8.1–8.4): residuals, the least squares line, R², points that pull the line, and why a fitted slope is an estimate.",
    anscombe: "The source of the four data sets in the third section.",
  },

  hours: "hours studied",
  score: "score",
  intercept: "Intercept (a)",
  slope: "Slope (b)",
  equation: (a: string, sign: string, b: string) => `score = ${a} ${sign} ${b} × hours`,

  fit: {
    title: "Fit the line by hand",
    question: "No straight line goes through all nine points. So which one is best?",
    lede: "Each point is a student: hours studied in a week, and an exam score (made-up data). The gap between a score and what the line says is a residual. The plot draws the square of each one. Set the line so that the squares add up to as little as you can.",
    plotLabel: (equation: string, error: string) =>
      `Nine students, with the line ${equation}. The squared residuals add up to ${error}.`,
    legend: "Upright lines: the residuals. Boxes: their squares.",
    bestLine: (equation: string) => `Dashed, the line of least squares: ${equation}`,
    reveal: "Show the best line",
    hide: "Hide the best line",
    error: "Sum of squares",
    lowest: "Your lowest",
    smallest: "Smallest possible",
    caption:
      "Squaring makes one large miss count for more than several small ones. A residual twice as long has a square four times as big.",
    announce: (equation: string, error: string) =>
      `The line of least squares: ${equation}. Sum of squares ${error}.`,
  },

  pull: {
    kicker: "How hard can one point pull?",
    title: "A point at the edge turns the line; one in the middle cannot",
    lede: "Pick a student and change their score. The line is fitted again at every step. Try the same change on the student with 5 hours and on the one with 9.",
    plotLabel: (equation: string) =>
      `Nine students, one of them moved. The fitted line is now ${equation}.`,
    mean: "mean",
    legend: "Dashed line: the fit before the change. Ringed point: the student you are moving.",
    who: "Student",
    student: (hours: string) => `${hours} hours`,
    slider: "Their score",
    undo: "Put the score back",
    turned: "Change in slope",
    turnedHint: (before: string, now: string) => `${before} → ${now}`,
    lifted: "Change in height",
    liftedHint: "at the mean",
    caption:
      "The further a point is from the mean of the hours, the more it turns the line. Before deleting a point like that, find out why it is there.",
    announce: (hours: string, score: string, turned: string) =>
      `The student with ${hours} hours has ${score}. Change in slope: ${turned}.`,
  },

  quartet: {
    kicker: "Are the numbers enough?",
    title: "Four data sets, one line",
    lede: "Francis Anscombe built these four sets in 1973. Their slope, intercept and R² agree to two decimals. Switch between them and watch the numbers, then the points.",
    plotLabel: (id: string, view: string, note: string) => `Set ${id}, ${view}. ${note}`,
    set: "Data set",
    view: "Plot",
    views: { data: "the points", residuals: "the residuals" },
    residualAxis: "residual",
    notes: {
      I: "The points are scattered evenly around the line. Here a line is a fair summary.",
      II: "The points follow a curve. The line is the wrong shape, however well it is fitted.",
      III: "Ten points lie almost on a line of their own. One outlier pulls the fit away from it.",
      IV: "Ten points have the same x. The slope comes from a single point.",
    },
    slope: "Slope",
    intercept: "Intercept",
    r2Hint: "share of variation explained",
    caption:
      "R² is the share of the variation in y that the line accounts for. It does not say whether a line was the right shape: look at the residuals for that. A good fit leaves no pattern in them.",
    announce: (id: string, note: string) => `Set ${id}. ${note}`,
  },

  sample: {
    kicker: "What if we had asked other students?",
    title: "Every sample gives another line",
    lede: "This time the true rule is known, because we made it up: score = 30 + 4 × hours, plus chance. Each sample is a new group of students with the same hours. Fit a line to each and compare the slopes.",
    plotLabel: (n: number, slope: string) =>
      `The latest sample of ${n} students. Its fitted slope is ${slope}; the true slope is 4.`,
    legend: "Dashed: the true rule. Thick line: this sample. Thin lines: earlier samples.",
    histogram: (n: number) => (n === 1 ? "slope of 1 sample" : `slopes of ${n} samples`),
    histogramLabel: (n: number) => `How the slopes of ${n} samples are spread around the true one.`,
    slopeAxis: "slope",
    one: "New sample",
    many: "100 more",
    size: "Students per sample",
    noise: "Chance in the scores (σ)",
    slope: "This slope",
    slopeHint: (truth: string) => `true slope ${truth}`,
    found: "Spread of slopes",
    foundHint: "standard deviation",
    formula: "By the formula",
    caption:
      "With real data you have one sample and no dashed line. The formula says how far the slope could be off. It assumes that the relation is linear, that the errors are independent, and that they spread equally everywhere.",
    announce: (samples: number, slope: string, spread: string) =>
      `${samples} samples. Latest slope ${slope}. Spread of the slopes: ${spread}.`,
  },

  map: {
    kicker: "How is the best line found?",
    title: "Every line is a place on a map of the error",
    lede: "A line is two numbers, its slope and its intercept. So every line is a point on the map below. Drag the green dot, or use the sliders. Dots on the same ring have the same sum of squares.",
    mapLabel: (equation: string, error: string) =>
      `Map of every line by slope and intercept, with rings of equal error. You are at ${equation}, where the sum of squares is ${error}.`,
    plotLabel: (equation: string) => `The same line among the nine students: ${equation}.`,
    slopeAxis: "slope (b)",
    interceptAxis: "intercept (a)",
    legend: "The cross marks the smallest sum of squares. The map has a single lowest point.",
    lowest: "Go to the lowest point",
    caption:
      "For a line, a formula gives the lowest point directly. A neural network has no such formula, so it looks for a low point step by step: that is gradient descent.",
  },

  recap: {
    lessons: [
      "A residual is the gap between an observed value and the line's value. The line of least squares makes the sum of the squared residuals as small as it can be.",
      "A point far from the mean of x can turn the line on its own. A point at the mean only moves it up or down.",
      "Very different data can give the same slope and the same R². Plot the points and the residuals before trusting the numbers.",
      "A fitted slope is an estimate. Another sample gives another slope, and they differ less with more data and less noise.",
      "Every line is a point on an error map with a single lowest point. Fitting means finding it.",
    ],
    footer:
      "A line describes how two things change together in the data you have. It does not show that one causes the other, and it says nothing reliable outside the range you measured.",
  },

  tour: {
    intro:
      "Fitting a line means choosing a slope and an intercept. First do it by hand, then see what decides the best choice.",
    stages: {
      fit: {
        squares: "Nine students and your line. Each box is the square of one residual.",
        tilt: "The tour raised the slope. The squares shrank, and so did their sum.",
        reveal: "This button shows the line with the smallest possible sum.",
      },
      pull: {
        points: "The same students. The dashed line stays where the fit was at the start.",
        edge: "The tour picked the student with 9 hours, far from the mean.",
        move: "Their score is now very low, and the whole line turned towards it.",
      },
      quartet: {
        numbers: "Slope, intercept and R². Keep an eye on them while the data change.",
        fourth: "This is the fourth set. The numbers are the same; the picture is not.",
        residuals: "This view shows what the line leaves over, point by point.",
      },
      sample: {
        one: "A new group of students, and a new line.",
        many: "A hundred more samples. The bars count how often each slope came up.",
        spread: "The measured spread, next to the one the formula gives.",
      },
      map: {
        map: "Every point on this map is a line. The green dot is yours.",
        tilt: "The tour changed the slope. The dot moved on the map and the line turned.",
        lowest: "This is the lowest point, where the sum of squares is smallest.",
      },
    },
  },

  study: {
    topics: {
      leastSquares: "Residuals and least squares",
      checking: "R², outliers and residual plots",
      inference: "The slope as an estimate",
    },
    notes: {
      "sq-fit-line": "Why the squares are added up, and how the best line is found. Nine minutes.",
      "seeing-regression":
        "The same four data sets with points you can drag, and a table of the fit beside them.",
      "sq-r2": "What R² measures, worked out step by step.",
      "openintro-regression":
        "A free textbook chapter covering everything in this lab, with exercises. Section 8.3 is on outliers.",
      "sq-linreg":
        "Least squares, R², and then a p-value for it: whether the fit could be luck. The next step after this lab.",
    },
  },
};

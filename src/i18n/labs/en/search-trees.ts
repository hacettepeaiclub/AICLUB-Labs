/** English copy: search-trees. The Turkish file has the same shape. */
export default {
  sources: {
    title: "Sources",
    hibbard:
      "Trees built from keys in random order: the average number of comparisons, 2(1 + 1/n)Hₙ − 3, used in the third section.",
    avl: "The rule of the fifth section: keep the two sides of every node within one level of each other. Lemma 1 bounds the height of such a tree.",
  },

  height: "Height",
  rotations: "Rotations",
  arrivals: "Arrival order",
  added: "Numbers added",
  orders: {
    shuffled: "Shuffled",
    sorted: "Smallest first",
    middle: "Middle first",
  },

  find: {
    title: "Search the tree",
    question: "You are looking for one number among nine. How many of them do you have to look at?",
    lede: "In this tree, smaller numbers go left and larger ones go right. A search starts at the top, at the root. If your number is smaller than the node's, go left; if it is larger, go right. Move the slider and watch the path change.",
    treeLabel: (n: number, path: string, result: string) =>
      `A search tree with ${n} numbers. The search passes ${path}. ${result}`,
    legend:
      "The number beside each row is how many comparisons it takes to get there. A dashed circle is an empty place.",
    target: "Number to find",
    left: (target: number, key: number) => `${target} < ${key}: go left`,
    right: (target: number, key: number) => `${target} > ${key}: go right`,
    stop: (key: number) => `${key} = ${key}: found`,
    nothing: (target: number, key: number) =>
      target < key
        ? `${target} < ${key}: nothing on the left`
        : `${target} > ${key}: nothing on the right`,
    found: (target: number, n: number) => `${target} found. Comparisons: ${n}.`,
    missing: (target: number, n: number) => `${target} is not in the tree. Comparisons: ${n}.`,
    add: "Add this number",
    present: "Already in the tree",
    full: "The tree is full",
    reset: "Back to the first tree",
    comparisons: "Comparisons",
    heightHint: "most a search can take",
    list: "In a plain list",
    listHint: "most, looking one by one",
    caption:
      "Each comparison rules out everything on one side of the node. If the search ends at an empty place, the number is not in the tree, and that is also where it would be added.",
  },

  order: {
    kicker: "Do the same numbers always make the same tree?",
    title: "The order of arrival decides the shape",
    lede: "These are the numbers from 1 to 15 every time. Each one finds its place by a search and stays there. Change the order they arrive in and watch the height.",
    treeLabel: (order: string, n: number, height: number) =>
      `A search tree with ${n} of 15 numbers. Arrival order: ${order}. Height: ${height}.`,
    legend: "From left to right: the order the numbers arrive in.",
    again: "Shuffle again",
    heightHint: (least: number) => `could be ${least} at best`,
    mean: "Average search",
    meanHint: "comparisons, for a number in the tree",
    caption:
      "When the numbers arrive sorted, each new one goes to the far right. The tree turns into a list, and a search is no better than looking one by one.",
    announce: (n: number, height: number, mean: string) =>
      `${n} numbers. Height ${height}. Average search: ${mean} comparisons.`,
  },

  growth: {
    kicker: "What happens with more numbers?",
    title: "Searching among a million",
    lede: "A tree built in random order is not perfectly even, but it is not far off. Raise the count and compare the average search in the three cases.",
    chartLabel:
      "Average comparisons against how many numbers the tree holds, on a scale that doubles at each step. For random and even trees the lines rise steadily to 26 and 19 at a million. For sorted arrival the curve leaves the top of the chart before 64 numbers.",
    yAxis: "average comparisons",
    xAxis: "numbers in the tree (doubling scale)",
    legend: {
      sorted: "sorted arrival",
      random: "random arrival, by formula",
      flattest: "lowest possible tree",
      dots: "one random tree at each size",
    },
    size: "Numbers in the tree",
    again: "Build new trees",
    sorted: "Sorted arrival",
    random: "Random arrival",
    flattest: "Lowest possible",
    meanHint: "comparisons on average",
    caption:
      "For random arrival the average is 2(1 + 1/n)Hₙ − 3, where Hₙ = 1 + 1/2 + … + 1/n. Doubling the count adds about 1.39 comparisons. With sorted arrival, doubling the count doubles the search.",
    announce: (n: string, sorted: string, random: string, flattest: string) =>
      `${n} numbers. Average comparisons: ${random} for random arrival, ${sorted} for sorted, ${flattest} in the lowest tree.`,
  },

  turn: {
    kicker: "Can a leaning tree be straightened?",
    title: "A rotation changes the height, never the order",
    lede: "The numbers from 1 to 7 arrived in order and made a single line. Press a node: it moves up into the place of the one above it, and that one comes down beside it. Bring the height down to 3.",
    treeLabel: (height: number) => `A search tree with the numbers from 1 to 7. Height: ${height}.`,
    legend: "Press any node except the root.",
    sorted: (keys: string) => `left to right: ${keys}`,
    root: (key: number) => `${key}, the root`,
    lift: (key: number, parent: number) => `Lift ${key} into the place of ${parent}`,
    turned: (key: number, height: number) => `${key} moved up. Height: ${height}.`,
    done: "Height 3. Seven numbers do not fit in a lower tree.",
    shortest: "It cannot be done in fewer rotations.",
    shorter: (n: number) => `It can also be done in ${n} rotations.`,
    reset: "Start again",
    goal: (n: number) => `goal: ${n}`,
    caption:
      "A rotation changes at most three links; everything else stays attached as it was. Each number keeps its column, so read from left to right the order is always 1, 2, 3, 4, 5, 6, 7.",
  },

  balance: {
    kicker: "Can a tree straighten itself?",
    title: "A small repair after each insertion",
    lede: "Both trees receive the same numbers in the same order. After each insertion the AVL tree compares the heights of the two sides of every node on the path. If they differ by 2, it rotates.",
    avl: "AVL tree",
    plain: "Plain tree",
    treeLabel: (name: string, n: number, height: number) =>
      `${name} with ${n} numbers. Height: ${height}.`,
    add: "Add the next number",
    all: "All added",
    untouched: (key: number) => `Added: ${key}. No rotation needed.`,
    repaired: (key: number, at: number, rotations: number) =>
      `Added: ${key}. The sides of ${at} differed by 2. Rotations: ${rotations}.`,
    avlHeight: "AVL height",
    plainHeight: "Plain height",
    rotationsHint: "in total, AVL tree",
    caption:
      "Adelson-Velsky and Landis published this rule in 1962, and the tree carries their initials. Whatever the order of arrival, an AVL tree of a million numbers is at most 28 levels high.",
  },

  recap: {
    lessons: [
      "In a binary search tree, everything to the left of a node is smaller and everything to the right is larger. A search follows one path down from the root.",
      "The longest search takes as many comparisons as the tree is high, and the order of arrival decides the height.",
      "Numbers that arrive sorted turn the tree into a list. In random order the search grows only with the logarithm of the count.",
      "A rotation changes the shape of the tree and leaves the order from left to right as it was.",
      "An AVL tree rotates whenever an insertion upsets its balance, so searches stay short for every arrival order.",
    ],
    footer:
      "A hash table usually finds a key in fewer steps, but it does not keep the order. A tree does: it can also give you the smallest key, the next one, or everything between two values.",
  },

  tour: {
    intro:
      "A search tree turns every question into left or right. First search one, then see what makes it fast or slow.",
    stages: {
      find: {
        tree: "Nine numbers. The thick line is the path of the search, from the root down.",
        slide:
          "The tour changed the number to find. The path turned at the first node it now lies on the other side of.",
        cost: "The number of comparisons is the row where the search ended.",
      },
      order: {
        shape: "Fifteen numbers that arrived in a shuffled order.",
        sorted: "The tour chose smallest first. Every number went to the right of the one before.",
        height: "The height is now 15, and the average search takes 8 comparisons.",
      },
      growth: {
        lines: "Each step to the right doubles the numbers in the tree.",
        million: "The tour went to the far end, about a million numbers.",
        cost: "Random arrival takes about 26 comparisons. Sorted arrival takes half a million.",
      },
      turn: {
        line: "Seven numbers that arrived in order: a tree with no left turns.",
        lift: "The tour pressed 2. It became the root, and 1 came down beside it.",
        height: "The height fell from 7 to 6. Keep going until it is 3.",
      },
      balance: {
        pair: "The same six numbers in both trees.",
        add: "The tour added 7. In the AVL tree, the sides of 5 differed by 2, so it rotated.",
        rotations: "The AVL tree has stayed at height 3. The plain tree is now 7 high.",
      },
    },
  },

  study: {
    topics: {
      searching: "Searching and inserting",
      balance: "Rotations and balance",
      practice: "In a real library",
    },
    notes: {
      "mycodeschool-bst":
        "What a search tree is and why it beats a list, compared with arrays and linked lists.",
      "algs4-bst":
        "A textbook page with the average cost for random keys, the worst case, and code.",
      "fiset-rotations": "Rotations drawn one link at a time. Nine minutes.",
      "mit-6006-avl":
        "A full lecture: how rotations keep the height within a constant of the logarithm.",
      "visualgo-bst": "Build your own search tree or AVL tree and step through each operation.",
      "java-treemap":
        "Java's sorted map. It uses another self-balancing tree, the red-black tree, and can return the next key or a range.",
    },
  },
};

/**
 * The collection's verified bibliography.
 *
 * One record per source, language-neutral, so a citation exists in exactly one
 * place and cannot drift between the English and Turkish dictionaries. What
 * each source supports *in a particular lab* is localized copy and lives in
 * the dictionaries, keyed by the ids below.
 *
 * ## The rule these records are held to
 *
 * Every field here was read from an authoritative register rather than
 * recalled: the DOI registry for anything with a DOI, the arXiv API for the
 * preprints, the published specification for ECMA-262, and the book itself
 * for the textbook. A field that could not
 * be verified is absent rather than guessed, which is why some entries carry
 * no DOI and the textbook carries no year.
 *
 * A source earns its place by supporting the theory or method a lab actually
 * implements. None of them describes our implementation, and the `supports`
 * copy in the dictionaries is written to say so.
 */

export interface Source {
  /** Authors, as the publication lists them. */
  readonly authors: string;
  /** Exact title, as published. */
  readonly title: string;
  /** Journal, proceedings or publisher, with volume and pages where they exist. */
  readonly venue: string;
  /** Publication year, or null when it could not be verified. */
  readonly year: number | null;
  /** Registered DOI, or null when the work has none. */
  readonly doi: string | null;
  /** A stable official address, for works without a DOI. */
  readonly url: string | null;
}

export const SOURCES = {
  openIntro: {
    authors: "Diez, D. M., Çetinkaya-Rundel, M., & Barr, C. D.",
    title: "OpenIntro Statistics, 4th edition",
    venue: "OpenIntro (free textbook)",
    year: 2019,
    doi: null,
    url: "https://www.openintro.org/book/os/",
  },
  anscombe: {
    authors: "Anscombe, F. J.",
    title: "Graphs in Statistical Analysis",
    venue: "The American Statistician, 27(1), 17–21",
    year: 1973,
    doi: "10.1080/00031305.1973.10478966",
    url: null,
  },
  shannon: {
    authors: "Shannon, C. E.",
    title: "A Mathematical Theory of Communication",
    venue: "Bell System Technical Journal, 27(3), 379–423",
    year: 1948,
    doi: "10.1002/j.1538-7305.1948.tb01338.x",
    url: null,
  },
  katz: {
    authors: "Katz, S.",
    title:
      "Estimation of probabilities from sparse data for the language model component of a speech recognizer",
    venue: "IEEE Transactions on Acoustics, Speech, and Signal Processing, 35(3), 400–401",
    year: 1987,
    doi: "10.1109/TASSP.1987.1165125",
    url: null,
  },
  neuralLm: {
    authors: "Bengio, Y., Ducharme, R., Vincent, P., & Jauvin, C.",
    title: "A Neural Probabilistic Language Model",
    venue: "Journal of Machine Learning Research, 3, 1137–1155",
    year: 2003,
    // JMLR registers no DOI for it.
    doi: null,
    url: "https://www.jmlr.org/papers/v3/bengio03a.html",
  },
  degeneration: {
    authors: "Holtzman, A., Buys, J., Du, L., Forbes, M., & Choi, Y.",
    title: "The Curious Case of Neural Text Degeneration",
    venue: "International Conference on Learning Representations (ICLR 2020); arXiv:1904.09751",
    year: 2020,
    doi: null,
    url: "https://arxiv.org/abs/1904.09751",
  },
  astar: {
    authors: "Hart, P. E., Nilsson, N. J., & Raphael, B.",
    title: "A Formal Basis for the Heuristic Determination of Minimum Cost Paths",
    venue: "IEEE Transactions on Systems Science and Cybernetics, 4(2), 100–107",
    year: 1968,
    doi: "10.1109/TSSC.1968.300136",
    url: null,
  },
  dijkstra: {
    authors: "Dijkstra, E. W.",
    title: "A note on two problems in connexion with graphs",
    venue: "Numerische Mathematik, 1(1), 269–271",
    year: 1959,
    doi: "10.1007/BF01386390",
    url: null,
  },
  backpropagation: {
    authors: "Rumelhart, D. E., Hinton, G. E., & Williams, R. J.",
    title: "Learning representations by back-propagating errors",
    venue: "Nature, 323(6088), 533–536",
    year: 1986,
    doi: "10.1038/323533a0",
    url: null,
  },
  qLearning: {
    authors: "Watkins, C. J. C. H., & Dayan, P.",
    title: "Q-learning",
    venue: "Machine Learning, 8(3–4), 279–292",
    year: 1992,
    doi: "10.1007/BF00992698",
    url: null,
  },
  gloveVectors: {
    authors: "Pennington, J., Socher, R., & Manning, C. D.",
    title: "GloVe: Global Vectors for Word Representation",
    venue:
      "Proceedings of the 2014 Conference on Empirical Methods in Natural Language Processing (EMNLP), 1532–1543, Association for Computational Linguistics",
    year: 2014,
    doi: "10.3115/v1/D14-1162",
    url: null,
  },
  subwordBpe: {
    authors: "Sennrich, R., Haddow, B., & Birch, A.",
    title: "Neural Machine Translation of Rare Words with Subword Units",
    venue:
      "Proceedings of the 54th Annual Meeting of the Association for Computational Linguistics (Volume 1: Long Papers), 1715–1725",
    year: 2016,
    doi: "10.18653/v1/P16-1162",
    url: null,
  },
  transformer: {
    authors:
      "Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, L., & Polosukhin, I.",
    title: "Attention Is All You Need",
    venue: "arXiv:1706.03762",
    year: 2017,
    // The arXiv record carries no DOI, so none is printed.
    doi: null,
    url: "https://arxiv.org/abs/1706.03762",
  },
  adam: {
    authors: "Kingma, D. P., & Ba, J.",
    title: "Adam: A Method for Stochastic Optimization",
    venue:
      "3rd International Conference on Learning Representations (ICLR), San Diego; arXiv:1412.6980",
    year: 2015,
    doi: null,
    url: "https://arxiv.org/abs/1412.6980",
  },
  momentum: {
    authors: "Polyak, B. T.",
    title: "Some methods of speeding up the convergence of iteration methods",
    venue: "USSR Computational Mathematics and Mathematical Physics, 4(5), 1–17",
    year: 1964,
    doi: "10.1016/0041-5553(64)90137-5",
    url: null,
  },
  simpson: {
    authors: "Simpson, E. H.",
    title: "The Interpretation of Interaction in Contingency Tables",
    venue: "Journal of the Royal Statistical Society: Series B, 13(2), 238–241",
    year: 1951,
    doi: "10.1111/j.2517-6161.1951.tb00088.x",
    url: null,
  },
  sha2: {
    authors: "National Institute of Standards and Technology",
    title: "Secure Hash Standard (SHS), FIPS PUB 180-4",
    venue: "U.S. Department of Commerce",
    year: 2015,
    doi: "10.6028/NIST.FIPS.180-4",
    url: null,
  },
  ieee754: {
    // The DOI registry lists no personal authors and leaves the issue date
    // empty. The year is the standard's own designation, 754-2019, which the
    // record's creation date (2019-07-18) and its DOI agree with.
    authors: "IEEE",
    title: "IEEE Standard for Floating-Point Arithmetic",
    venue: "IEEE Std 754-2019, ISBN 978-1-5044-5924-2",
    year: 2019,
    doi: "10.1109/IEEESTD.2019.8766229",
    url: null,
  },
  goldberg: {
    authors: "Goldberg, D.",
    title: "What every computer scientist should know about floating-point arithmetic",
    venue: "ACM Computing Surveys, 23(1), 5–48",
    year: 1991,
    doi: "10.1145/103162.103163",
    url: null,
  },
  ecma262: {
    authors: "Ecma International",
    title: "ECMAScript® 2024 Language Specification",
    venue: "ECMA-262, 15th edition",
    year: 2024,
    doi: null,
    url: "https://262.ecma-international.org/15.0/",
  },
  bfloat16: {
    authors:
      "Kalamkar, D., Mudigere, D., Mellempudi, N., Das, D., Banerjee, K., Avancha, S., Vooturi, D. T., Jammalamadaka, N., Huang, J., Yuen, H., Yang, J., Park, J., Heinecke, A., Georganas, E., Srinivasan, S., Kundu, A., Smelyanskiy, M., Kaul, B., & Dubey, P.",
    title: "A Study of BFLOAT16 for Deep Learning Training",
    venue: "arXiv:1905.12322",
    year: 2019,
    // The arXiv record carries no DOI, so none is printed.
    doi: null,
    url: "https://arxiv.org/abs/1905.12322",
  },
  mixedPrecision: {
    authors:
      "Micikevicius, P., Narang, S., Alben, J., Diamos, G., Elsen, E., Garcia, D., Ginsburg, B., Houston, M., Kuchaiev, O., Venkatesh, G., & Wu, H.",
    title: "Mixed Precision Training",
    venue: "International Conference on Learning Representations (ICLR 2018); arXiv:1710.03740",
    year: 2018,
    doi: null,
    url: "https://arxiv.org/abs/1710.03740",
  },
  lecunZip: {
    authors:
      "LeCun, Y., Boser, B., Denker, J. S., Henderson, D., Howard, R. E., Hubbard, W., & Jackel, L. D.",
    title: "Backpropagation Applied to Handwritten Zip Code Recognition",
    venue: "Neural Computation, 1(4), 541–551",
    year: 1989,
    doi: "10.1162/neco.1989.1.4.541",
    url: null,
  },
  convArithmetic: {
    authors: "Dumoulin, V., & Visin, F.",
    title: "A guide to convolution arithmetic for deep learning",
    venue: "arXiv:1603.07285",
    year: 2016,
    // The arXiv record carries no DOI, so none is printed.
    doi: null,
    url: "https://arxiv.org/abs/1603.07285",
  },
  vgg: {
    authors: "Simonyan, K., & Zisserman, A.",
    title: "Very Deep Convolutional Networks for Large-Scale Image Recognition",
    venue:
      "3rd International Conference on Learning Representations (ICLR), San Diego; arXiv:1409.1556",
    year: 2015,
    doi: null,
    url: "https://arxiv.org/abs/1409.1556",
  },
  alexnet: {
    authors: "Krizhevsky, A., Sutskever, I., & Hinton, G. E.",
    title: "ImageNet classification with deep convolutional neural networks",
    venue: "Communications of the ACM, 60(6), 84–90",
    year: 2017,
    doi: "10.1145/3065386",
    url: null,
  },
  hubelWiesel: {
    authors: "Hubel, D. H., & Wiesel, T. N.",
    title:
      "Receptive fields, binocular interaction and functional architecture in the cat's visual cortex",
    venue: "The Journal of Physiology, 160(1), 106–154",
    year: 1962,
    doi: "10.1113/jphysiol.1962.sp006837",
    url: null,
  },
  peterson: {
    authors: "Peterson, W. W.",
    title: "Addressing for Random-Access Storage",
    venue: "IBM Journal of Research and Development, 1(2), 130–146",
    year: 1957,
    doi: "10.1147/rd.12.0130",
    url: null,
  },
  linearProbing: {
    authors: "Flajolet, P., Poblete, P., & Viola, A.",
    title: "On the Analysis of Linear Probing Hashing",
    venue: "Algorithmica, 22(4), 490–515",
    year: 1998,
    doi: "10.1007/PL00009236",
    url: null,
  },
  birthday: {
    authors: "McKinney, E. H.",
    title: "Generalized Birthday Problem",
    venue: "The American Mathematical Monthly, 73(4), 385",
    year: 1966,
    doi: "10.2307/2315408",
    url: null,
  },
  amortized: {
    authors: "Tarjan, R. E.",
    title: "Amortized Computational Complexity",
    venue: "SIAM Journal on Algebraic Discrete Methods, 6(2), 306–318",
    year: 1985,
    doi: "10.1137/0606031",
    url: null,
  },
  nonequilibrium: {
    authors: "Sohl-Dickstein, J., Weiss, E. A., Maheswaranathan, N., & Ganguli, S.",
    title: "Deep Unsupervised Learning using Nonequilibrium Thermodynamics",
    venue: "arXiv:1503.03585",
    year: 2015,
    doi: null,
    url: "https://arxiv.org/abs/1503.03585",
  },
  ddpm: {
    authors: "Ho, J., Jain, A., & Abbeel, P.",
    title: "Denoising Diffusion Probabilistic Models",
    venue: "arXiv:2006.11239",
    year: 2020,
    doi: null,
    url: "https://arxiv.org/abs/2006.11239",
  },
  ddim: {
    authors: "Song, J., Meng, C., & Ermon, S.",
    title: "Denoising Diffusion Implicit Models",
    venue: "International Conference on Learning Representations (ICLR)",
    year: 2021,
    doi: null,
    url: "https://arxiv.org/abs/2010.02502",
  },
  memorization: {
    authors: "Gu, X., Du, C., Pang, T., Li, C., Lin, M., & Wang, Y.",
    title: "On Memorization in Diffusion Models",
    venue: "Transactions on Machine Learning Research",
    year: 2025,
    doi: null,
    url: "https://arxiv.org/abs/2310.02664",
  },
  islBook: {
    authors: "James, G., Witten, D., Hastie, T., Tibshirani, R., & Taylor, J.",
    title: "An Introduction to Statistical Learning: with Applications in Python",
    venue: "Springer Texts in Statistics",
    year: 2023,
    doi: "10.1007/978-3-031-38747-0",
    url: null,
  },
  coverHart: {
    authors: "Cover, T., & Hart, P.",
    title: "Nearest neighbor pattern classification",
    venue: "IEEE Transactions on Information Theory, 13(1), 21–27",
    year: 1967,
    doi: "10.1109/TIT.1967.1053964",
    url: null,
  },
  stone: {
    authors: "Stone, M.",
    title: "Cross-Validatory Choice and Assessment of Statistical Predictions",
    venue: "Journal of the Royal Statistical Society: Series B, 36(2), 111–133",
    year: 1974,
    doi: "10.1111/j.2517-6161.1974.tb00994.x",
    url: null,
  },
  adaptiveSorting: {
    authors: "Estivill-Castro, V., & Wood, D.",
    title: "A survey of adaptive sorting algorithms",
    venue: "ACM Computing Surveys, 24(4), 441–476",
    year: 1992,
    doi: "10.1145/146370.146381",
    url: null,
  },
  hibbard: {
    authors: "Hibbard, T. N.",
    title:
      "Some Combinatorial Properties of Certain Trees With Applications to Searching and Sorting",
    venue: "Journal of the ACM, 9(1), 13–28",
    year: 1962,
    doi: "10.1145/321105.321108",
    url: null,
  },
  avl: {
    // Read in the English translation; the Russian original is the one a
    // register keeps (Math-Net.Ru), so that is where the link goes.
    authors: "Adel'son-Vel'skii, G. M., & Landis, E. M.",
    title: "An algorithm for the organization of information",
    venue: "Soviet Mathematics Doklady, 3, 1259–1263",
    year: 1962,
    doi: null,
    url: "https://www.mathnet.ru/eng/dan26964",
  },
  javaApi: {
    // The specification names its release, Java SE 21, which was made
    // generally available in September 2023; the year is that release's.
    authors: "Oracle",
    title: "Java Platform, Standard Edition 21 API Specification: String.hashCode and HashMap",
    venue: "Java SE 21 & JDK 21",
    year: 2023,
    doi: null,
    url: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html#hashCode()",
  },
  linnainmaa: {
    authors: "Linnainmaa, S.",
    title: "Taylor expansion of the accumulated rounding error",
    venue: "BIT, 16(2), 146–160",
    year: 1976,
    doi: "10.1007/BF01931367",
    url: null,
  },
  griewank: {
    authors: "Griewank, A., & Walther, A.",
    title: "Evaluating Derivatives: Principles and Techniques of Algorithmic Differentiation",
    venue: "Society for Industrial and Applied Mathematics, 2nd edition",
    year: 2008,
    doi: "10.1137/1.9780898717761",
    url: null,
  },
  autodiffSurvey: {
    authors: "Baydin, A. G., Pearlmutter, B. A., Radul, A. A., & Siskind, J. M.",
    title: "Automatic differentiation in machine learning: a survey",
    venue: "Journal of Machine Learning Research, 18(153), 1–43; arXiv:1502.05767",
    year: 2018,
    doi: null,
    url: "https://arxiv.org/abs/1502.05767",
  },
  vanishing: {
    authors: "Bengio, Y., Simard, P., & Frasconi, P.",
    title: "Learning long-term dependencies with gradient descent is difficult",
    venue: "IEEE Transactions on Neural Networks, 5(2), 157–166",
    year: 1994,
    doi: "10.1109/72.279181",
    url: null,
  },
  // Cache locality. These four were checked against the publisher's own
  // listing and at least two independent references, but not against the DOI
  // registry itself, which could not be reached from where they were added.
  // Re-read them there when you can.
  drepper: {
    authors: "Drepper, U.",
    title: "What Every Programmer Should Know About Memory",
    venue: "LWN.net, serialized in nine parts from September 2007",
    year: 2007,
    doi: null,
    url: "https://lwn.net/Articles/250967/",
  },
  memoryWall: {
    authors: "Wulf, W. A., & McKee, S. A.",
    title: "Hitting the memory wall: implications of the obvious",
    venue: "ACM SIGARCH Computer Architecture News, 23(1), 20–24",
    year: 1995,
    doi: "10.1145/216585.216588",
    url: null,
  },
  blocked: {
    authors: "Lam, M. S., Rothberg, E. E., & Wolf, M. E.",
    title: "The cache performance and optimizations of blocked algorithms",
    venue:
      "Proceedings of the Fourth International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS IV), 63–74",
    year: 1991,
    doi: "10.1145/106972.106981",
    url: null,
  },
  locality: {
    authors: "Denning, P. J.",
    title: "The locality principle",
    venue: "Communications of the ACM, 48(7), 19–24",
    year: 2005,
    doi: "10.1145/1070838.1070856",
    url: null,
  },
  // Race condition. Checked the same way as the cache-locality four: the
  // publisher's listing and independent references, not the DOI registry,
  // which could not be reached from where they were added. The textbook's
  // year is that of its version 1.00, as library catalogues record it.
  ostep: {
    authors: "Arpaci-Dusseau, R. H., & Arpaci-Dusseau, A. C.",
    title: "Concurrency: An Introduction",
    venue: "Operating Systems: Three Easy Pieces, version 1.00, chapter 26. Arpaci-Dusseau Books",
    year: 2018,
    doi: null,
    url: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf",
  },
  mutex: {
    authors: "Dijkstra, E. W.",
    title: "Solution of a problem in concurrent programming control",
    venue: "Communications of the ACM, 8(9), 569",
    year: 1965,
    doi: "10.1145/365559.365617",
    url: null,
  },
  concurrencyBugs: {
    authors: "Lu, S., Park, S., Seo, E., & Zhou, Y.",
    title:
      "Learning from mistakes: a comprehensive study on real world concurrency bug characteristics",
    venue:
      "Proceedings of the 13th International Conference on Architectural Support for Programming Languages and Operating Systems (ASPLOS XIII), 329–339",
    year: 2008,
    doi: "10.1145/1346281.1346323",
    url: null,
  },
  therac: {
    authors: "Leveson, N. G., & Turner, C. S.",
    title: "An investigation of the Therac-25 accidents",
    venue: "Computer, 26(7), 18–41",
    year: 1993,
    doi: "10.1109/MC.1993.274940",
    url: null,
  },
  statisticalInference: {
    authors: "Casella, G., & Berger, R. L.",
    title: "Statistical Inference, 2nd edition",
    venue: "Duxbury Press, Pacific Grove, CA",
    // The copy consulted carries no copyright page, so no year is claimed.
    year: null,
    doi: null,
    url: null,
  },
  ijepa: {
    authors:
      "Assran, M., Duval, Q., Misra, I., Bojanowski, P., Vincent, P., Rabbat, M., LeCun, Y., & Ballas, N.",
    title: "Self-Supervised Learning from Images with a Joint-Embedding Predictive Architecture",
    venue:
      "Proceedings of the IEEE/CVF Conference on Computer Vision and Pattern Recognition (CVPR), 15619–15629",
    year: 2023,
    doi: "10.1109/CVPR52729.2023.01499",
    url: null,
  },
  byol: {
    authors:
      "Grill, J.-B., Strub, F., Altché, F., Tallec, C., Richemond, P., Buchatskaya, E., Doersch, C., Pires, B. A., Guo, Z., Azar, M. G., Piot, B., Kavukcuoglu, K., Munos, R., & Valko, M.",
    title: "Bootstrap Your Own Latent - A New Approach to Self-Supervised Learning",
    venue: "Advances in Neural Information Processing Systems 33",
    year: 2020,
    // NeurIPS proceedings carry no DOI.
    doi: null,
    url: "https://proceedings.neurips.cc/paper/2020/hash/f3ada80d5c4ee70142b17b8192b2958e-Abstract.html",
  },
  lecunPath: {
    authors: "LeCun, Y.",
    title: "A Path Towards Autonomous Machine Intelligence (version 0.9.2)",
    venue: "OpenReview",
    year: 2022,
    doi: null,
    url: "https://openreview.net/forum?id=BZ5a1r-kVsf",
  },
  pearson: {
    authors: "Pearson, K.",
    title: "On lines and planes of closest fit to systems of points in space",
    venue:
      "The London, Edinburgh, and Dublin Philosophical Magazine and Journal of Science, 2(11), 559–572",
    year: 1901,
    doi: "10.1080/14786440109462720",
    url: null,
  },
  hotelling: {
    authors: "Hotelling, H.",
    title: "Analysis of a complex of statistical variables into principal components",
    venue: "Journal of Educational Psychology, 24(6), 417–441",
    year: 1933,
    doi: "10.1037/h0071325",
    url: null,
  },
} as const satisfies Record<string, Source>;

export type SourceId = keyof typeof SOURCES;

/** The bibliographic line, assembled in one place so every lab prints it alike. */
export function formatSource(id: SourceId): string {
  const source = SOURCES[id];
  // The year carries the separating full stop, so an author list that already
  // ends in an initial does not gain a second one: "Berger, R. L.." is not a
  // citation anybody would print, and stripping that stop would eat the
  // initial's own.
  const head = source.year === null ? source.authors : `${source.authors} (${source.year}).`;
  return `${head} ${source.title}. ${source.venue}.`;
}

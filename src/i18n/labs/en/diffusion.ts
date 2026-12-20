/** More digits for small shares, and none for a share that is as good as zero. */
const digits = (share: number) => (share < 0.00005 || share >= 0.1 ? 0 : share < 0.001 ? 2 : 1);

const copy = {
  percent: (share: number) => `${(share * 100).toFixed(digits(share))}%`,
  decimal: (n: number) => n.toFixed(0),
  shapes: ["Ring", "Cross", "Diamond", "Bars"],
  shape: "Shape",
  odds: "How likely each shape is",
  newNoise: "New noise",
  noise: {
    title: "Adding noise to a shape",
    question: "How much noise does it take before a shape is no longer there?",
    lede: "Every step replaces a little of the image with random noise. Move the slider, and note the step where you can no longer tell the shape. The model reads the same image and gives its own guess.",
    caption:
      "The model knows four shapes and computes how likely each one is. It averages more than 90% certainty up to step 50, after the shape has become hard to see. At step 60 almost nothing of the shape is left, and all four are about equally likely.",
    clean: "The shape",
    noisy: (step: number) => `After ${step} steps of noise`,
    noisyLabel: (shape: string, step: number) => `${shape} after ${step} of 60 noise steps.`,
    step: "Noise steps",
    signal: "Signal share",
    signalHint: "the rest is noise",
    guess: "The model's guess",
    guessHint: "most likely shape",
    announce: (step: number, guess: string) => `${step} noise steps. The model's guess: ${guess}.`,
  },
  steps: {
    kicker: "Why so many steps?",
    title: "One step gives a blur, many steps give a shape",
    lede: "Start from noise alone, with no shape hidden in it. First go back in one step. Then raise the number of steps and run it again.",
    caption:
      "In pure noise every shape is about equally likely, so the best single estimate is the average of all four: a blur. With more steps the image moves only part of the way towards the estimate. A small lead for one shape grows at the next step, until one shape is left. The same noise with the same number of steps always gives the same result. This way of stepping is called DDIM.",
    start: "Noise alone",
    sample: "Image now",
    result: "Result",
    sampleLabel: (done: number, count: number) => `The image after ${done} of ${count} steps back.`,
    estimate: "The model's estimate",
    estimateLabel: (shape: string, percent: string) =>
      `The average of the known shapes by their probability. Most likely: ${shape}, ${percent}.`,
    count: "Number of steps",
    run: "Run all steps",
    one: "One step",
    again: "Back to the noise",
    left: "Steps left",
    likely: "Most likely shape",
    announce: (count: number, shape: string, percent: string) =>
      `Finished in ${count} steps. Most likely shape at the last step: ${shape}, ${percent}.`,
  },
  known: {
    kicker: "Can it return something new?",
    title: "A shape it does not know cannot come back",
    lede: "The noisy image on the left is made from a ring, and the ring is still easy to see. Take the ring out of the shapes the model knows, and look at the result.",
    caption:
      "The way back uses the noisy image and the shapes the model knows. It is never told which shape the image was made from. Without the ring it returns another shape, even at 5 steps of noise. When there is little noise, that is the diamond, the closest one to a ring. More steps do not help: the knowledge is missing.",
    known: "Shapes the model knows",
    source: "The image is made from",
    noisy: "Noisy image",
    result: "After the way back",
    returned: "Returned shape",
    same: "the shape the image was made from",
    other: "not the shape the image was made from",
    announce: (source: string, result: string) => `Made from: ${source}. Returned: ${result}.`,
  },
  many: {
    kicker: "Where does variety come from?",
    title: "The results follow the data",
    lede: "Forty different noises, each taken back to a shape. Change how much of the data the rings make up, and count the rings in the results.",
    caption:
      "The noise decides which shape one start becomes. The data decide how many starts become each shape: a shape that is common in the data is common in the results. That needs enough steps. With equal shares and only 2 steps the shapes are sharp, but most starts end at the ring or the diamond, the two shapes closest to the average.",
    gridLabel: (count: number, summary: string) => `${count} results. ${summary}.`,
    counts: "How many results of each shape",
    share: "Rings in the data",
    rings: "Rings in the results",
    expected: "Expected",
    expectedHint: "share in the data × 40",
  },
  real: {
    title: "What a trained model does differently",
    body: "No neural network is trained here. With four known shapes the best possible denoiser can be computed exactly, and it can only give those shapes back. An image model learns its denoiser from a very large number of images. It does not match the exact one, and it can make images that are not in its data. When the data are few, a trained model also starts to copy them.",
    link: "Learning or memorising? The generalisation lab",
  },
  sources: {
    title: "Sources",
    nonequilibrium: "The idea: destroy structure step by step, then learn the way back.",
    ddpm: "The form used for images today, with a network that estimates the noise.",
    ddim: "The step used here: no new randomness on the way back, and fewer steps traded against quality.",
    memorization:
      "The exact denoiser can only repeat its data; trained models approach it when the data are few.",
  },
  recap: {
    lessons: [
      "Noise removes a shape gradually. The model can still find it after the eye has lost it.",
      "One step gives the average of what is likely. Many small steps settle on one image.",
      "The way back can only return what the model knows.",
      "The noise gives variety; the data give the proportions.",
    ],
    footer:
      "The model is exact, not trained: Bayes' rule over four shapes of 16 × 16 pixels with Gaussian noise. Pixels are clipped for display only. Step 60 keeps 0.01% of the signal, so starting from pure noise is a very close approximation.",
  },
  tour: {
    intro: "Add noise to a shape, then follow the way back.",
    stages: {
      noise: {
        compare: "On the left is the shape. On the right is the same shape with noise added.",
        more: "45 steps. The shape is hard to see, but the model is still almost certain.",
        guess: "This is the model's most likely shape, and how certain it is.",
      },
      steps: {
        noise:
          "On the left there is only noise. On the right is the model's estimate: all four shapes at once.",
        many: "Now 60 small steps instead of one.",
        run: "The estimate leans towards one shape, a little more at every step.",
      },
      known: {
        ring: "The ring is easy to see in the noisy image, and it comes back clean.",
        remove: "The ring is now unknown to the model. The same noisy image returns another shape.",
        result: "The returned shape is written here.",
      },
      many: {
        grid: "Forty noises became forty shapes. The rings are in colour.",
        share:
          "Now most of the data are rings. The noises are the same, but more of them end at a ring.",
        count: "The count stays close to the share in the data.",
      },
    },
  },
  study: {
    topics: {
      visual: "Start visually",
      foundations: "Mathematical foundations",
      practice: "Build and sample",
    },
    notes: {
      "hf-ddim":
        "How DDIM updates samples from denoising predictions; this lab substitutes an analytical four-shape posterior for a trained network.",
      "welch-diffusion":
        "Start with a visual account of image generation. Its text/video models go beyond this lab’s four-shape prior.",
      "hf-diffusion-video":
        "Watch a notebook walkthrough linked by the Hugging Face course. Connect the lab’s noise and reverse-step controls to a trained denoiser.",
      "diffusion-tutorial":
        "Follow the equations from forward corruption to reverse sampling; a deeper mathematical next step after the lab.",
      "ddpm-paper":
        "Read the original DDPM formulation to distinguish the fixed forward process from the learned reverse process.",
      "ddim-paper":
        "Read the deterministic sampling construction behind this lab’s reverse update; its denoiser here is analytical, not a trained network.",
      "hf-diffusion-course":
        "Work through course notebooks to train a real diffusion model; unlike this lab, this requires a Python environment.",
      "annotated-diffusion":
        "Trace the PyTorch implementation from noise schedules through U-Net training and sampling. Best after the introductory material.",
      "udl-book":
        "Open the free book on the author’s site and find the diffusion models chapter. Requires mathematics; compare the lab’s analytic denoising with a trained model’s noise prediction.",
    },
  },
};
export default copy;

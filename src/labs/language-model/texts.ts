import type { Language } from "@/app/preferences";

/**
 * The text each model has read, all of it.
 *
 * Written for this lab, because it has to fit on a screen: the second section
 * shows the whole text and marks every place a number was counted from. The
 * same few animals do the same few things in the same few places, so that one
 * word back leaves many ways on and three words back leave hardly any.
 *
 * One text per language, not a translation of one another. The words have to
 * be in the visitor's own language, or they cannot judge whether a sentence
 * the model wrote makes sense.
 */
export interface LabText {
  readonly text: string;
  /** What the first and third sections begin with; empty for a blank page. */
  readonly start: readonly string[];
  /**
   * The second section's openings. `unseen` ends in three words that never
   * stand together in the text, which is what makes the model look at fewer.
   */
  readonly prompts: Readonly<Record<PromptId, readonly string[]>>;
}

export type PromptId = "wide" | "narrow" | "unseen";
export const PROMPT_IDS: readonly PromptId[] = ["wide", "narrow", "unseen"];

const words = (text: string): string[] => text.split(" ");

const EN: LabText = {
  text: `
the cat sat on the wall. the cat sat on the chair. the cat sat on the wall all day.
the cat sat on the wall in the garden. the cat sat by the door. the cat sat in the tree.
the cat slept on the chair. the cat slept all day. the cat slept in the garden.
the cat ran into the garden. the cat ran after the bird. the cat saw a bird in the garden.
the cat saw a mouse. the cat drank the milk.
the dog ran into the garden. the dog ran after the ball. the dog ran after the cat.
the dog ran into the kitchen. the dog slept by the door. the dog slept in the kitchen.
the dog found a ball in the garden. the dog found a bone. the dog waited by the door.
the child ran into the garden. the child ran to the school. the child found a ball in the garden.
the child read a book in the garden. the child drew a cat on the wall. the child drew a bird.
the bird sat on the wall. the bird sat in the tree. the bird sang in the tree. the bird saw the cat.
the mouse ran under the chair. the mouse slept under the chair.
a bird sang in the garden. a cat sat on the wall. a dog waited by the door.`,
  start: ["the"],
  prompts: {
    wide: words("the cat sat on the"),
    narrow: words("the child found a"),
    unseen: words("the mouse waited on the"),
  },
};

const TR: LabText = {
  text: `
kedi duvarın üstünde oturdu. kedi duvarın üstünde uyudu. kedi duvarın üstünde bir kuş gördü.
kedi duvarın üstünde bütün gün oturdu. kedi sandalyenin üstünde oturdu.
kedi sandalyenin üstünde uyudu. kedi bahçede uyudu. kedi bahçede bir kuş gördü.
kedi bahçede bir fare gördü. kedi bahçeye koştu. kedi kuşun peşinden koştu.
kedi mutfakta bir fare gördü. kedi mutfakta sütü içti. kedi bütün gün uyudu.
köpek kapının önünde uyudu. köpek kapının önünde bekledi. köpek kapının önünde oturdu.
köpek bütün gün kapının önünde bekledi. köpek kapının önünde bir kemik buldu.
köpek bahçeye koştu. köpek topun peşinden koştu. köpek kedinin peşinden koştu.
köpek bahçede bir top buldu. köpek mutfakta uyudu.
çocuk bahçeye koştu. çocuk bahçede bir top buldu. çocuk bahçede bir kitap okudu.
çocuk duvarın üstünde oturdu. çocuk kapının önünde bekledi. çocuk bir kuş çizdi.
kuş duvarın üstünde oturdu. kuş ağaçta öttü. kuş ağaçta oturdu. kuş kediyi gördü.
fare sandalyenin altında uyudu. fare mutfağa kaçtı.
bahçede bir kuş öttü. duvarın üstünde bir kedi oturdu. kapının önünde bir köpek bekledi.`,
  start: [],
  prompts: {
    wide: words("kedi bahçede bir"),
    narrow: words("köpek bahçede bir"),
    unseen: words("fare bahçede bir"),
  },
};

export const TEXTS: Readonly<Record<Language, LabText>> = { en: EN, tr: TR };

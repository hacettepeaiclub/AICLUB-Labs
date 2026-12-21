import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * The type scale, exactly as `tailwind.config.ts` declares it.
 *
 * tailwind-merge does not read the Tailwind config; it classifies a class by
 * its *shape*, and files `text-title`, `text-body-sm` and the rest as colours
 * unless told otherwise. The development check below uses it, so it is told.
 * `cn.test.ts` checks the list against the config so the two cannot drift
 * apart.
 */
export const FONT_SIZES = [
  "display-xl",
  "display-lg",
  "display-md",
  "title",
  "body-lg",
  "body",
  "body-sm",
  "caption",
  "overline",
] as const;

/**
 * Only in development and tests: production builds replace `DEV` with
 * `false`, and the library is left out of the bundle with the branch.
 */
const merge = import.meta.env.DEV
  ? extendTailwindMerge({
      extend: { classGroups: { "font-size": [{ text: [...FONT_SIZES] }] } },
    })
  : null;

/** The classes in `classes` that a later class in it would override. */
export function overridden(classes: string): string[] {
  if (!merge) return [];
  const kept = new Set(merge(classes).split(" "));
  return [...new Set(classes.split(/\s+/).filter(Boolean))].filter((c) => !kept.has(c));
}

/**
 * Join conditional class names.
 *
 * ## Why there is no conflict resolution
 *
 * This used to run every result through tailwind-merge, so that a later
 * `px-2` silently replaced an earlier `px-4`. That library was a fifth of the
 * entry chunk (6.7 of 37.7 KB gzipped), downloaded before anything else on
 * every page, and it resolved a conflict in only fourteen places in the whole
 * collection, every one of which can say what it means instead: a ternary
 * rather than two classes that both apply.
 *
 * With plain joining, two classes from one group both reach the element and
 * the stylesheet's own order decides between them, which is not the order
 * they were written in. So in development and in tests every call is checked:
 * a class that a later one would have replaced is reported, and in tests it
 * fails. Choose one at the call site.
 */
export function cn(...inputs: ClassValue[]): string {
  const classes = clsx(inputs);
  if (import.meta.env.DEV) {
    const lost = overridden(classes);
    if (lost.length > 0) {
      const message = `cn(): "${lost.join(" ")}" is overridden by a later class in "${classes}". Both now reach the element; pick one where the classes are chosen.`;
      if (import.meta.env.MODE === "test") throw new Error(message);
      console.error(message);
    }
  }
  return classes;
}

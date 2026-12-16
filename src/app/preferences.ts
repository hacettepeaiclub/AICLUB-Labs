import { isTurkishPath } from "@/lib/paths";

/**
 * The two preferences the visitor owns: theme and language.
 *
 * Kept in one small module with no React in it, because the same reading logic
 * has to run twice — once in the blocking script in `index.html` before React
 * exists, and once inside the providers. Two copies of "which theme is this"
 * is exactly how a theme flash gets introduced.
 */

export const THEME_KEY = "aiclub-labs-theme";
export const LANGUAGE_KEY = "aiclub-labs-language";

export type ThemeName = "dark" | "light";
export type Language = "en" | "tr";

/**
 * Dark is what the collection shipped with. English is what a visitor gets
 * when neither their own choice nor their browser names a language the site
 * speaks.
 */
export const DEFAULT_THEME: ThemeName = "dark";
export const DEFAULT_LANGUAGE: Language = "en";

export const isTheme = (value: unknown): value is ThemeName =>
  value === "dark" || value === "light";

export const isLanguage = (value: unknown): value is Language => value === "en" || value === "tr";

/**
 * The first language the browser asks for that the site speaks.
 *
 * In the browser's own order, so someone who lists English before Turkish gets
 * English. This is a guess, never stored: the visitor's choice in the switcher
 * is, and it always wins. `index.html` makes the same guess before React
 * exists; `preferences.test.ts` holds the two to the same answers.
 */
export function browserLanguage(): Language {
  if (typeof navigator === "undefined") return DEFAULT_LANGUAGE;
  const wanted = navigator.languages ?? [navigator.language];
  for (const tag of wanted) {
    const code = String(tag).toLowerCase().split("-")[0];
    if (isLanguage(code)) return code;
  }
  return DEFAULT_LANGUAGE;
}

/**
 * Read a stored preference.
 *
 * Storage can throw outright — Safari in private mode, an embedded webview, a
 * browser set to block site data — so every read is guarded and falls back to
 * the default rather than taking the page down with it.
 */
function readStored<T>(key: string, guard: (v: unknown) => v is T, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return guard(raw) ? raw : fallback;
  } catch {
    return fallback;
  }
}

export const readTheme = (): ThemeName => readStored(THEME_KEY, isTheme, DEFAULT_THEME);

/**
 * The language to open in.
 *
 * A Turkish address is always Turkish: it is what a Turkish search result or
 * a link shared from a Turkish page promised. Any other address is the page
 * itself rather than its English version, and opens in the visitor's own
 * language.
 */
export function readLanguage(): Language {
  if (isTurkishPath(window.location.pathname)) return "tr";
  return readStored(LANGUAGE_KEY, isLanguage, browserLanguage());
}

export function writePreference(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // A preference that cannot be saved is not worth breaking the page over.
  }
}

/**
 * Put the theme on the document.
 *
 * `data-theme` is what the CSS selectors key off, and `color-scheme` follows
 * from it so native controls, scrollbars and form widgets match.
 */
export function applyTheme(theme: ThemeName): void {
  document.documentElement.setAttribute("data-theme", theme);
  // Mobile browsers paint their chrome with this; leaving it dark under a
  // light page is the one bit of theming a CSS variable cannot reach.
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "light" ? "#f7f8fb" : "#0a0a0f");
}

/** Put the language on the document, so `<html lang>` is honest. */
export function applyLanguage(language: Language): void {
  document.documentElement.setAttribute("lang", language);
}

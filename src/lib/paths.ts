/**
 * The address of a lab, always with its trailing slash.
 *
 * Every lab is served as a directory, `labs/<slug>/index.html`, so the
 * address without the slash makes the server answer with a redirect to the
 * one with it. That redirect used to come back as plain http, even when the
 * request was https: a browser that insists on secure connections then
 * stopped on a "this site doesn't support a secure connection" warning,
 * and a visitor who clicked through got a page without the secure context
 * the hashing lab needs. Linking to the directory itself asks for no
 * redirect at all, so every link, canonical address and sitemap entry is
 * built here.
 */
export const labPath = (slug: string): string => `/labs/${slug}/`;

/** The calculator page, served the same way as a lab: as a directory. */
export const CALCULATOR_PATH = "/calculator/";

/**
 * Where the Turkish pages live: the same addresses under `/tr/`.
 *
 * Each language has its own address so that a search engine can find the
 * Turkish pages and a shared Turkish link shows a Turkish card. The router
 * adds the prefix (`app/AddressRouter`), so links inside the app are written
 * without it, and `labPath` is the same in both languages.
 */
const TURKISH_ROOT = "/tr/";

/** Whether an address is one of the Turkish pages. */
export const isTurkishPath = (pathname: string): boolean =>
  pathname === "/tr" || pathname.startsWith(TURKISH_ROOT);

/** The part of every address a language adds: what the router calls its basename. */
export const languageRoot = (language: "en" | "tr"): string =>
  language === "tr" ? TURKISH_ROOT : "/";

/** The same page's address in `language`, whichever language's address it was given. */
export function localizedPath(pathname: string, language: "en" | "tr"): string {
  const page = isTurkishPath(pathname) ? pathname.slice("/tr".length) || "/" : pathname;
  return language === "tr" ? `/tr${page}` : page;
}

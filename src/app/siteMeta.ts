import { CALCULATOR_PATH, labPath, localizedPath } from "@/lib/paths";
import type { Language } from "./preferences";

/**
 * What every page of this site says about itself.
 *
 * ## Why one module
 *
 * Two things need these strings and they must not drift: the browser tab,
 * which React updates as the visitor navigates, and the static `<head>` that
 * `tools/prerender.mjs` writes into one HTML file per route at build time.
 * Only the second one is ever seen by a link preview — WhatsApp, Discord,
 * LinkedIn and Slack read the markup as served and never run the app — and
 * only the first one is ever seen after the first paint.
 *
 * ## Why every page has a language
 *
 * A crawler has to be given one language per address, so each page has two:
 * the plain one, described in English, and the one under `/tr/`, described in
 * Turkish. Each names the other (`alternates`), which is how a search engine
 * knows to show a Turkish reader the Turkish one.
 */

/**
 * Where this is served from, without a trailing slash.
 *
 * Absolute URLs are not a preference here: `og:image` and `canonical` are
 * specified as absolute, and a relative one is dropped by most scrapers.
 * Overridable so a staging host does not advertise the production domain.
 */
export const SITE_URL = (
  import.meta.env?.VITE_SITE_URL ?? "https://labs.hacettepeaiclub.com"
).replace(/\/+$/, "");

export const SITE_NAME = "AI Club Labs";

/** The card shown for the collection itself. */
export const DEFAULT_OG_IMAGE = "/og/home.jpg";

export interface PageMeta {
  /** The full `<title>`, already suffixed. */
  title: string;
  description: string;
  /** Absolute, for `og:image`. */
  image: string;
  /** Absolute, for `canonical` and `og:url`. */
  url: string;
  /** The language this address is in. */
  language: Language;
  /** The same page's address in each language, for `hreflang`. */
  alternates: Record<Language, string>;
  /** "website" for the collection, "article" for a lab. */
  type: "website" | "article";
}

const absolute = (path: string) => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;

/** Open Graph's name for each language. */
export const OG_LOCALE: Record<Language, string> = { en: "en_GB", tr: "tr_TR" };

/** Everything a page says about where it is, from its address without a language. */
function addresses(path: string, language: Language) {
  const alternates = {
    en: absolute(localizedPath(path, "en")),
    tr: absolute(localizedPath(path, "tr")),
  };
  return { url: alternates[language], language, alternates };
}

/** A page's full address in `language`, for a link that leaves the site. */
export const pageUrl = (path: string, language: Language): string => addresses(path, language).url;

/** The club's name, after the site's, in each language. */
const CLUB: Record<Language, string> = {
  en: "Hacettepe AI Club",
  tr: "Hacettepe Yapay Zekâ Topluluğu",
};

/**
 * The collection's own card.
 *
 * The title is the bare site name: a home page that calls itself
 * "AI Club Labs — AI Club Labs" reads as a template nobody filled in.
 */
export function homeMeta(lede: string, language: Language): PageMeta {
  return {
    title: `${SITE_NAME} — ${CLUB[language]}`,
    description: lede,
    image: absolute(DEFAULT_OG_IMAGE),
    ...addresses("/", language),
    type: "website",
  };
}

/**
 * A lab's name as a tab or a search result shows it: the title, then the
 * subject's technical name. "0.1 + 0.2" alone says nothing to a search
 * engine or to a row of browser tabs; "0.1 + 0.2 · Floating point" does.
 */
export const headTitle = (title: string, term?: string): string =>
  term ? `${title} · ${term}` : title;

/** One lab's card. `slug` decides the URL and the picture. */
export function labMeta(
  slug: string,
  title: string,
  description: string,
  language: Language,
): PageMeta {
  return {
    title: `${title} — ${SITE_NAME}`,
    description,
    image: absolute(`/og/${slug}.jpg`),
    ...addresses(labPath(slug), language),
    type: "article",
  };
}

/** The calculator page: a tool rather than a lab, with the calculator on its card. */
export function calculatorMeta(title: string, description: string, language: Language): PageMeta {
  return {
    title: `${title} — ${SITE_NAME}`,
    description,
    image: absolute("/og/calculator.jpg"),
    ...addresses(CALCULATOR_PATH, language),
    type: "article",
  };
}

/** The card for a URL that is not a lab. Never indexed; see `prerender`. */
export function notFoundMeta(title: string, description: string, language: Language): PageMeta {
  return {
    title: `${title} — ${SITE_NAME}`,
    description,
    image: absolute(DEFAULT_OG_IMAGE),
    ...addresses("/", language),
    type: "website",
  };
}

import { en } from "@/i18n/en";
import { tr } from "@/i18n/tr";
import { labs } from "@/labs/registry";
import { CALCULATOR_COPY } from "@/calculator/copy";
import { calculatorMeta, headTitle, homeMeta, labMeta, SITE_URL } from "./siteMeta";
import type { PageMeta } from "./siteMeta";
import type { Language } from "./preferences";
import { CALCULATOR_PATH, labPath, localizedPath } from "@/lib/paths";

/**
 * Every URL this site serves, with the head each one should be given.
 *
 * ## Who reads this
 *
 * `tools/prerender.mjs`, and nothing in the browser. It loads this module
 * through Vite's SSR pipeline after a build so the route list, the wording and
 * the URL shape all come from the same code the app uses, rather than from a
 * second list in a script that would quietly fall behind the registry.
 *
 * ## Why every page is here twice
 *
 * Once per language, each at its own address with a head in its own words:
 * a link scraper and a search engine read the page as served, so the Turkish
 * page has to be a file of its own. See the note in `siteMeta.ts`.
 *
 * ## Why drafts are here
 *
 * A draft lab is routable but kept off the grid, so it gets a page with a
 * proper title — and `indexed: false`, which keeps it out of the sitemap and
 * puts `noindex` in its head. It is reachable by anyone with the link and by
 * nobody else.
 */

export interface Route {
  /** URL path, with its leading and trailing slash. */
  path: string;
  /** The same page's path without a language, which is what names its code. */
  page: string;
  meta: PageMeta;
  /** Whether it belongs in the sitemap and may be indexed. */
  indexed: boolean;
  /** ISO date, for the sitemap's `lastmod`. Absent for the home page. */
  lastmod?: string;
}

const DICTIONARY = { en, tr };

function routesIn(language: Language): Route[] {
  const t = DICTIONARY[language];
  const at = (page: string) => ({ page, path: localizedPath(page, language) });
  return [
    {
      ...at("/"),
      meta: homeMeta(t.home.lede, language),
      indexed: true,
    },
    ...labs.map((lab): Route => {
      const copy = t.labMeta[lab.meta.slug as keyof typeof t.labMeta];
      return {
        ...at(labPath(lab.meta.slug)),
        meta: labMeta(
          lab.meta.slug,
          headTitle(copy?.title ?? lab.meta.title, copy?.term),
          copy?.description ?? lab.meta.description,
          language,
        ),
        indexed: !lab.meta.draft,
        lastmod: lab.meta.publishedAt,
      };
    }),
    {
      ...at(CALCULATOR_PATH),
      meta: calculatorMeta(
        CALCULATOR_COPY[language].title,
        CALCULATOR_COPY[language].description,
        language,
      ),
      indexed: true,
      lastmod: "2026-11-10",
    },
  ];
}

export const routes: Route[] = [...routesIn("en"), ...routesIn("tr")];

export const siteUrl = SITE_URL;

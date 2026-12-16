import { readFileSync } from "node:fs";
import { afterEach, describe, expect, it, vi } from "vitest";
import { LANGUAGE_KEY, readLanguage } from "./preferences";

/**
 * Which language a visitor is met in.
 *
 * Decided twice: by `readLanguage`, which the app renders with, and by the
 * script in `index.html` that runs before the app exists and starts the
 * Turkish download. If they disagreed, a page would declare one language and
 * show another, so every case here is put to both.
 */

const html = readFileSync("index.html", "utf8");
const script = /<script>\n([\s\S]*?)<\/script>/.exec(html)?.[1] ?? "";

interface Visitor {
  languages?: string[];
  language?: string;
  stored?: string | null;
  blocked?: boolean;
  /** The address opened; the home page unless said otherwise. */
  at?: string;
}

function meet({ languages, language = "", stored = null, blocked = false, at = "/" }: Visitor) {
  const navigator = { languages, language };
  const localStorage = {
    getItem: (key: string) => {
      if (blocked) throw new Error("storage is blocked");
      return key === LANGUAGE_KEY ? stored : null;
    },
  };

  vi.stubGlobal("navigator", navigator);
  vi.stubGlobal("window", { localStorage, location: { pathname: at } });
  const app = readLanguage();

  const attributes: Record<string, string> = {};
  const preloads: { href?: string }[] = [];
  const document = {
    documentElement: {
      setAttribute: (name: string, value: string) => void (attributes[name] = value),
    },
    querySelector: () => null,
    createElement: () => ({}),
    head: { appendChild: (link: { href?: string }) => preloads.push(link) },
  };
  const location = {
    protocol: "https:",
    hostname: "localhost",
    pathname: at,
    search: "?a=1",
    hash: "#b",
  };
  let address: string | null = null;
  const history = {
    state: null,
    replaceState: (_: unknown, __: string, to: string) => void (address = to),
  };
  const run = new Function("localStorage", "navigator", "document", "location", "history", script);
  run(localStorage, navigator, document, location, history);
  return { app, page: attributes.lang, preloads, address };
}

afterEach(() => vi.unstubAllGlobals());

describe("the language a visitor is met in", () => {
  const cases: [string, Visitor, "en" | "tr"][] = [
    ["a Turkish browser", { languages: ["tr-TR", "tr", "en-US", "en"] }, "tr"],
    ["a browser that says only tr", { languages: ["tr"] }, "tr"],
    ["an English browser", { languages: ["en-US", "en"] }, "en"],
    ["English listed before Turkish", { languages: ["en-GB", "tr"] }, "en"],
    ["a language the site lacks, then Turkish", { languages: ["de-DE", "tr"] }, "tr"],
    ["no language the site speaks", { languages: ["de-DE", "fr"] }, "en"],
    ["a code that only starts like Turkish", { languages: ["trv"] }, "en"],
    ["no languages at all", { languages: [] }, "en"],
    ["a browser with only navigator.language", { language: "TR-tr" }, "tr"],
    ["English chosen on a Turkish browser", { languages: ["tr-TR"], stored: "en" }, "en"],
    ["Turkish chosen on an English browser", { languages: ["en-US"], stored: "tr" }, "tr"],
    ["a stored value the site does not know", { languages: ["tr-TR"], stored: "de" }, "tr"],
    ["blocked storage on a Turkish browser", { languages: ["tr-TR"], blocked: true }, "tr"],
    ["a Turkish address on an English browser", { languages: ["en"], at: "/tr/labs/pca/" }, "tr"],
    ["a Turkish address after choosing English", { stored: "en", at: "/tr/" }, "tr"],
    ["the Turkish address without its slash", { languages: ["en"], at: "/tr" }, "tr"],
    ["an address that only starts like it", { languages: ["en"], at: "/trees/" }, "en"],
  ];

  it.each(cases)("%s", (_, visitor, expected) => {
    const { app, page } = meet(visitor);
    expect({ app, page }).toEqual({ app: expected, page: expected });
  });

  it("moves a Turkish visitor to the page's Turkish address, query and hash included", () => {
    expect(meet({ languages: ["tr-TR"], at: "/labs/pca/" }).address).toBe("/tr/labs/pca/?a=1#b");
    expect(meet({ stored: "tr" }).address).toBe("/tr/?a=1#b");
  });

  it("leaves every other address alone", () => {
    expect(meet({ languages: ["tr-TR"], at: "/tr/labs/pca/" }).address).toBeNull();
    expect(meet({ languages: ["en-US"], at: "/labs/pca/" }).address).toBeNull();
  });

  it("never starts the Turkish download on the dev server, where it has no address", () => {
    expect(meet({ languages: ["tr-TR"] }).preloads).toEqual([]);
  });
});

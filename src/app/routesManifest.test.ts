import { describe, expect, it } from "vitest";
import { tr } from "@/i18n/tr";
import { labs } from "@/labs/registry";
import { routes } from "./routesManifest";

describe("the pages the build writes", () => {
  it("has every page once in each language, at its own address", () => {
    expect(routes).toHaveLength((labs.length + 2) * 2);
    expect(new Set(routes.map((route) => route.path)).size).toBe(routes.length);
    for (const { path, page, meta } of routes) {
      expect(path).toBe(meta.language === "tr" ? `/tr${page}` : page);
      expect(meta.url.endsWith(path)).toBe(true);
    }
  });

  it("names each page's other language from both sides", () => {
    // A search engine ignores an alternate that does not point back.
    for (const { page, meta } of routes) {
      const twins = routes.filter((route) => route.page === page);
      expect(twins).toHaveLength(2);
      for (const twin of twins) {
        expect(meta.alternates[twin.meta.language]).toBe(twin.meta.url);
        expect(twin.indexed).toBe(twins[0]!.indexed);
      }
    }
  });

  it("describes the Turkish pages in Turkish", () => {
    const home = routes.find((route) => route.path === "/tr/")!;
    expect(home.meta.description).toBe(tr.home.lede);
    const lab = routes.find((route) => route.path === "/tr/labs/convolution/")!;
    expect(lab.meta.title).toContain(tr.labMeta.convolution.term);
    expect(lab.meta.description).toBe(tr.labMeta.convolution.description);
  });
});

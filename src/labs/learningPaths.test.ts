import { describe, expect, it } from "vitest";
import { en } from "@/i18n/en";
import { tr } from "@/i18n/tr";
import { labSource } from "@/app/analytics";
import { publishedLabs } from "./registry";
import {
  LEARNING_PATHS,
  pathEntry,
  pathLabs,
  pathMinutes,
  pathState,
  pathStep,
} from "./learningPaths";

const [ai] = LEARNING_PATHS;

describe("the learning paths", () => {
  it("are made of published labs, and no lab is in two of them", () => {
    const published = new Set(publishedLabs().map((lab) => lab.meta.slug));
    const slugs = LEARNING_PATHS.flatMap((path) => [...path.labs]);
    expect(slugs.filter((slug) => !published.has(slug))).toEqual([]);
    expect(new Set(slugs).size).toBe(slugs.length);
  });

  it("have a name and a description in both languages", () => {
    const ids = LEARNING_PATHS.map((path) => path.id).sort();
    for (const copy of [en, tr]) expect(Object.keys(copy.home.paths.items).sort()).toEqual(ids);
  });

  it("add up their labs' minutes", () => {
    for (const path of LEARNING_PATHS) {
      expect(pathLabs(path)).toHaveLength(path.labs.length);
      expect(pathMinutes(path)).toBe(
        pathLabs(path).reduce((sum, lab) => sum + lab.meta.minutes, 0),
      );
    }
  });
});

describe("where a path is entered", () => {
  it("is the first lab not opened yet, even when a later one was", () => {
    expect(pathEntry(ai, new Set())).toBe("generalization");
    expect(pathEntry(ai, new Set(["generalization", "convolution"]))).toBe(
      "multilayer-perceptrons",
    );
  });

  it("is the beginning again once every lab has been opened", () => {
    expect(pathEntry(ai, new Set(ai.labs))).toBe("generalization");
  });
});

describe("the path a lab was opened from", () => {
  it("is read from the link, with the lab's place and the one after it", () => {
    const step = pathStep(pathState("ai"), "gradient-descent");
    expect(step?.index).toBe(2);
    expect(step?.next?.meta.slug).toBe("backpropagation");
  });

  it("has no next lab at its end", () => {
    const step = pathStep(pathState("ai"), "convolution");
    expect(step).not.toBeNull();
    expect(step?.next).toBeUndefined();
  });

  it("is none for any other link, an unknown path, or a lab outside it", () => {
    expect(pathStep(null, "gradient-descent")).toBeNull();
    expect(pathStep({ from: "grid" }, "gradient-descent")).toBeNull();
    expect(pathStep({ from: "path", path: "gone" }, "gradient-descent")).toBeNull();
    expect(pathStep(pathState("ai"), "sorting")).toBeNull();
  });

  it("is counted as a source of its own", () => {
    expect(labSource(pathState("ai"), "x7k2")).toBe("path");
  });
});

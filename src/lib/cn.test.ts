import { describe, expect, it } from "vitest";
import tailwindConfig from "../../tailwind.config";
import { FONT_SIZES, cn, overridden } from "./cn";

describe("cn", () => {
  it("joins conditional class names as written", () => {
    const off: boolean = false;
    expect(cn("mt-1 font-mono", off && "hidden", "text-title", undefined, "text-fg")).toBe(
      "mt-1 font-mono text-title text-fg",
    );
    expect(cn(["p-4", { "bg-accent": true, "bg-data": false }])).toBe("p-4 bg-accent");
  });

  it("keeps a type-scale size beside a text colour", () => {
    // <Figure> composes its size and its tone separately. An earlier version
    // of the merge filed the scale's names as colours and dropped the size.
    for (const size of FONT_SIZES) {
      for (const colour of [
        "text-fg",
        "text-fg-muted",
        "text-fg-faint",
        "text-accent",
        "text-data",
      ]) {
        expect(cn(`text-${size}`, colour), `${size} + ${colour}`).toBe(`text-${size} ${colour}`);
      }
    }
  });

  it("refuses, in tests, two classes where one would override the other", () => {
    // In production both would reach the element and the stylesheet's order
    // would decide, which is not the order they were written in.
    expect(() => cn("p-4", "p-6")).toThrow(/"p-4" is overridden/);
    expect(() => cn("text-body", "text-caption")).toThrow(/"text-body"/);
    expect(() => cn("text-fg", "text-accent")).toThrow(/"text-fg"/);
    expect(() => cn("ring-1 ring-line/20", "ring-2 ring-accent")).toThrow(/ring-1 ring-line\/20/);
  });

  it("names what would be overridden, and nothing that would not", () => {
    expect(overridden("px-4 text-body-sm px-2")).toEqual(["px-4"]);
    expect(overridden("text-title text-fg lg:text-body")).toEqual([]);
    expect(overridden("space-y-4 lg:space-y-0")).toEqual([]);
  });

  it("names exactly the scale the Tailwind config declares", () => {
    // The two lists are maintained by hand in two files; this is what stops
    // them drifting apart the next time the scale grows a step.
    const declared = Object.keys(tailwindConfig.theme.extend.fontSize);
    expect(declared.length).toBeGreaterThan(5);
    expect([...FONT_SIZES].sort()).toEqual(declared.sort());
  });
});

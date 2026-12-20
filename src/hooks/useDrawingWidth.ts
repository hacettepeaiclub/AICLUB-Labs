import { useCallback, useRef, useState } from "react";

/**
 * How many units wide to draw an SVG, so that its text stays readable.
 *
 * A drawing with a fixed viewBox shrinks with its container and takes its
 * labels with it: 11-unit type in a 640-unit chart is 5px on a phone. Drawn
 * `width` units wide instead, one unit is one pixel and the type keeps its
 * size; only the space between the marks gives way. Where there is room the
 * drawing keeps its `natural` width and scales as before.
 *
 * Put the ref on the element around the SVG and use the number as the
 * viewBox's width.
 */
export function useDrawingWidth<T extends HTMLElement>(
  natural: number,
): [(node: T | null) => void, number] {
  const [width, setWidth] = useState(0);
  const stop = useRef<(() => void) | null>(null);

  const ref = useCallback((node: T | null) => {
    stop.current?.();
    stop.current = null;
    if (!node || typeof ResizeObserver === "undefined") return;
    const measure = () => {
      const style = getComputedStyle(node);
      const inner =
        node.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      // A closed section lays nothing out: keep the last width rather than 0.
      if (inner > 0) setWidth(Math.round(inner));
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    // A drawing in a closed "go deeper" section is measured at nothing, and
    // the browser does not always say so again when the section opens.
    const section = node.closest("details");
    section?.addEventListener("toggle", measure);
    measure();
    stop.current = () => {
      observer.disconnect();
      section?.removeEventListener("toggle", measure);
    };
  }, []);

  return [ref, width > 0 ? Math.min(natural, Math.max(160, width)) : natural];
}

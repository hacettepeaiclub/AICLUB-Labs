import { useMemo, type ReactNode } from "react";
import type { Point } from "../engine";

/** The map's own units: the square from −1 to 1 is drawn 320 wide. */
const SIZE = 320;
const at = (p: { x: number; y: number }) => ({
  x: ((p.x + 1) * SIZE) / 2,
  y: ((1 - p.y) * SIZE) / 2,
});

/** The square, coloured by the class the model predicts at every place. */
export function RegionMap({
  cells,
  label,
  children,
}: {
  /** From `regions`: one prediction per cell, row by row from the top. */
  cells: Uint8Array;
  label: string;
  children?: ReactNode;
}) {
  const paths = useMemo(() => {
    const size = Math.sqrt(cells.length);
    const step = SIZE / size;
    const out = ["", ""];
    cells.forEach((value, i) => {
      out[value] +=
        `M${(i % size) * step} ${Math.floor(i / size) * step}h${step}v${step}h-${step}z`;
    });
    return out;
  }, [cells]);
  return (
    <svg
      viewBox={`0 0 ${SIZE} ${SIZE}`}
      role="img"
      aria-label={label}
      className="mx-auto max-h-[28rem] w-full"
    >
      <path d={paths[0]} className="fill-signal-rose/15" />
      <path d={paths[1]} className="fill-accent/20" />
      {children}
    </svg>
  );
}

/** One example: a circle or a triangle, ringed where the model gets it wrong. */
export function Example({
  point,
  wrong = false,
  faint = false,
}: {
  point: Point;
  wrong?: boolean;
  faint?: boolean;
}) {
  const { x, y } = at(point);
  return (
    <g opacity={faint ? 0.35 : undefined}>
      {wrong && (
        <circle cx={x} cy={y} r="6" fill="none" className="stroke-signal-amber" strokeWidth="1.5" />
      )}
      {point.label === 1 ? (
        <circle cx={x} cy={y} r="2.8" className="fill-accent stroke-ink-950" />
      ) : (
        <path d={`M${x} ${y - 3.5}l3.5 7h-7z`} className="fill-signal-rose stroke-ink-950" />
      )}
    </g>
  );
}

/** The circle the labels come from. */
export const TrueCircle = () => (
  <circle
    cx={SIZE / 2}
    cy={SIZE / 2}
    r={(Math.sqrt(0.48) * SIZE) / 2}
    fill="none"
    className="stroke-fg"
    strokeWidth="1.5"
    strokeDasharray="5 4"
  />
);

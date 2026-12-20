import { useId, useRef, type ReactNode } from "react";
import { labColor } from "@/design/tokens";
import { useDrag, useElementSize, usePaletteVersion } from "@/hooks";
import { residual, type Line, type Point } from "../engine";

/** The lab's colours: data in light blue, the line in the accent, what it misses in amber. */
export const INK = {
  point: () => labColor("data"),
  line: () => labColor("accent"),
  miss: (alpha = 1) => labColor("signalAmber", alpha),
  before: () => labColor("fgMuted", 0.8),
  faint: (alpha = 0.3) => labColor("fgFaint", alpha),
  text: () => labColor("fgMuted"),
};

export interface Scale {
  readonly x: (value: number) => number;
  readonly y: (value: number) => number;
  /** The plot's left, right, top and bottom edges, in pixels. */
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

export interface PlotProps {
  /** What the picture shows, for someone who cannot see it. */
  label: string;
  xDomain: readonly [number, number];
  yDomain: readonly [number, number];
  xTicks: readonly number[];
  yTicks: readonly number[];
  xLabel: string;
  yLabel: string;
  formatTick: (value: number) => string;
  /** Height as a share of the width, between 220 and 400 pixels. */
  ratio?: number;
  minHeight?: number;
  /** Makes the plot a surface: pressing or dragging gives the place, in data units. */
  onPick?: (x: number, y: number) => void;
  children: (scale: Scale) => ReactNode;
}

const PAD = { left: 34, right: 10, top: 26, bottom: 40 };

/**
 * Axes, ticks and labels; what is inside is the stage's own business.
 *
 * It is drawn at the width it is shown at, not scaled into a viewBox. A scaled
 * plot's 12-pixel labels are 7 pixels on a phone, and section 1 draws squares
 * whose side is a vertical distance: one pixel has to be one pixel both ways.
 */
export function Plot({
  label,
  xDomain,
  yDomain,
  xTicks,
  yTicks,
  xLabel,
  yLabel,
  formatTick,
  ratio = 0.72,
  minHeight = 220,
  onPick,
  children,
}: PlotProps) {
  usePaletteVersion();
  const clip = useId();
  const [box, size] = useElementSize<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const width = size.width || 480;
  const height = Math.round(Math.min(400, Math.max(minHeight, width * ratio)));
  const left = PAD.left;
  const right = width - PAD.right;
  const top = PAD.top;
  const bottom = height - PAD.bottom;
  const x = (v: number) => left + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * (right - left);
  const y = (v: number) => bottom - ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * (bottom - top);

  const pick = (px: number, py: number) =>
    onPick?.(
      xDomain[0] + ((px - left) / (right - left)) * (xDomain[1] - xDomain[0]),
      yDomain[0] + ((bottom - py) / (bottom - top)) * (yDomain[1] - yDomain[0]),
    );
  const drag = useDrag({
    onStart: (p) => pick(p.x, p.y),
    onMove: (p) => pick(p.x, p.y),
    relativeTo: svg,
  });

  return (
    <div ref={box} className="min-w-0">
      <svg
        ref={svg}
        role="img"
        aria-label={label}
        width={width}
        height={height}
        className="block max-w-full"
        style={onPick && { touchAction: "none", cursor: "crosshair" }}
        {...(onPick && drag)}
      >
        <defs>
          <clipPath id={clip}>
            <rect x={left} y={top} width={right - left} height={bottom - top} />
          </clipPath>
        </defs>
        {yTicks.map((v) => (
          <g key={v}>
            <line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke={INK.faint(0.2)} />
            <text x={left - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill={INK.text()}>
              {formatTick(v)}
            </text>
          </g>
        ))}
        {xTicks.map((v) => (
          <text
            key={v}
            x={x(v)}
            y={bottom + 17}
            textAnchor="middle"
            fontSize="12"
            fill={INK.text()}
          >
            {formatTick(v)}
          </text>
        ))}
        <path
          d={`M${left} ${top}V${bottom}H${right}`}
          fill="none"
          stroke={INK.faint(0.7)}
          strokeWidth="1"
        />
        <text x={2} y={13} fontSize="12" fill={INK.text()}>
          {yLabel}
        </text>
        <text x={right} y={height - 5} textAnchor="end" fontSize="12" fill={INK.text()}>
          {xLabel}
        </text>
        <g clipPath={`url(#${clip})`}>{children({ x, y, left, right, top, bottom })}</g>
      </svg>
    </div>
  );
}

/** The whole line, edge to edge. */
export function DrawnLine({
  line,
  scale,
  domain,
  stroke = INK.line(),
  strokeWidth = 2.5,
  dashed = false,
}: {
  line: Line;
  scale: Scale;
  domain: readonly [number, number];
  stroke?: string;
  strokeWidth?: number;
  dashed?: boolean;
}) {
  return (
    <line
      x1={scale.x(domain[0])}
      y1={scale.y(line.a + line.b * domain[0])}
      x2={scale.x(domain[1])}
      y2={scale.y(line.a + line.b * domain[1])}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeDasharray={dashed ? "6 5" : undefined}
    />
  );
}

/** Each residual: the upright from the point to the line and, if asked, its square. */
export function Misses({
  points,
  line,
  scale,
  squares = false,
}: {
  points: readonly Point[];
  line: Line;
  scale: Scale;
  squares?: boolean;
}) {
  return (
    <g>
      {points.map((p, i) => {
        const px = scale.x(p.x);
        const py = scale.y(p.y);
        const foot = scale.y(p.y - residual(line, p));
        const side = Math.abs(foot - py);
        return (
          <g key={i}>
            {squares && (
              <rect
                // To the right of its point, unless that runs out of the plot.
                x={px + side > scale.right ? px - side : px}
                y={Math.min(py, foot)}
                width={side}
                height={side}
                fill={INK.miss(0.14)}
                stroke={INK.miss(0.55)}
              />
            )}
            <line x1={px} x2={px} y1={py} y2={foot} stroke={INK.miss()} strokeWidth="1.5" />
          </g>
        );
      })}
    </g>
  );
}

export function Dots({
  points,
  scale,
  r = 5,
}: {
  points: readonly Point[];
  scale: Scale;
  r?: number;
}) {
  return (
    <g fill={INK.point()}>
      {points.map((p, i) => (
        <circle key={i} cx={scale.x(p.x)} cy={scale.y(p.y)} r={r} />
      ))}
    </g>
  );
}

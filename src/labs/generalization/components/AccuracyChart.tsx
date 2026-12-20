import { useId } from "react";
import { labColor } from "@/design/tokens";
import { useElementSize, usePaletteVersion } from "@/hooks";
import { useLabCopy } from "@/i18n/labs";

type Tone = "accent" | "signalRose" | "signalAmber" | "fgMuted";

export interface Series {
  id: string;
  label: string;
  tone: Tone;
  dash?: string;
  /** Horizontal position from 0 to 1, and an accuracy from 0 to 1. */
  points: readonly (readonly [number, number])[];
}

const PAD = { left: 40, right: 10, top: 24, bottom: 40 };
/** Below this, a model of these labels is worse than any the lab can make. */
const FLOOR = 0.4;
const TICKS = [0.4, 0.6, 0.8, 1];

/** Accuracy against one thing that was varied, with a line at the chosen value. */
export function AccuracyChart({
  label,
  xLabel,
  xTicks,
  series,
  at,
  dots,
}: {
  label: string;
  xLabel: string;
  xTicks: readonly (readonly [number, string])[];
  series: readonly Series[];
  at: number;
  /** Accuracies marked on the line at `at`. */
  dots: readonly { tone: Tone; value: number }[];
}) {
  const t = useLabCopy("generalization");
  usePaletteVersion();
  const clip = useId();
  const [box, size] = useElementSize<HTMLDivElement>();
  const width = size.width || 400;
  const height = Math.round(Math.min(340, Math.max(230, width * 0.8)));
  const right = width - PAD.right;
  const bottom = height - PAD.bottom;
  const x = (v: number) => PAD.left + v * (right - PAD.left);
  const y = (v: number) => bottom - ((v - FLOOR) / (1 - FLOOR)) * (bottom - PAD.top);
  const text = labColor("fgMuted");

  return (
    <div>
      <div ref={box} className="min-w-0">
        <svg
          role="img"
          aria-label={label}
          width={width}
          height={height}
          className="block max-w-full"
        >
          <clipPath id={clip}>
            <rect
              x={PAD.left}
              y={PAD.top - 2}
              width={right - PAD.left}
              height={bottom - PAD.top + 4}
            />
          </clipPath>
          <text x={2} y={12} fontSize="12" fill={text}>
            {t.accuracy}
          </text>
          {TICKS.map((v) => (
            <g key={v}>
              <line
                x1={PAD.left}
                x2={right}
                y1={y(v)}
                y2={y(v)}
                stroke={labColor("fgFaint", 0.25)}
              />
              <text x={PAD.left - 6} y={y(v) + 4} textAnchor="end" fontSize="12" fill={text}>
                {t.percent(v * 100)}
              </text>
            </g>
          ))}
          {xTicks.map(([v, name], i) => (
            <text
              key={name}
              x={x(v)}
              y={bottom + 17}
              textAnchor={i === 0 ? "start" : i === xTicks.length - 1 ? "end" : "middle"}
              fontSize="12"
              fill={text}
            >
              {name}
            </text>
          ))}
          <text x={right} y={height - 5} textAnchor="end" fontSize="12" fill={text}>
            {xLabel}
          </text>
          <line x1={x(at)} x2={x(at)} y1={PAD.top} y2={bottom} stroke={labColor("data")} />
          <g clipPath={`url(#${clip})`}>
            {series.map((s) => (
              <path
                key={s.id}
                d={s.points
                  .map(([px, v], i) => `${i ? "L" : "M"}${x(px).toFixed(1)} ${y(v).toFixed(1)}`)
                  .join("")}
                fill="none"
                stroke={labColor(s.tone)}
                strokeDasharray={s.dash}
                strokeWidth="2.5"
              />
            ))}
          </g>
          {dots.map((d, i) => (
            <circle
              key={i}
              cx={x(at)}
              cy={y(Math.max(FLOOR, d.value))}
              r="5"
              fill={labColor(d.tone)}
              stroke={labColor("ink950")}
              strokeWidth="1.5"
            />
          ))}
        </svg>
      </div>
      <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-caption text-fg-muted">
        {series.map((s) => (
          <li key={s.id} className="flex items-center gap-2">
            <svg aria-hidden width="24" height="6">
              <line
                x2="24"
                y1="3"
                y2="3"
                stroke={labColor(s.tone)}
                strokeDasharray={s.dash}
                strokeWidth="2.5"
              />
            </svg>
            {s.label}
          </li>
        ))}
      </ul>
    </div>
  );
}

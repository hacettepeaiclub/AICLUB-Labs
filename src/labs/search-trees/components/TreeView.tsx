import { useEffect, useRef, useState } from "react";
import { labColor } from "@/design/tokens";
import { duration } from "@/design/motion";
import { useDrag, useElementSize, usePaletteVersion, useReducedMotion } from "@/hooks";
import { places, type Tree } from "../engine";

/** What a node is doing: on the search's path, the one it ended on, or neither. */
export type Mark = "path" | "end";

export interface TreeViewProps {
  tree: Tree;
  /** What the picture shows, for someone who cannot see it. */
  label: string;
  /**
   * The keys that own the columns, left to right. A key keeps its column
   * whatever the tree does, which is the order a search tree never breaks.
   */
  columns: readonly number[];
  /** Levels to leave room for, so the picture does not change size as it grows. */
  rows: number;
  rowHeight?: number;
  marks?: ReadonlyMap<number, Mark>;
  /** An empty place under `parent`, halfway between two columns. */
  gap?: { key: number; parent: number } | null;
  /** Pressing anywhere picks the nearest node: a mouse's shortcut for a labelled control. */
  onPick?: (key: number) => void;
  /** Makes every node a button of its own. The root, with no `pressLabel`, is off. */
  onPress?: (key: number) => void;
  pressLabel?: (key: number, parent: number | null) => string;
}

interface Place {
  readonly x: number;
  readonly y: number;
}

const GUTTER = 24;
/** Room for the half of an edge node that is wider than its column. */
const EDGE = 5;
const TOP = 6;

/**
 * A search tree: a column for every key, a row for every comparison.
 *
 * The two axes carry the lesson. A column is a key's rank, so reading the
 * columns gives the sorted order in every picture on the page. A row is how
 * many comparisons it takes to get there, so a tall tree is a slow one and
 * looks it.
 */
export function TreeView({
  tree,
  label,
  columns,
  rows,
  rowHeight = 26,
  marks,
  gap,
  onPick,
  onPress,
  pressLabel,
}: TreeViewProps) {
  usePaletteVersion();
  const [box, { width }] = useElementSize<HTMLDivElement>();
  const svg = useRef<SVGSVGElement>(null);
  const nodes = places(tree);

  const step = Math.max(0, width - GUTTER - EDGE) / columns.length;
  const radius = Math.max(6, Math.min(rowHeight / 2 - 2, step * 0.75, 17));
  const column = new Map(columns.map((key, i) => [key, i]));
  const at = (col: number, depth: number): Place => ({
    x: GUTTER + (col + 0.5) * step,
    y: TOP + (depth + 0.5) * rowHeight,
  });
  const target = new Map(nodes.map((n) => [n.key, at(column.get(n.key) ?? 0, n.depth)]));
  const shown = useGlide(target, width > 0);
  const place = (key: number): Place => shown.get(key) ?? target.get(key) ?? { x: 0, y: 0 };

  const hole = gap && {
    from: place(gap.parent),
    to: at(
      columns.filter((key) => key < gap.key).length - 0.5,
      (nodes.find((n) => n.key === gap.parent)?.depth ?? -1) + 1,
    ),
  };

  const drag = useDrag({
    onEnd: ({ x, y }, tap) => {
      if (!tap || !nodes.length) return;
      const far = (key: number) => Math.hypot(place(key).x - x, place(key).y - y);
      onPick?.(nodes.reduce((best, n) => (far(n.key) < far(best.key) ? n : best)).key);
    },
    relativeTo: svg,
  });

  const height = TOP * 2 + rows * rowHeight;
  const fontSize = Math.min(13, radius * 1.05);

  return (
    <div ref={box} className="relative min-w-0" style={{ height }}>
      {width > 0 && (
        <svg
          ref={svg}
          role="img"
          aria-label={label}
          width={width}
          height={height}
          className="block"
          style={onPick && { cursor: "pointer" }}
          {...(onPick && drag)}
        >
          {Array.from({ length: rows }, (_, row) => (
            <g key={row}>
              <line
                x1={GUTTER}
                x2={width}
                y1={at(0, row).y}
                y2={at(0, row).y}
                stroke={labColor("fgFaint", 0.18)}
              />
              <text
                x={GUTTER - 8}
                y={at(0, row).y + 4}
                textAnchor="end"
                fontSize="11"
                fill={labColor("fgMuted")}
              >
                {row + 1}
              </text>
            </g>
          ))}
          {nodes.map(({ key, parent }) => {
            if (parent === null) return null;
            const from = place(parent);
            const to = place(key);
            const on = marks?.has(key);
            return (
              <line
                key={key}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={on ? labColor("accent") : labColor("fgFaint", 0.7)}
                strokeWidth={on ? 3 : 1.25}
              />
            );
          })}
          {hole && (
            <g stroke={labColor("signalAmber")} strokeWidth="2" strokeDasharray="4 3" fill="none">
              <line x1={hole.from.x} y1={hole.from.y} x2={hole.to.x} y2={hole.to.y} />
              <circle cx={hole.to.x} cy={hole.to.y} r={radius} fill={labColor("ink950")} />
            </g>
          )}
          {nodes.map(({ key }) => {
            const { x, y } = place(key);
            const mark = marks?.get(key);
            return (
              <g key={key}>
                <circle
                  cx={x}
                  cy={y}
                  r={radius}
                  fill={mark === "end" ? labColor("data") : labColor("ink800")}
                  stroke={
                    mark === "end"
                      ? labColor("data")
                      : mark === "path"
                        ? labColor("accent")
                        : labColor("fgFaint")
                  }
                  strokeWidth={mark ? 2.5 : 1.25}
                />
                <text
                  x={x}
                  y={y + fontSize * 0.36}
                  textAnchor="middle"
                  fontSize={fontSize}
                  fontWeight={mark ? 700 : 500}
                  fill={mark === "end" ? labColor("ink950") : labColor("fg")}
                >
                  {key}
                </text>
              </g>
            );
          })}
        </svg>
      )}
      {width > 0 &&
        onPress &&
        nodes.map(({ key, parent }) => {
          const { x, y } = place(key);
          const size = Math.max(44, radius * 2);
          return (
            <button
              key={key}
              type="button"
              aria-label={pressLabel?.(key, parent)}
              aria-disabled={parent === null || undefined}
              onClick={() => parent !== null && onPress(key)}
              className="absolute rounded-pill"
              style={{
                left: x - size / 2,
                top: y - size / 2,
                width: size,
                height: size,
                cursor: parent === null ? "default" : "pointer",
              }}
            />
          );
        })}
    </div>
  );
}

/**
 * Nodes slide to where the tree now has them instead of jumping there.
 *
 * Between two arrival orders, or across a rotation, the keys are the same and
 * only their places differ; following one with the eye is how that is seen. A
 * key that was not there before appears in place. Under reduced motion
 * everything is simply where it belongs.
 */
function useGlide(target: ReadonlyMap<number, Place>, ready: boolean): ReadonlyMap<number, Place> {
  const reduced = useReducedMotion();
  const [shown, setShown] = useState(target);
  const latest = useRef(target);
  const goal = useRef(target);
  goal.current = target;
  const signature = ready ? [...target].map(([k, p]) => `${k}:${p.x},${p.y}`).join(" ") : "";

  useEffect(() => {
    const show = (next: ReadonlyMap<number, Place>) => {
      latest.current = next;
      setShown(next);
    };
    const from = latest.current;
    const to = goal.current;
    if (reduced || !signature || !from.size) {
      show(to);
      return;
    }
    let frame = 0;
    let start = 0;
    const tick = (now: number) => {
      start ||= now;
      const t = Math.min(1, (now - start) / (duration.slow * 1000));
      const eased = 1 - (1 - t) ** 3;
      show(
        new Map(
          [...to].map(([key, end]) => {
            const begin = from.get(key) ?? end;
            return [
              key,
              {
                x: begin.x + (end.x - begin.x) * eased,
                y: begin.y + (end.y - begin.y) * eased,
              },
            ];
          }),
        ),
      );
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [signature, reduced]);

  return ready && shown.size ? shown : target;
}

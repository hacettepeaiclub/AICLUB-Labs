import { useEffect, useRef } from "react";
import { labColor } from "@/design/tokens";
import { usePaletteVersion } from "@/hooks";
import { SIZE } from "../engine";

type Tone = "accent" | "fgMuted";

export interface Tile {
  values: ArrayLike<number>;
  tone?: Tone;
}

/**
 * Images of 16 × 16 pixels on one canvas, side by side in rows.
 *
 * A pixel of −1 is the ground and +1 the full colour. Noise reaches beyond
 * both; it is clipped here and nowhere in the calculation. The canvas is
 * drawn at one dot per pixel and enlarged without smoothing.
 */
export function Pixels({
  tiles,
  columns = 1,
  label,
}: {
  tiles: readonly Tile[];
  columns?: number;
  label: string;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const palette = usePaletteVersion();
  const gap = tiles.length > 1 ? 2 : 0;
  const rows = Math.ceil(tiles.length / columns);
  const width = columns * (SIZE + gap) - gap;
  const height = rows * (SIZE + gap) - gap;

  useEffect(() => {
    const context = canvas.current?.getContext("2d");
    if (!context) return;
    context.clearRect(0, 0, width, height);
    tiles.forEach(({ values, tone = "accent" }, n) => {
      const left = (n % columns) * (SIZE + gap);
      const top = Math.floor(n / columns) * (SIZE + gap);
      context.fillStyle = labColor(tone);
      for (let i = 0; i < values.length; i++) {
        context.globalAlpha = Math.max(0, Math.min(1, (values[i]! + 1) / 2));
        context.fillRect(left + (i % SIZE), top + Math.floor(i / SIZE), 1, 1);
      }
    });
    context.globalAlpha = 1;
  }, [tiles, columns, gap, width, height, palette]);

  return (
    <canvas
      ref={canvas}
      role="img"
      aria-label={label}
      width={width}
      height={height}
      className="block w-full"
      style={{ imageRendering: "pixelated" }}
    />
  );
}

/** One image with its name above it. */
export function Panel({
  title,
  label,
  values,
  tone,
}: {
  title: string;
  label: string;
  values: ArrayLike<number>;
  tone?: Tone;
}) {
  return (
    <figure className="min-w-0 rounded border border-line/10 bg-ink-950 p-3">
      <figcaption className="mb-2 text-caption text-fg-muted">{title}</figcaption>
      <Pixels tiles={[{ values, tone }]} label={label} />
    </figure>
  );
}

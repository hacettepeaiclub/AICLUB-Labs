import { useState } from "react";
import { Figure, Stage } from "@/components/lab";
import { Segmented } from "@/components/ui";
import { useLabCopy } from "@/i18n/labs";
import { QUARTET, QUARTET_IDS, type QuartetId } from "../data";
import { fit, rSquared, residual } from "../engine";
import { Dots, DrawnLine, INK, Misses, Plot } from "./Plot";
import { useFixed } from "./shared";

const VIEWS = ["data", "residuals"] as const;
type View = (typeof VIEWS)[number];

const X_DOMAIN = [2, 20] as const;
const X_TICKS = [4, 8, 12, 16, 20];
const Y = {
  data: { domain: [2, 14], ticks: [2, 5, 8, 11, 14] },
  residuals: { domain: [-4, 4], ticks: [-4, -2, 0, 2, 4] },
} as const;
const FLAT = { a: 0, b: 0 };

/**
 * Section 3 — Anscombe's four sets: the figures never change, the picture does.
 *
 * The second view is the one a statistics course teaches next: draw what the
 * line leaves over. A line that fits leaves no pattern behind.
 */
export function QuartetStage() {
  const lab = useLabCopy("linear-regression");
  const c = lab.quartet;
  const { fixed } = useFixed();
  const [id, setId] = useState<QuartetId>("I");
  const [view, setView] = useState<View>("data");

  const points = QUARTET[id];
  const line = fit(points);
  const drawn = view === "data" ? points : points.map((p) => ({ x: p.x, y: residual(line, p) }));
  const shownLine = view === "data" ? line : FLAT;

  return (
    <Stage
      caption={c.caption}
      announcement={c.announce(id, c.notes[id])}
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <Plot
            label={c.plotLabel(id, c.views[view], c.notes[id])}
            xDomain={X_DOMAIN}
            yDomain={Y[view].domain}
            xTicks={X_TICKS}
            yTicks={Y[view].ticks}
            xLabel="x"
            yLabel={view === "data" ? "y" : c.residualAxis}
            formatTick={(v) => fixed(v, 0)}
          >
            {(scale) => (
              <>
                <Misses points={drawn} line={shownLine} scale={scale} />
                <DrawnLine line={shownLine} scale={scale} domain={X_DOMAIN} stroke={INK.line()} />
                <Dots points={drawn} scale={scale} />
              </>
            )}
          </Plot>
        </div>
      }
      readout={
        <p className="min-h-14 rounded border border-line/10 bg-ink-950 p-4 text-body-sm text-fg">
          {c.notes[id]}
        </p>
      }
      primary={
        <div className="space-y-4">
          <Segmented
            label={c.set}
            value={id}
            options={QUARTET_IDS.map((value) => ({ value, label: value }))}
            onChange={setId}
          />
          <Segmented
            label={c.view}
            value={view}
            options={VIEWS.map((value) => ({ value, label: c.views[value] }))}
            onChange={setView}
          />
        </div>
      }
      figures={
        <>
          <Figure label={c.slope} value={fixed(line.b, 2)} />
          <Figure label={c.intercept} value={fixed(line.a, 2)} />
          <Figure label="R²" value={fixed(rSquared(points), 2)} tone="accent" hint={c.r2Hint} />
        </>
      }
    />
  );
}

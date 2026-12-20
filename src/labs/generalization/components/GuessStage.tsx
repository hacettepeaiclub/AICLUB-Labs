import { useMemo, useState } from "react";
import { Figure, LabSlider, Stage } from "@/components/lab";
import { Button } from "@/components/ui";
import { labColor } from "@/design/tokens";
import { useElementSize, usePaletteVersion } from "@/hooks";
import { useLabCopy } from "@/i18n/labs";
import { GUESS_SEED, GUESSERS, QUESTIONS, TEST_QUESTIONS } from "../data";
import { expectedBest, guessAgain, guessers } from "../engine";

const PAD = { x: 6, top: 40, bottom: 38 };

/**
 * Section 5: why the test is used once.
 *
 * None of these models knows anything, so whatever the best of them scores
 * above a half was put there by choosing it. New points take it away again.
 */
export function GuessStage() {
  const t = useLabCopy("generalization");
  const c = t.guess;
  usePaletteVersion();
  const [box, size] = useElementSize<HTMLDivElement>();
  const [step, setStep] = useState(3);
  const [seed, setSeed] = useState(GUESS_SEED);
  const [tested, setTested] = useState(false);
  const count = GUESSERS[step]!;
  // Made once for the largest crowd: a smaller one is its beginning.
  const all = useMemo(() => guessers(seed, GUESSERS.at(-1)!, QUESTIONS), [seed]);
  const { bins, best, winner } = useMemo(() => {
    const scores = all.slice(0, count);
    const bins = Array.from({ length: QUESTIONS + 1 }, () => 0);
    for (const s of scores) bins[s]!++;
    const best = Math.max(...scores);
    return { bins, best, winner: scores.indexOf(best) };
  }, [all, count]);
  const again = guessAgain(seed * 10_000 + winner, TEST_QUESTIONS);
  const percent = (v: number) => t.percent(Math.round(v * 100));

  const width = size.width || 480;
  const height = 260;
  const bottom = height - PAD.bottom;
  const slot = (width - 2 * PAD.x) / (QUESTIONS + 1);
  const x = (s: number) => PAD.x + (s + 0.5) * slot;
  const most = Math.max(...bins);
  const tallest = bins.indexOf(most);
  const tall = (n: number) => (n ? Math.max(3, (n / most) * (bottom - PAD.top)) : 0);
  const text = labColor("fgMuted");

  return (
    <Stage
      caption={c.caption}
      announcement={
        tested
          ? c.announceTest(percent(again / TEST_QUESTIONS))
          : c.announce(t.count(count), best, QUESTIONS)
      }
      viewport={
        <div className="rounded border border-line/10 bg-ink-950 p-3">
          <div ref={box} className="min-w-0">
            <svg
              role="img"
              aria-label={c.chartLabel(t.count(count), best, QUESTIONS)}
              width={width}
              height={height}
              className="block max-w-full"
            >
              <text x={2} y={12} fontSize="12" fill={text}>
                {c.yAxis}
              </text>
              {bins.map((n, s) => (
                <rect
                  key={s}
                  x={x(s) - slot * 0.4}
                  y={bottom - tall(n)}
                  width={slot * 0.8}
                  height={tall(n)}
                  fill={labColor(s === best ? "data" : "fgFaint", s === best ? 1 : 0.55)}
                />
              ))}
              <text
                // Away from the other bars, which are all to its left.
                x={best > 17 ? x(best) : x(best) - slot * 0.4}
                y={bottom - tall(bins[best]!) - 6}
                textAnchor={best > 17 ? "middle" : "start"}
                fontSize="12"
                fill={labColor("fg")}
              >
                {c.best}
              </text>
              {tallest !== best && (
                <text x={x(tallest)} y={PAD.top - 6} textAnchor="middle" fontSize="12" fill={text}>
                  {t.count(most)}
                </text>
              )}
              <line
                x1={PAD.x}
                x2={width - PAD.x}
                y1={bottom}
                y2={bottom}
                stroke={labColor("fgFaint", 0.5)}
              />
              {[0, 5, 10, 15, 20].map((s) => (
                <text
                  key={s}
                  x={x(s)}
                  y={bottom + 16}
                  textAnchor="middle"
                  fontSize="12"
                  fill={text}
                >
                  {s}
                </text>
              ))}
              <text x={width - 2} y={height - 5} textAnchor="end" fontSize="12" fill={text}>
                {c.xAxis}
              </text>
            </svg>
          </div>
        </div>
      }
      primary={
        <div className="space-y-4">
          <LabSlider
            label={c.count}
            min={0}
            max={GUESSERS.length - 1}
            value={step}
            onChange={(value) => {
              setStep(value);
              setTested(false);
            }}
            format={(i) => t.count(GUESSERS[i]!)}
            valueText={(i) => t.count(GUESSERS[i]!)}
          />
          <Button disabled={tested} onClick={() => setTested(true)}>
            {c.test}
          </Button>
          <Button
            variant="secondary"
            onClick={() => {
              setSeed(seed + 1);
              setTested(false);
            }}
          >
            {c.again}
          </Button>
        </div>
      }
      figures={
        <>
          <Figure
            label={c.chosen}
            value={percent(best / QUESTIONS)}
            hint={c.chosenHint(best, QUESTIONS, t.decimal(expectedBest(count, QUESTIONS)))}
          />
          <Figure
            label={c.fresh}
            value={tested ? percent(again / TEST_QUESTIONS) : "—"}
            tone="accent"
            hint={tested ? `${again}/${TEST_QUESTIONS}` : undefined}
          />
        </>
      }
    />
  );
}

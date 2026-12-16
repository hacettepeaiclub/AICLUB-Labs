import { useMemo } from "react";
import { LabSlider } from "@/components/lab";
import { useLanguage } from "@/i18n";
import { useLabCopy } from "@/i18n/labs";
import { clamp } from "@/lib/math";
import type { Line } from "../engine";

/** What the two sliders reach. The error map is drawn over the same range. */
export const SLOPE = { min: -2, max: 10, step: 0.1 } as const;
export const INTERCEPT = { min: 0, max: 80, step: 1 } as const;

/** A line as the sliders can hold it: inside their range, on their steps. */
export const snap = ({ a, b }: Line): Line => ({
  a: clamp(Math.round(a), INTERCEPT.min, INTERCEPT.max),
  b: clamp(Math.round(b * 10) / 10, SLOPE.min, SLOPE.max),
});

/** Numbers with a fixed count of decimals, so a figure does not change width. */
export function useFixed() {
  const { language } = useLanguage();
  return useMemo(() => {
    const fixed = (value: number, digits: number) => {
      // Rounds to zero: without this, −0.001 is written "-0.00".
      const shown = Math.abs(value) < 0.5 / 10 ** digits ? 0 : value;
      const text = shown.toFixed(digits).replace("-", "−");
      return language === "tr" ? text.replace(".", ",") : text;
    };
    const signed = (value: number, digits: number) =>
      `${value >= 0.5 / 10 ** digits ? "+" : ""}${fixed(value, digits)}`;
    return { fixed, signed };
  }, [language]);
}

/** "score = 40 + 5.0 × hours", with the sign where a reader expects it. */
export function useEquation() {
  const c = useLabCopy("linear-regression");
  const { fixed } = useFixed();
  return (line: Line, digits = 1) =>
    c.equation(
      fixed(line.a, digits === 1 ? 0 : digits),
      line.b < 0 ? "−" : "+",
      fixed(Math.abs(line.b), digits),
    );
}

export function LineSliders({ line, onChange }: { line: Line; onChange: (line: Line) => void }) {
  const c = useLabCopy("linear-regression");
  const { fixed } = useFixed();
  return (
    <>
      <LabSlider
        label={c.intercept}
        {...INTERCEPT}
        value={line.a}
        onChange={(a) => onChange({ ...line, a })}
        format={(v) => fixed(v, 0)}
      />
      <LabSlider
        label={c.slope}
        {...SLOPE}
        value={line.b}
        onChange={(b) => onChange({ ...line, b })}
        format={(v) => fixed(v, 1)}
      />
    </>
  );
}

import { formatValue, superscript } from "@/lib/format";

export { formatValue };

/**
 * How the lab writes its numbers. Kept apart from the engine, so arithmetic
 * never depends on how a figure happens to be printed.
 */

/** A small number readably: 0.0042, or 3.1 × 10⁻⁸ when it is tinier than that. */
export function formatSmall(value: number): string {
  if (!Number.isFinite(value)) return "∞";
  const a = Math.abs(value);
  if (a === 0) return "0";
  if (a >= 0.001 && a < 1e5) return formatValue(value, a >= 1 ? 2 : 4);
  const exponent = Math.floor(Math.log10(a));
  const mantissa = value / 10 ** exponent;
  return `${formatValue(mantissa, 1)} × 10${superscript(exponent)}`;
}

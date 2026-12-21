/** How numbers are written across the labs. Hooks that pick the language build on these. */

const formats = new Map<string, Intl.NumberFormat>();

/**
 * A number format, made once and kept. Building one is far slower than using
 * it, and a running simulation prints several numbers a few times a second.
 */
export function numberFormat(locale: string, maxDigits: number, minDigits = 0): Intl.NumberFormat {
  const key = `${locale}/${maxDigits}/${minDigits}`;
  let format = formats.get(key);
  if (!format) {
    format = new Intl.NumberFormat(locale, {
      maximumFractionDigits: maxDigits,
      minimumFractionDigits: minDigits,
    });
    formats.set(key, format);
  }
  return format;
}

/** At most `digits` decimals, trailing zeros dropped, a real minus sign, never "−0". */
export function formatValue(value: number, digits = 2): string {
  if (!Number.isFinite(value)) return "∞";
  const factor = 10 ** digits;
  const rounded = Math.round(value * factor) / factor;
  if (rounded === 0) return "0";
  const text = Number.isInteger(rounded)
    ? String(Math.abs(rounded))
    : Math.abs(rounded).toFixed(digits).replace(/0+$/, "");
  return rounded < 0 ? `−${text}` : text;
}

const SUPERSCRIPT: Record<string, string> = {
  "-": "⁻",
  "0": "⁰",
  "1": "¹",
  "2": "²",
  "3": "³",
  "4": "⁴",
  "5": "⁵",
  "6": "⁶",
  "7": "⁷",
  "8": "⁸",
  "9": "⁹",
};

/** A whole number as an exponent: −8 → ⁻⁸. */
export const superscript = (n: number): string =>
  [...String(n)].map((c) => SUPERSCRIPT[c] ?? c).join("");

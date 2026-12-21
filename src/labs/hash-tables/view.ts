export { formatValue } from "@/lib/format";

/**
 * How the lab writes its numbers. Kept apart from the engine, so arithmetic
 * never depends on how a figure happens to be printed.
 */

/** A signed 32-bit hash with a real minus sign. */
export const formatHash = (h: number): string => (h < 0 ? `−${-h}` : String(h));

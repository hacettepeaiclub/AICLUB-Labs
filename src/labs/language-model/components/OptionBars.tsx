import { useLabCopy } from "@/i18n/labs";
import { cn } from "@/lib/cn";
import { useFormat } from "@/lib/useFormat";
import { STOP, type Option } from "../engine";

export interface OptionBarsProps {
  options: readonly Option[];
  label: string;
  /** Makes every row a button that writes its word. */
  onPick?: (word: string) => void;
  /** Show how often each word was counted, beside its share. */
  counts?: boolean;
  /** The same words' shares before a change, drawn as a tick on each bar. */
  before?: readonly Option[];
  /** Rows to draw; the rest are summed up in one line. */
  limit?: number;
}

/**
 * The candidates for the next word, each with its share.
 *
 * One component for all three sections, so a share looks the same wherever it
 * is drawn. The full stop is spelled out beside its mark: a lone "." in a row
 * of words reads as a speck of dust.
 *
 * The bar runs under its word, not beside it. Beside it, on a phone, what was
 * left for the bar was 26px, and every share looked the same.
 */
export function OptionBars({
  options,
  label,
  onPick,
  counts = false,
  before,
  limit = Infinity,
}: OptionBarsProps) {
  const c = useLabCopy("language-model").bars;
  const { formatPercent } = useFormat();
  const shown = options.slice(0, limit);
  const rest = options.slice(limit);

  const row = (option: Option, index: number) => {
    const tick = before?.[index]?.probability;
    const share = option.probability;
    return (
      <>
        <span className="flex items-baseline justify-between gap-3">
          <span className="min-w-0 text-body-sm text-fg">
            {option.word === STOP ? c.stop : option.word}
          </span>
          <span className="shrink-0 font-mono text-caption tabular-nums text-fg">
            {counts && <span className="text-fg-muted">{c.times(option.count)} · </span>}
            {/* A word that can still come up must not read as impossible. */}
            {share > 0 && share < 0.005 ? c.underOne : formatPercent(share)}
          </span>
        </span>
        <span aria-hidden className="relative mt-1 block h-1.5 bg-line/10">
          <span
            className="absolute inset-y-0 left-0 bg-accent"
            style={{ width: `${share * 100}%` }}
          />
          {tick !== undefined && (
            <span
              className="absolute w-0.5 bg-fg"
              style={{ left: `${tick * 100}%`, top: -3, bottom: -3 }}
            />
          )}
        </span>
      </>
    );
  };

  return (
    <div>
      <ul aria-label={label} className={onPick ? "space-y-1" : "space-y-2"}>
        {shown.map((option, index) => (
          <li key={option.word}>
            {onPick ? (
              <button
                type="button"
                onClick={() => onPick(option.word)}
                className={cn(
                  "block min-h-11 w-full rounded border border-line/10 px-3 text-left",
                  "transition-colors duration-fast hover:border-accent/50",
                )}
              >
                {row(option, index)}
              </button>
            ) : (
              row(option, index)
            )}
          </li>
        ))}
      </ul>
      {rest.length > 0 && (
        <p className="mt-2 text-caption text-fg-muted">
          {c.rest(
            rest.length,
            formatPercent(rest.reduce((sum, option) => sum + option.probability, 0)),
          )}
        </p>
      )}
    </div>
  );
}

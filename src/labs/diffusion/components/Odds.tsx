import { useLabCopy } from "@/i18n/labs";

/** How likely each of the four shapes is, as a name, a number and a bar. */
export function Odds({ weights }: { weights: readonly number[] }) {
  const t = useLabCopy("diffusion");
  return (
    <ul
      aria-label={t.odds}
      className="grid grid-cols-2 gap-x-5 gap-y-1 rounded border border-line/10 bg-ink-950 p-3 text-body-sm text-fg-muted"
    >
      {weights.map((weight, i) => (
        <li key={t.shapes[i]}>
          <span className="flex justify-between gap-2">
            <span>{t.shapes[i]}</span>
            <span>{t.percent(weight)}</span>
          </span>
          <span className="block bg-line/10" style={{ height: 6 }} aria-hidden>
            <span className="block h-full bg-accent" style={{ width: `${weight * 100}%` }} />
          </span>
        </li>
      ))}
    </ul>
  );
}

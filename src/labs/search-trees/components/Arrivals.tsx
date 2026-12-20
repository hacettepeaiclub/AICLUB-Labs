/** The order the numbers arrive in; those not in the tree yet are struck out of focus. */
export function Arrivals({
  label,
  keys,
  count,
  legend,
}: {
  label: string;
  keys: readonly number[];
  count: number;
  legend: string;
}) {
  return (
    <div className="rounded border border-line/10 bg-ink-950 p-4">
      <p className="font-mono text-body-sm text-fg-faint">
        <span className="sr-only">{label}: </span>
        <span className="text-fg">{keys.slice(0, count).join(" ")}</span>
        {count < keys.length && ` · ${keys.slice(count).join(" ")}`}
      </p>
      <p className="mt-1 text-caption text-fg-muted">{legend}</p>
    </div>
  );
}

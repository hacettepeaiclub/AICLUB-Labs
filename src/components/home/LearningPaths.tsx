import { Link } from "react-router-dom";
import { useLabMeta, useLanguage, useT } from "@/i18n";
import { prefetchLabCopy } from "@/i18n/labs";
import {
  LEARNING_PATHS,
  pathEntry,
  pathLabs,
  pathMinutes,
  pathState,
  type LearningPath,
} from "@/labs/learningPaths";
import { preloadLab } from "@/labs/registry";
import type { LabMeta } from "@/labs/types";
import { labPath } from "@/lib/paths";

/**
 * "Where to start?": the learning paths, above the grid.
 *
 * Each card lists its labs as plain text and has one link, to the first lab
 * the visitor has not opened. The labs themselves are links a screen further
 * down; repeating twelve of them here would put a second, smaller grid in
 * front of the real one.
 *
 * Where three do not fit, the cards stay side by side and scroll, like the
 * field filter below them. Stacked on a phone, they would push the collection
 * more than a screen further down.
 */
export function LearningPaths({ visited }: { visited: ReadonlySet<string> }) {
  const { paths } = useT().home;
  return (
    <section aria-labelledby="paths-heading" className="shell mt-8 md:mt-10">
      <h2 id="paths-heading" className="font-display text-display-md text-fg">
        {paths.heading}
      </h2>
      <ul className="-mx-4 mt-5 flex gap-4 overflow-x-auto px-4 pb-1.5 pt-1 [scrollbar-width:none]">
        {LEARNING_PATHS.map((path) => (
          <li key={path.id} className="flex min-w-64 flex-1">
            <PathCard path={path} visited={visited} />
          </li>
        ))}
      </ul>
    </section>
  );
}

function PathCard({ path, visited }: { path: LearningPath; visited: ReadonlySet<string> }) {
  const { paths } = useT().home;
  const { language } = useLanguage();
  const { name, body } = paths.items[path.id];
  const labs = pathLabs(path);
  const opened = labs.filter((lab) => visited.has(lab.meta.slug)).length;
  const entry = pathEntry(path, visited);
  const action = opened === 0 ? paths.start : opened === labs.length ? paths.again : paths.resume;
  const warm = () => {
    preloadLab(entry);
    prefetchLabCopy(entry, language);
  };

  return (
    <article className="flex w-full flex-col border border-line/10 bg-ink-950/80 p-4">
      <h3 className="font-display text-title text-fg">{name}</h3>
      <p className="mt-1.5 text-body-sm text-fg-muted">{body}</p>
      <p className="mt-3 text-caption text-fg-muted">
        {paths.size(labs.length, pathMinutes(path))}
        {opened > 0 && <span className="text-accent"> · {paths.opened(opened, labs.length)}</span>}
      </p>
      <ol className="mb-5 mt-4 space-y-2 border-t border-line/10 pt-4">
        {labs.map(({ meta }, index) => (
          <PathLab key={meta.slug} meta={meta} place={index + 1} opened={visited.has(meta.slug)} />
        ))}
      </ol>
      <Link
        to={labPath(entry)}
        state={pathState(path.id)}
        // Three cards, three buttons with the same words: say which path.
        aria-label={`${action}: ${name}`}
        onPointerEnter={warm}
        onFocus={warm}
        onTouchStart={warm}
        className="mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded border border-accent/50 px-4
          text-body-sm font-medium text-accent transition-colors duration-fast hover:border-accent"
      >
        {action}
        <span aria-hidden>→</span>
      </Link>
    </article>
  );
}

/** One step: its number, or a tick once opened, then the subject and the lab's name. */
function PathLab({ meta, place, opened }: { meta: LabMeta; place: number; opened: boolean }) {
  const t = useT();
  const copy = useLabMeta(meta.slug);
  return (
    <li className="flex gap-3 text-body-sm">
      <span
        aria-hidden
        className={opened ? "w-4 shrink-0 text-accent" : "w-4 shrink-0 text-fg-faint"}
      >
        {opened ? "✓" : place}
      </span>
      <span className="min-w-0">
        <span lang={copy?.termLang} className="block text-fg">
          {copy?.term}
        </span>
        <span lang="en" className="block text-caption text-fg-faint">
          {copy?.title ?? meta.title}
        </span>
        {opened && <span className="sr-only">{t.home.visited}</span>}
      </span>
    </li>
  );
}

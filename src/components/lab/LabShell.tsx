import { lazy, Suspense, useRef, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { Badge } from "@/components/ui";
import { useDocumentHead } from "@/app/useDocumentHead";
import { headTitle, labMeta as labPageMeta } from "@/app/siteMeta";
import { useLabMeta, useLanguage, useT } from "@/i18n";
import { CATEGORY_STYLE, CATEGORY_VAR, type LabMeta } from "@/labs/types";
import { LabProgress } from "./LabProgress";
import { orderedLabs } from "@/labs/registry";
import { LabPlate } from "./LabPlate";
import { GuideButton, LabGuideProvider } from "./guide/LabGuide";
import { LabLearning } from "./LabLearning";
import { JourneyContext } from "./journeyContext";
const LabOrientation = lazy(() =>
  import("./LabExperience").then((m) => ({ default: m.LabOrientation })),
);
// The last thing on the page, so it is not in the first load. It comes with
// the orientation card's chunk, which every lab asks for anyway.
const LabNext = lazy(() => import("./LabExperience").then((m) => ({ default: m.LabNext })));

/**
 * The room the orientation card ("Your first move") takes, held while its
 * chunk loads.
 *
 * With nothing there, the card arrived about 150 ms after the lab and pushed
 * the experiment 190–240 px down; under reduced motion, where no fade hides
 * it, that was a layout shift of 0.13 on a phone. The box is the card's
 * smallest measured height, top margin included, across all 22 labs in both
 * languages (192 px at 390 wide, 148 px from md up), so the real card can only
 * grow by a line or two (tools/perf-shifts.mjs).
 */
const orientationFallback = <div aria-hidden className="mt-5 min-h-[172px] md:min-h-[128px]" />;

/**
 * Frame that every experiment renders inside. Gives all 100+ labs the same
 * header anatomy (breadcrumb, title, description, metadata) so the product
 * feels like one system. The lab itself renders as `children`.
 *
 * It also owns the two things that place a lab within the collection rather
 * than inside itself: the hairline across the top that says how far through
 * it you are, and the card at the bottom that says where it goes next. Both
 * live here and not in the labs so that no lab can forget them.
 */
export function LabShell({ meta, children }: { meta: LabMeta; children: ReactNode }) {
  const t = useT();
  const { language } = useLanguage();
  const copy = useLabMeta(meta.slug);
  const category = CATEGORY_STYLE[meta.category];
  const title = copy?.title ?? meta.title;
  const description = copy?.description ?? meta.description;
  const term = copy?.term;
  useDocumentHead(labPageMeta(meta.slug, headTitle(title, term), description, language));
  const rootRef = useRef<HTMLDivElement>(null);

  return (
    <div
      ref={rootRef}
      data-lab={meta.slug}
      className="lab-workspace lab-console shell py-7 md:py-10"
    >
      <JourneyContext.Provider key={meta.slug} value={meta.slug}>
        <LabGuideProvider key={meta.slug} slug={meta.slug} title={title} rootRef={rootRef}>
          <LabProgress targetRef={rootRef} colour={CATEGORY_VAR[meta.category]} />

          <nav aria-label={t.shell.breadcrumb} className="mb-6">
            <Link
              to="/"
              className="-my-3 inline-flex min-h-11 items-center rounded text-body-sm text-fg-muted
            transition-colors duration-fast hover:text-fg"
            >
              {t.shell.backToLabs}
            </Link>
          </nav>

          {/* The lab's plate sits beside the title from tablet width up. On a
          phone it would push the experiment a full screen down, and the
          experiment is what the visitor came for, so it is left out there. */}
          <header className="lab-header mb-6 grid items-center gap-6 md:grid-cols-[minmax(0,1fr)_12rem] lg:grid-cols-[minmax(0,1fr)_14rem]">
            <div className="max-w-prose">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <Badge dotClassName={category.dot}>{t.category[meta.category]}</Badge>
                <Badge>{t.difficulty[meta.difficulty]}</Badge>
                <Badge>{t.shell.minutes(meta.minutes)}</Badge>
              </div>
              {term && (
                <p lang={copy?.termLang} className="mb-2 text-overline uppercase text-fg-faint">
                  {term}
                </p>
              )}
              <h1
                lang="en"
                className="text-[clamp(2rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.025em] text-fg"
              >
                {title}
              </h1>
              <p className="mt-4 text-body text-fg-muted">{description}</p>
              <Suspense fallback={orientationFallback}>
                <LabOrientation rootRef={rootRef} />
              </Suspense>
              <GuideButton className="mt-2" />
            </div>
            <LabPlate
              slug={meta.slug}
              colour={CATEGORY_VAR[meta.category]}
              caption={t.shell.labPlate(plateNumber(meta.slug), term ?? title, copy?.figure ?? "")}
              className="hidden md:block"
            />
          </header>

          <div className="lab-content">{children}</div>

          <LabLearning key={meta.slug} slug={meta.slug} title={title} />

          <Suspense fallback={null}>
            <LabNext key={meta.slug} slug={meta.slug} />
          </Suspense>
        </LabGuideProvider>
      </JourneyContext.Provider>
    </div>
  );
}

/** The lab's place in the collection's reading order, as a plate number. */
function plateNumber(slug: string): string {
  const i = orderedLabs().findIndex((lab) => lab.meta.slug === slug);
  return String(i < 0 ? 0 : i + 1).padStart(2, "0");
}

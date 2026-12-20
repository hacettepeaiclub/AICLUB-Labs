import { Link } from "react-router-dom";
import { LabRecap, LabSection, LabSources } from "@/components/lab";
import { useLabCopy } from "@/i18n/labs";
import { CurveStage } from "./components/CurveStage";
import { DataStage } from "./components/DataStage";
import { ExperimentStage } from "./components/ExperimentStage";
import { FoldStage } from "./components/FoldStage";
import { GuessStage } from "./components/GuessStage";

/**
 * Generalisation.
 *
 * One idea: **a score only says something about new data if the data behind it
 * had no part in making or choosing the model.** The sections follow from it:
 * a perfect training score and what new points make of it (1), every k at
 * once (2), what more data repairs (3), how to choose with little data (4),
 * and why the last test is used once (5).
 *
 * Accuracy on new points is computed from the circle the labels come from, so
 * from the second section on it is the model's own accuracy and not a sample.
 */
export default function GeneralizationLab() {
  const t = useLabCopy("generalization");
  return (
    <div className="space-y-20 md:space-y-28">
      <section aria-labelledby="generalization-heading">
        <h2 id="generalization-heading" className="mb-4 text-title text-fg">
          {t.question}
        </h2>
        <ExperimentStage />
      </section>

      <LabSection kicker={t.curve.kicker} title={t.curve.title} lede={t.curve.lede}>
        <CurveStage />
      </LabSection>

      <LabSection deeper kicker={t.data.kicker} title={t.data.title} lede={t.data.lede}>
        <DataStage />
      </LabSection>

      <LabSection kicker={t.folds.kicker} title={t.folds.title} lede={t.folds.lede}>
        <FoldStage />
      </LabSection>

      <LabSection kicker={t.guess.kicker} title={t.guess.title} lede={t.guess.lede}>
        <GuessStage />
      </LabSection>

      <aside className="rounded-lg border border-line/20 bg-ink-800 p-5">
        <h2 className="text-title text-fg">{t.bridgeTitle}</h2>
        <p className="mt-2 text-body text-fg-muted">{t.bridge}</p>
        <Link
          className="mt-3 inline-flex min-h-11 items-center text-accent underline"
          to="/labs/multilayer-perceptrons/"
        >
          {t.link} →
        </Link>
      </aside>

      <LabRecap lessons={t.recap.lessons} footer={t.recap.footer} />
      <LabSources
        title={t.sources.title}
        entries={[
          { id: "islBook", supports: t.sources.islBook },
          { id: "coverHart", supports: t.sources.coverHart },
          { id: "stone", supports: t.sources.stone },
        ]}
      />
    </div>
  );
}

import { LabRecap, LabSection, LabSources } from "@/components/lab";
import { useLabCopy } from "@/i18n/labs";
import { FitStage } from "./components/FitStage";
import { MapStage } from "./components/MapStage";
import { PullStage } from "./components/PullStage";
import { QuartetStage } from "./components/QuartetStage";
import { SampleStage } from "./components/SampleStage";

/**
 * Linear regression.
 *
 * One idea: **the best line is the one whose squared misses add up to the
 * least**, and everything else follows from that choice: why a point at the
 * edge turns the line (2), why the same figures can hide four different
 * pictures (3), and why fitting is a walk to the bottom of a valley (5).
 *
 * Sections 1–3 and 5 treat least squares as arithmetic on the data in hand.
 * Section 4 is where a statistics book goes next: a model with chance in it,
 * and the fitted slope as an estimate that changes with the sample.
 */
export default function LinearRegressionLab() {
  const t = useLabCopy("linear-regression");

  return (
    <div className="space-y-20 md:space-y-28">
      <section aria-labelledby="linear-regression-heading">
        <h2 id="linear-regression-heading" className="sr-only">
          {t.fit.title}
        </h2>
        <p className="max-w-prose text-body-lg text-fg">{t.fit.question}</p>
        <p className="mb-6 mt-3 max-w-prose text-body text-fg-muted">{t.fit.lede}</p>
        <FitStage />
      </section>

      <LabSection kicker={t.pull.kicker} title={t.pull.title} lede={t.pull.lede}>
        <PullStage />
      </LabSection>

      <LabSection kicker={t.quartet.kicker} title={t.quartet.title} lede={t.quartet.lede}>
        <QuartetStage />
      </LabSection>

      <LabSection deeper kicker={t.sample.kicker} title={t.sample.title} lede={t.sample.lede}>
        <SampleStage />
      </LabSection>

      <LabSection kicker={t.map.kicker} title={t.map.title} lede={t.map.lede}>
        <MapStage />
      </LabSection>

      <LabRecap lessons={t.recap.lessons} footer={t.recap.footer} />
      <LabSources
        title={t.sources.title}
        entries={[
          { id: "statisticalInference", supports: t.sources.statisticalInference },
          { id: "openIntro", supports: t.sources.openIntro },
          { id: "anscombe", supports: t.sources.anscombe },
        ]}
      />
    </div>
  );
}

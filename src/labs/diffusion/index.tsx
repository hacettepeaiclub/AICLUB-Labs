import { Link } from "react-router-dom";
import { LabRecap, LabSection, LabSources } from "@/components/lab";
import { useLabCopy } from "@/i18n/labs";
import { KnownStage } from "./components/KnownStage";
import { ManyStage } from "./components/ManyStage";
import { NoiseStage } from "./components/NoiseStage";
import { StepStage } from "./components/StepStage";

/**
 * Diffusion.
 *
 * One idea: **an image is made by taking noise away a little at a time, and
 * every step leans on what the model knows.** The sections follow from it:
 * what noise removes (1), why one jump gives a blur and many steps a shape
 * (2), what happens to a shape the model does not know (3), and where the
 * variety and the proportions of the output come from (4).
 *
 * The denoiser is the exact one for four known shapes, worked out with Bayes'
 * rule; no network is trained, and the last section says what that changes.
 */
export default function DiffusionLab() {
  const t = useLabCopy("diffusion");
  return (
    <div className="space-y-20 md:space-y-28">
      <section aria-labelledby="diffusion-heading">
        <h2 id="diffusion-heading" className="sr-only">
          {t.noise.title}
        </h2>
        <p className="max-w-prose text-body-lg text-fg">{t.noise.question}</p>
        <p className="mb-6 mt-3 max-w-prose text-body text-fg-muted">{t.noise.lede}</p>
        <NoiseStage />
      </section>

      <LabSection kicker={t.steps.kicker} title={t.steps.title} lede={t.steps.lede}>
        <StepStage />
      </LabSection>

      <LabSection kicker={t.known.kicker} title={t.known.title} lede={t.known.lede}>
        <KnownStage />
      </LabSection>

      <LabSection kicker={t.many.kicker} title={t.many.title} lede={t.many.lede}>
        <ManyStage />
      </LabSection>

      <aside className="rounded-lg border border-line/20 bg-ink-800 p-5">
        <h2 className="text-title text-fg">{t.real.title}</h2>
        <p className="mt-2 text-body text-fg-muted">{t.real.body}</p>
        <Link
          className="mt-3 inline-flex min-h-11 items-center text-accent underline"
          to="/labs/generalization/"
        >
          {t.real.link} →
        </Link>
      </aside>

      <LabRecap lessons={t.recap.lessons} footer={t.recap.footer} />
      <LabSources
        title={t.sources.title}
        entries={[
          { id: "nonequilibrium", supports: t.sources.nonequilibrium },
          { id: "ddpm", supports: t.sources.ddpm },
          { id: "ddim", supports: t.sources.ddim },
          { id: "memorization", supports: t.sources.memorization },
        ]}
      />
    </div>
  );
}

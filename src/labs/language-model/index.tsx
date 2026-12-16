import { useMemo } from "react";
import { LabRecap, LabSection, LabSources } from "@/components/lab";
import { useLanguage } from "@/i18n";
import { useLabCopy } from "@/i18n/labs";
import { CountStage } from "./components/CountStage";
import { TemperatureStage } from "./components/TemperatureStage";
import { WriteStage } from "./components/WriteStage";
import { createModel } from "./engine";
import { TEXTS } from "./texts";

/**
 * Language model lab.
 *
 * One idea: **a language model makes one move and repeats it.** Give every
 * possible next word a probability, pick one, add it, look again.
 *
 * The visitor makes the move by hand (1), sees that the probabilities are
 * counts from a text they can read (2), and then changes only how the pick is
 * made (3).
 *
 * The text is in the visitor's language, so changing the language changes the
 * model: the stages are keyed by it and start over.
 */
export default function LanguageModelLab() {
  const t = useLabCopy("language-model");
  const { language } = useLanguage();
  const text = TEXTS[language];
  const model = useMemo(() => createModel(text.text), [text]);

  return (
    <div className="space-y-20 md:space-y-28">
      <section aria-labelledby="language-model-heading">
        <h2 id="language-model-heading" className="sr-only">
          {t.write.title}
        </h2>
        <p className="max-w-prose text-body-lg text-fg">{t.write.question}</p>
        <p className="mb-6 mt-3 max-w-prose text-body text-fg-muted">{t.write.lede}</p>
        <WriteStage key={language} model={model} text={text} />
      </section>

      <LabSection kicker={t.count.kicker} title={t.count.title} lede={t.count.lede}>
        <CountStage key={language} model={model} text={text} />
      </LabSection>

      <LabSection
        kicker={t.temperature.kicker}
        title={t.temperature.title}
        lede={t.temperature.lede}
      >
        <TemperatureStage key={language} model={model} text={text} />
      </LabSection>

      <LabRecap lessons={t.recap.lessons} footer={t.recap.footer} />
      <LabSources
        title={t.sources.title}
        entries={[
          { id: "shannon", supports: t.sources.shannon },
          { id: "katz", supports: t.sources.katz },
          { id: "neuralLm", supports: t.sources.neuralLm },
          { id: "degeneration", supports: t.sources.degeneration },
        ]}
      />
    </div>
  );
}

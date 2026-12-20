import { LabRecap, LabSection, LabSources } from "@/components/lab";
import { useLabCopy } from "@/i18n/labs";
import { BalanceStage } from "./components/BalanceStage";
import { FindStage } from "./components/FindStage";
import { GrowthStage } from "./components/GrowthStage";
import { OrderStage } from "./components/OrderStage";
import { TurnStage } from "./components/TurnStage";

/**
 * Binary search trees.
 *
 * One idea: **a search costs as many comparisons as the tree is tall, and the
 * order the keys arrive in decides the height.** The sections follow from it:
 * what a search is (1), how the same keys make a short tree or a list (2),
 * what that costs at a million keys (3), the move that changes the height and
 * not the order (4), and a tree that makes the move by itself (5).
 *
 * Every tree on the page is a real one, built by the insertions the lab
 * describes; the formulas are tested against every arrival order of six keys.
 */
export default function SearchTreesLab() {
  const t = useLabCopy("search-trees");

  return (
    <div className="space-y-20 md:space-y-28">
      <section aria-labelledby="search-trees-heading">
        <h2 id="search-trees-heading" className="sr-only">
          {t.find.title}
        </h2>
        <p className="max-w-prose text-body-lg text-fg">{t.find.question}</p>
        <p className="mb-6 mt-3 max-w-prose text-body text-fg-muted">{t.find.lede}</p>
        <FindStage />
      </section>

      <LabSection kicker={t.order.kicker} title={t.order.title} lede={t.order.lede}>
        <OrderStage />
      </LabSection>

      <LabSection deeper kicker={t.growth.kicker} title={t.growth.title} lede={t.growth.lede}>
        <GrowthStage />
      </LabSection>

      <LabSection kicker={t.turn.kicker} title={t.turn.title} lede={t.turn.lede}>
        <TurnStage />
      </LabSection>

      <LabSection kicker={t.balance.kicker} title={t.balance.title} lede={t.balance.lede}>
        <BalanceStage />
      </LabSection>

      <LabRecap lessons={t.recap.lessons} footer={t.recap.footer} />
      <LabSources
        title={t.sources.title}
        entries={[
          { id: "hibbard", supports: t.sources.hibbard },
          { id: "avl", supports: t.sources.avl },
        ]}
      />
    </div>
  );
}

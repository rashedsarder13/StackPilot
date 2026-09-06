import Link from "next/link";
import { BudgetCalculator } from "@/components/BudgetCalculator";
import { FeedbackControls } from "@/components/FeedbackControls";
import { ShareBar } from "@/components/ShareBar";
import { getProductById } from "@/lib/catalog";
import type { RecommendationResult } from "@/lib/types";

export function ResultView({ result }: { result: RecommendationResult }) {
  return (
    <div className="space-y-8">
      <section className="sp-panel rounded-2xl p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.16em] text-teal">Recommended stack</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-ink md:text-4xl">
          {result.summary.oneLiner || "Your personalized stack"}
        </h1>
        <p className="mt-3 max-w-3xl text-ink-soft">{result.whyThisStack}</p>
        <div className="mt-6 flex flex-wrap gap-3 text-sm">
          <span className="rounded-full bg-teal-soft px-3 py-1 text-teal-deep">{result.summary.audience}</span>
          <span className="rounded-full bg-amber-soft px-3 py-1 text-amber">
            Budget {result.summary.monthlyBudgetLabel}
          </span>
          <span className="rounded-full border border-line px-3 py-1 text-ink-soft">
            Est. ${result.summary.estimatedSpendMin}–${result.summary.estimatedSpendMax}/mo
          </span>
        </div>
        <p className="mt-4 text-xs text-ink-soft">
          Some links are affiliate links. We may earn a commission if you purchase through them. Affiliate
          relationships do not change our recommendation scoring.{" "}
          <Link href="/disclosure" className="underline">
            Full disclosure
          </Link>
        </p>
      </section>

      <section className="space-y-4">
        {result.categories.map((block) => {
          const product = getProductById(block.primary.toolId);
          if (!product) return null;
          const goHref = `/go/${product.slug}?result=${result.id}&slot=${block.category}&variant=primary`;
          return (
            <article key={block.category} className="sp-panel rounded-2xl p-5 md:p-6">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">
                    {block.label}
                    {block.optional ? " · Growth add-on" : ""}
                  </p>
                  <h2 className="mt-1 text-xl font-semibold text-ink">{product.name}</h2>
                  <p className="mt-1 text-sm text-ink-soft">{product.description}</p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-sm text-teal">Score {block.primary.score}</p>
                  <p className="text-sm text-ink-soft">
                    {block.primary.estimatedMonthly == null
                      ? "Usage-based"
                      : `~$${block.primary.estimatedMonthly}/mo starting`}
                  </p>
                </div>
              </div>

              <ul className="mt-4 space-y-2 text-sm text-ink-soft">
                {block.primary.reasons.map((reason) => (
                  <li key={reason.text}>• {reason.text}</li>
                ))}
              </ul>

              {block.primary.caveats.length > 0 ? (
                <div className="mt-4 rounded-xl bg-amber-soft/60 px-3 py-2 text-sm text-ink">
                  {block.primary.caveats.map((c) => (
                    <p key={c}>Caveat: {c}</p>
                  ))}
                </div>
              ) : null}

              <div className="mt-5 flex flex-wrap items-center gap-3">
                <Link
                  href={goHref}
                  className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-white hover:bg-teal-deep"
                >
                  Visit {product.name}
                </Link>
                {block.alternatives.slice(0, 2).map((alt) => {
                  const altProduct = getProductById(alt.toolId);
                  if (!altProduct) return null;
                  return (
                    <Link
                      key={alt.toolId}
                      href={`/go/${altProduct.slug}?result=${result.id}&slot=${block.category}&variant=alternative`}
                      className="rounded-md border border-line px-3 py-2 text-sm text-ink-soft hover:border-teal/40 hover:text-ink"
                    >
                      Alt: {altProduct.name} ({alt.score})
                    </Link>
                  );
                })}
                <Link href={`/tools/${product.slug}`} className="text-sm text-teal hover:underline">
                  Tool profile
                </Link>
              </div>

              <FeedbackControls resultId={result.id} toolId={product.id} category={block.category} />
            </article>
          );
        })}
      </section>

      <BudgetCalculator result={result} />

      {result.risks.length > 0 ? (
        <section className="sp-panel rounded-2xl p-6">
          <h2 className="text-lg font-semibold text-ink">Risks & caveats</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {result.risks.map((risk) => (
              <li key={risk}>• {risk}</li>
            ))}
          </ul>
        </section>
      ) : null}

      <ShareBar slug={result.shareSlug} />
      <p className="text-xs text-ink-soft">
        Snapshot versions: catalog {result.catalogVersion} · {result.rulesVersion}
      </p>
    </div>
  );
}

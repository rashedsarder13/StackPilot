import type { Metadata } from "next";
import Link from "next/link";

type PageSpec = {
  title: string;
  description: string;
  headline: string;
  body: string;
  factors: string[];
  ctaHref: string;
  ctaLabel: string;
};

function IntentPage({ spec }: { spec: PageSpec }) {
  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">{spec.headline}</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">{spec.body}</p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {spec.factors.map((factor) => (
          <div key={factor} className="sp-panel rounded-xl p-4 text-sm text-ink-soft">
            {factor}
          </div>
        ))}
      </div>
      <Link
        href={spec.ctaHref}
        className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white hover:bg-teal-deep"
      >
        {spec.ctaLabel}
      </Link>
      <p className="mt-6 text-xs text-ink-soft">
        Affiliate relationships do not change recommendation scoring.{" "}
        <Link href="/disclosure" className="underline">
          Disclosure
        </Link>
      </p>
    </div>
  );
}

export function buildIntentPage(spec: PageSpec) {
  const Page = () => <IntentPage spec={spec} />;
  return Page;
}

export function intentMetadata(spec: Pick<PageSpec, "title" | "description">): Metadata {
  return { title: spec.title, description: spec.description };
}

export type { PageSpec };

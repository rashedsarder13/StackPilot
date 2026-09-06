import { categoryLabel, getProductBySlug, getVendor, listProducts } from "@/lib/catalog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return listProducts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Tool not found" };
  return {
    title: product.name,
    description: product.description,
  };
}

export default async function ToolProfilePage({ params }: Props) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();
  const vendor = getVendor(product.vendorId);
  const alternatives = listProducts({ category: product.category })
    .filter((p) => p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="sp-container py-12 md:py-16">
      <p className="text-xs uppercase tracking-[0.16em] text-teal">{categoryLabel(product.category)}</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight">{product.name}</h1>
      <p className="mt-3 max-w-2xl text-lg text-ink-soft">{product.description}</p>

      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <section className="sp-panel rounded-2xl p-5">
          <h2 className="font-semibold">Strengths</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {product.strengths.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
        </section>
        <section className="sp-panel rounded-2xl p-5">
          <h2 className="font-semibold">Limitations</h2>
          <ul className="mt-3 space-y-2 text-sm text-ink-soft">
            {product.limitations.map((s) => (
              <li key={s}>• {s}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="sp-panel mt-6 rounded-2xl p-5">
        <h2 className="font-semibold">Pricing note</h2>
        <p className="mt-2 text-sm text-ink-soft">
          Starting estimates ${product.estimatedMonthlyFrom ?? "usage"}–${product.estimatedMonthlyTo ?? "usage"} / month.
          Last verified {product.lastVerifiedAt}. Pricing may change.
        </p>
        <ul className="mt-3 space-y-1 text-sm text-ink-soft">
          {product.pricingPlans.map((plan) => (
            <li key={plan.id}>
              {plan.plan}: {plan.monthlyPrice == null ? "usage-based" : `$${plan.monthlyPrice}/mo`}
              {plan.notes ? ` — ${plan.notes}` : ""}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-6 flex flex-wrap gap-3">
        <Link
          href={`/go/${product.slug}?variant=profile`}
          className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-white hover:bg-teal-deep"
        >
          Visit {vendor?.name ?? product.name}
        </Link>
        <Link
          href={product.mode === "business" ? "/software-stack" : "/developer-stack"}
          className="rounded-md border border-line px-4 py-2 text-sm"
        >
          Personalize with calculator
        </Link>
      </div>

      <p className="mt-4 text-xs text-ink-soft">
        Some links may be affiliate links. Relationships do not change recommendation scoring.{" "}
        <Link href="/disclosure" className="underline">
          Disclosure
        </Link>
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold">Alternatives</h2>
        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {alternatives.map((alt) => (
            <Link key={alt.id} href={`/tools/${alt.slug}`} className="sp-panel rounded-xl p-4 hover:border-teal/40">
              <p className="font-medium">{alt.name}</p>
              <p className="mt-1 text-sm text-ink-soft">{alt.description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

import { categoryLabel, listProducts } from "@/lib/catalog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Tools directory",
  description: "Browse the StackPilot vendor catalog used by the recommendation engine.",
};

export default function ToolsIndexPage() {
  const products = listProducts().sort((a, b) => a.name.localeCompare(b.name));

  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Tools directory</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">
        Curated vendor catalog powering recommendations. Pricing notes may change — verify before purchase.
      </p>
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {products.map((product) => (
          <Link
            key={product.id}
            href={`/tools/${product.slug}`}
            className="sp-panel rounded-xl p-4 transition hover:border-teal/40"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-semibold text-ink">{product.name}</h2>
                <p className="mt-1 text-sm text-ink-soft">{product.description}</p>
              </div>
              <span className="shrink-0 rounded-full bg-teal-soft px-2 py-1 text-xs text-teal-deep">
                {categoryLabel(product.category)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

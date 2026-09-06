import { getProductBySlug, listProducts } from "@/lib/catalog";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Compare tools",
  description: "Side-by-side comparisons generated from the StackPilot catalog.",
};

const FEATURED = [
  ["neon", "supabase"],
  ["clerk", "auth0"],
  ["resend", "postmark"],
  ["hubspot-crm", "pipedrive"],
  ["asana", "notion"],
  ["mailchimp", "brevo"],
];

export default function CompareIndexPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Compare tools</h1>
      <p className="mt-2 max-w-2xl text-ink-soft">
        Decision-oriented comparisons with a calculator CTA — not thin keyword pages.
      </p>
      <div className="mt-8 grid gap-3 md:grid-cols-2">
        {FEATURED.map(([a, b]) => {
          const left = getProductBySlug(a) ?? listProducts().find((p) => p.slug === a || p.id.includes(a));
          const right = getProductBySlug(b) ?? listProducts().find((p) => p.slug === b || p.id.includes(b));
          if (!left || !right) return null;
          return (
            <Link
              key={`${left.slug}-${right.slug}`}
              href={`/compare/${left.slug}-vs-${right.slug}`}
              className="sp-panel rounded-xl p-4 hover:border-teal/40"
            >
              <h2 className="font-semibold">
                {left.name} vs {right.name}
              </h2>
              <p className="mt-1 text-sm text-ink-soft">
                {left.category} comparison for startups and small teams
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

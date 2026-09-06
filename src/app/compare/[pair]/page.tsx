import { getProductBySlug } from "@/lib/catalog";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ pair: string }> };

function parsePair(pair: string) {
  const [a, b] = pair.split("-vs-");
  if (!a || !b) return null;
  return { a, b };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { pair } = await params;
  const parsed = parsePair(pair);
  if (!parsed) return { title: "Comparison" };
  const left = getProductBySlug(parsed.a);
  const right = getProductBySlug(parsed.b);
  if (!left || !right) return { title: "Comparison" };
  return {
    title: `${left.name} vs ${right.name}`,
    description: `Compare ${left.name} and ${right.name} for fit, cost and stack compatibility.`,
  };
}

export default async function ComparePage({ params }: Props) {
  const { pair } = await params;
  const parsed = parsePair(pair);
  if (!parsed) notFound();
  const left = getProductBySlug(parsed.a);
  const right = getProductBySlug(parsed.b);
  if (!left || !right) notFound();

  const rows = [
    { label: "Category", a: left.category, b: right.category },
    { label: "Maturity", a: left.maturity, b: right.maturity },
    { label: "Setup complexity", a: left.setupComplexity, b: right.setupComplexity },
    {
      label: "Est. monthly from",
      a: left.estimatedMonthlyFrom == null ? "usage" : `$${left.estimatedMonthlyFrom}`,
      b: right.estimatedMonthlyFrom == null ? "usage" : `$${right.estimatedMonthlyFrom}`,
    },
    { label: "Best for", a: left.targetSegments.join(", "), b: right.targetSegments.join(", ") },
  ];

  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">
        {left.name} vs {right.name}
      </h1>
      <p className="mt-3 max-w-2xl text-ink-soft">
        A concise catalog-backed comparison. Use the calculator to personalize for your constraints.
      </p>

      <div className="sp-panel mt-8 overflow-x-auto rounded-2xl">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-line bg-teal-soft/40">
            <tr>
              <th className="px-4 py-3 font-medium">Factor</th>
              <th className="px-4 py-3 font-medium">{left.name}</th>
              <th className="px-4 py-3 font-medium">{right.name}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="border-b border-line/70">
                <td className="px-4 py-3 font-medium text-ink">{row.label}</td>
                <td className="px-4 py-3 text-ink-soft">{row.a}</td>
                <td className="px-4 py-3 text-ink-soft">{row.b}</td>
              </tr>
            ))}
            <tr>
              <td className="px-4 py-3 font-medium">Strengths</td>
              <td className="px-4 py-3 text-ink-soft">{left.strengths.join("; ")}</td>
              <td className="px-4 py-3 text-ink-soft">{right.strengths.join("; ")}</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/developer-stack" className="rounded-md bg-teal px-4 py-2 text-sm font-medium text-white">
          Personalize this decision
        </Link>
        <Link href={`/tools/${left.slug}`} className="rounded-md border border-line px-4 py-2 text-sm">
          {left.name} profile
        </Link>
        <Link href={`/tools/${right.slug}`} className="rounded-md border border-line px-4 py-2 text-sm">
          {right.name} profile
        </Link>
      </div>

      <p className="mt-6 text-xs text-ink-soft">
        Last reviewed {left.lastVerifiedAt}. Affiliate relationships do not change scoring.{" "}
        <Link href="/disclosure" className="underline">
          Disclosure
        </Link>
      </p>
    </div>
  );
}

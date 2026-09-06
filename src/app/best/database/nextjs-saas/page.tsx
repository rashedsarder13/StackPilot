import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best database for Next.js SaaS",
  description: "How to choose a managed database for an early Next.js SaaS — then personalize with StackPilot.",
};

export default function BestDatabaseNextjsPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Best database for Next.js SaaS</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        For most early Next.js SaaS products, managed Postgres (Neon or Supabase) is the default. Choose document
        or vector stores when your data model truly needs them — not because they are trendy.
      </p>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {[
          ["Serverless Postgres", "Great with Vercel and preview environments"],
          ["Bundled backend", "Supabase if you also want auth/storage/realtime"],
          ["Vector add-on", "Add a vector DB only for meaningful retrieval workloads"],
        ].map(([title, body]) => (
          <div key={title} className="sp-panel rounded-xl p-4">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-ink-soft">{body}</p>
          </div>
        ))}
      </div>
      <Link href="/developer-stack" className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white">
        Personalize database + full stack
      </Link>
    </div>
  );
}

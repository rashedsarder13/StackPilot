import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Next.js SaaS stack template",
  description: "Choose database, auth, hosting, email and monitoring for a Next.js SaaS.",
};

export default function NextjsSaasTemplatePage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Stack template</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Next.js SaaS stack</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        A common production path: Vercel for deploys, managed Postgres, Clerk or Supabase Auth, Resend for
        transactional email, and Sentry for errors — then tune for budget and B2B needs.
      </p>
      <ol className="mt-8 max-w-xl space-y-3 text-sm text-ink-soft">
        <li>1. Hosting with preview deployments for Next.js</li>
        <li>2. Managed Postgres with backups/branching</li>
        <li>3. Auth with organizations if you sell B2B</li>
        <li>4. Transactional email API</li>
        <li>5. Error monitoring from day one</li>
      </ol>
      <Link
        href="/developer-stack"
        className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white hover:bg-teal-deep"
      >
        Customize this stack
      </Link>
    </div>
  );
}

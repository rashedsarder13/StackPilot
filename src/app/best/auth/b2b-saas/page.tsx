import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best auth for B2B SaaS",
  description: "Choose authentication with organizations, MFA and SSO readiness for B2B SaaS.",
};

export default function BestAuthB2bPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Best auth for B2B SaaS</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        If you need organizations now, prefer an auth product with first-class org/MFA/SSO support. If you are
        already on Supabase for data, bundled auth can be enough until enterprise SSO becomes a deal requirement.
      </p>
      <Link href="/developer-stack" className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white">
        Personalize auth + stack
      </Link>
    </div>
  );
}

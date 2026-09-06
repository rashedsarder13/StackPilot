import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Freelancer software stack",
  description: "Get a lean stack for proposals, invoicing, CRM and delivery.",
};

export default function FreelancerStackPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Business template</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Lean freelancer stack</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        Keep tooling light: CRM or client tracker, project delivery, invoicing and a simple website — without
        enterprise seat bloat.
      </p>
      <Link
        href="/software-stack"
        className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white hover:bg-teal-deep"
      >
        Build freelancer stack
      </Link>
    </div>
  );
}

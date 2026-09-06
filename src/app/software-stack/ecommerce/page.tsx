import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Ecommerce software stack",
  description: "Choose store, email, analytics, support and automation tools for ecommerce.",
};

export default function EcommerceStackPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Business template</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Ecommerce launch stack</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        Store platform, lifecycle email/SMS, helpdesk and analytics that share customer data — scored for your
        volume and budget.
      </p>
      <Link
        href="/software-stack"
        className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white hover:bg-teal-deep"
      >
        Calculate ecommerce stack
      </Link>
    </div>
  );
}

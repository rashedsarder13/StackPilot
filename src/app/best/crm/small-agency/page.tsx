import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Best CRM for small agencies",
  description: "CRM options for small agencies — pipeline, simplicity and seat cost.",
};

export default function BestCrmAgencyPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight md:text-4xl">Best CRM for small agencies</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        Agencies usually need pipeline visibility and light automation more than enterprise marketing clouds.
        Start simple; upgrade when reporting and marketing attribution become bottlenecks.
      </p>
      <Link href="/software-stack" className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white">
        Build agency stack with CRM
      </Link>
    </div>
  );
}

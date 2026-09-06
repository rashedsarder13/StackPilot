import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Agency software stack",
  description: "Build an agency software stack within your monthly budget.",
};

export default function AgencyStackPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Business template</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">Software stack for small agencies</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        Start with CRM + project management + email follow-up. Add support, analytics and automation only when
        they replace real manual work.
      </p>
      <Link
        href="/software-stack"
        className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white hover:bg-teal-deep"
      >
        Build my agency stack
      </Link>
    </div>
  );
}

import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "AI app stack template",
  description: "Template path for AI apps: hosting, primary DB, vectors, auth, email and observability.",
};

export default function AiAppStackPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Stack template</p>
      <h1 className="mt-3 text-4xl font-semibold tracking-tight">AI app stack template</h1>
      <p className="mt-4 max-w-2xl text-ink-soft">
        Keep a real primary database for product data, add vectors only for retrieval, and instrument errors early.
        Serverless hosting works well until long-running inference forces containers.
      </p>
      <Link href="/developer-stack" className="mt-8 inline-flex rounded-md bg-teal px-5 py-3 text-sm font-medium text-white">
        Customize AI stack
      </Link>
    </div>
  );
}

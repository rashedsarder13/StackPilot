"use client";

import { useState } from "react";

export function ShareBar({ slug }: { slug: string }) {
  const [copied, setCopied] = useState(false);
  const path = `/result/${slug}`;

  async function copy() {
    const url = typeof window !== "undefined" ? `${window.location.origin}${path}` : path;
    await navigator.clipboard.writeText(url);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  }

  return (
    <section className="sp-panel rounded-2xl p-6">
      <h2 className="text-lg font-semibold text-ink">Save / share</h2>
      <p className="mt-2 text-sm text-ink-soft">Stable snapshot URL for this recommendation.</p>
      <p className="mt-3 font-mono text-sm text-teal">{path}</p>
      <button
        type="button"
        onClick={() => void copy()}
        className="mt-4 rounded-md border border-line px-4 py-2 text-sm hover:border-teal/40"
      >
        {copied ? "Copied" : "Copy share link"}
      </button>
    </section>
  );
}

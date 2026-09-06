"use client";

import { useState, useTransition } from "react";

const REASONS = [
  { value: "wrong_fit", label: "Wrong fit" },
  { value: "too_expensive", label: "Too expensive" },
  { value: "too_complex", label: "Too complex" },
  { value: "missing_integration", label: "Missing integration" },
  { value: "other", label: "Other" },
] as const;

export function FeedbackControls({
  resultId,
  toolId,
  category,
}: {
  resultId: string;
  toolId: string;
  category: string;
}) {
  const [pending, startTransition] = useTransition();
  const [done, setDone] = useState<"relevant" | "not_relevant" | null>(null);
  const [reason, setReason] = useState<(typeof REASONS)[number]["value"]>("wrong_fit");

  function send(relevant: boolean) {
    startTransition(async () => {
      await fetch("/api/feedback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          resultId,
          toolId,
          category,
          relevant,
          reason: relevant ? undefined : reason,
        }),
      });
      setDone(relevant ? "relevant" : "not_relevant");
    });
  }

  if (done) {
    return <p className="text-xs text-ink-soft">Thanks — feedback recorded as {done.replaceAll("_", " ")}.</p>;
  }

  return (
    <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-line/80 pt-4">
      <span className="text-xs text-ink-soft">Relevant?</span>
      <button
        type="button"
        disabled={pending}
        onClick={() => send(true)}
        className="rounded-md border border-line px-2 py-1 text-xs hover:border-teal/40"
      >
        Yes
      </button>
      <button
        type="button"
        disabled={pending}
        onClick={() => send(false)}
        className="rounded-md border border-line px-2 py-1 text-xs hover:border-teal/40"
      >
        No
      </button>
      <select
        value={reason}
        onChange={(e) => setReason(e.target.value as (typeof REASONS)[number]["value"])}
        className="rounded-md border border-line bg-paper-elevated px-2 py-1 text-xs"
        aria-label="Not relevant reason"
      >
        {REASONS.map((item) => (
          <option key={item.value} value={item.value}>
            {item.label}
          </option>
        ))}
      </select>
    </div>
  );
}

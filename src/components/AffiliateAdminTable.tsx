"use client";

import { useState, useTransition } from "react";

type Row = {
  productId: string;
  name: string;
  slug: string;
  network?: string;
  catalogStatus?: string;
  effectiveStatus?: string;
  hasTrackingUrl: boolean;
  destinationUrl?: string;
  termsUrl?: string;
  commissionNote?: string;
};

export function AffiliateAdminTable({ rows }: { rows: Row[] }) {
  const [pending, startTransition] = useTransition();
  const [message, setMessage] = useState<string | null>(null);
  const [trackingDrafts, setTrackingDrafts] = useState<Record<string, string>>({});

  function save(productId: string, patch: Record<string, unknown>) {
    startTransition(async () => {
      const res = await fetch("/api/admin/affiliate-override", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, ...patch }),
      });
      const data = await res.json();
      setMessage(res.ok ? `Updated ${productId}` : data.error ?? "Update failed");
      if (res.ok) window.location.reload();
    });
  }

  return (
    <section className="sp-panel mt-6 rounded-2xl p-5">
      <h2 className="font-semibold">Affiliate programs</h2>
      <p className="mt-1 text-sm text-ink-soft">
        Activate tracking URLs or disable monetized CTAs without redeploying. Overrides live in{" "}
        <code>.data/affiliate-overrides.json</code>.
      </p>
      {message ? <p className="mt-2 text-sm text-teal">{message}</p> : null}

      <div className="mt-4 space-y-4">
        {rows.map((row) => (
          <div key={row.productId} className="rounded-xl border border-line p-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <p className="font-medium text-ink">{row.name}</p>
                <p className="text-xs text-ink-soft">
                  {row.network} · catalog {row.catalogStatus} · effective {row.effectiveStatus}
                  {row.hasTrackingUrl ? " · tracking set" : ""}
                </p>
                {row.commissionNote ? <p className="mt-1 text-xs text-ink-soft">{row.commissionNote}</p> : null}
                {row.termsUrl ? (
                  <a href={row.termsUrl} className="text-xs text-teal hover:underline" target="_blank" rel="noreferrer">
                    Terms
                  </a>
                ) : null}
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => save(row.productId, { status: "active", active: true })}
                  className="rounded-md bg-teal px-3 py-1.5 text-xs text-white disabled:opacity-40"
                >
                  Mark active
                </button>
                <button
                  type="button"
                  disabled={pending}
                  onClick={() => save(row.productId, { active: false, status: "none" })}
                  className="rounded-md border border-line px-3 py-1.5 text-xs disabled:opacity-40"
                >
                  Disable CTA monetization
                </button>
              </div>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              <input
                type="url"
                placeholder="https://tracking.example/..."
                value={trackingDrafts[row.productId] ?? ""}
                onChange={(e) =>
                  setTrackingDrafts((prev) => ({ ...prev, [row.productId]: e.target.value }))
                }
                className="min-w-[240px] flex-1 rounded-md border border-line bg-paper-elevated px-2 py-1.5 text-xs"
              />
              <button
                type="button"
                disabled={pending || !trackingDrafts[row.productId]}
                onClick={() =>
                  save(row.productId, {
                    trackingUrl: trackingDrafts[row.productId],
                    status: "active",
                    active: true,
                  })
                }
                className="rounded-md border border-line px-3 py-1.5 text-xs disabled:opacity-40"
              >
                Save tracking URL
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

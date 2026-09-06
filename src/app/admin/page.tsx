import { AffiliateAdminTable } from "@/components/AffiliateAdminTable";
import { AdminLogoutButton } from "@/components/AdminLogoutButton";
import { listAffiliateProgramRows } from "@/lib/affiliate";
import { isAdminAuthConfigured } from "@/lib/admin-auth";
import { listProducts } from "@/lib/catalog";
import { listEvents, listResults, persistenceMode } from "@/lib/storage";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Admin",
  description: "Catalog freshness and analytics overview for StackPilot operators.",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  const products = listProducts();
  const results = await listResults(20);
  const events = await listEvents(50);
  const affiliateRows = await listAffiliateProgramRows();
  const mode = persistenceMode();
  const stale = products.filter((p) => {
    const verified = new Date(p.lastVerifiedAt).getTime();
    const ageDays = (Date.now() - verified) / (1000 * 60 * 60 * 24);
    return ageDays > 40;
  });

  const monetizedPending = affiliateRows.filter((p) => p.effectiveStatus === "pending");

  return (
    <div className="sp-container py-12 md:py-16">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Operator dashboard</h1>
          <p className="mt-2 text-ink-soft">
            Persistence: <code>{mode}</code>
            {!isAdminAuthConfigured() ? " · auth open in non-production (set STACKPILOT_ADMIN_SECRET)" : ""}
          </p>
        </div>
        <AdminLogoutButton />
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-4">
        {[
          ["Active tools", products.length],
          ["Saved results", results.length],
          ["Recent events", events.length],
          ["Pending affiliate", monetizedPending.length],
        ].map(([label, value]) => (
          <div key={label as string} className="sp-panel rounded-xl p-4">
            <p className="text-xs uppercase tracking-[0.14em] text-ink-soft">{label}</p>
            <p className="mt-2 font-mono text-2xl text-teal">{value}</p>
          </div>
        ))}
      </div>

      <AffiliateAdminTable rows={affiliateRows} />

      <section className="sp-panel mt-8 rounded-2xl p-5">
        <h2 className="font-semibold">Freshness queue</h2>
        <p className="mt-1 text-sm text-ink-soft">
          Tier A conversion-critical fields should be reviewed monthly. Showing records older than ~40 days.
        </p>
        <ul className="mt-4 space-y-2 text-sm">
          {stale.length === 0 ? (
            <li className="text-ink-soft">No stale records in current seed.</li>
          ) : (
            stale.map((p) => (
              <li key={p.id}>
                {p.name} · last verified {p.lastVerifiedAt} · affiliate {p.affiliate?.status ?? "none"}
              </li>
            ))
          )}
        </ul>
      </section>

      <section className="sp-panel mt-6 rounded-2xl p-5">
        <h2 className="font-semibold">Recent events</h2>
        <ul className="mt-4 space-y-2 font-mono text-xs text-ink-soft">
          {events.slice(0, 20).map((event) => (
            <li key={event.id}>
              {event.createdAt} · {event.eventName}
              {event.toolId ? ` · ${event.toolId}` : ""}
            </li>
          ))}
          {events.length === 0 ? <li>No events yet.</li> : null}
        </ul>
      </section>
    </div>
  );
}

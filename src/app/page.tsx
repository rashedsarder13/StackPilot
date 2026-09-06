import Link from "next/link";

export default function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="sp-grid-bg pointer-events-none absolute inset-0 opacity-60" />
        <div className="sp-container relative grid gap-10 py-16 md:grid-cols-[1.2fr_0.8fr] md:items-end md:py-24">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-teal">StackPilot</p>
            <h1 className="mt-4 max-w-xl text-4xl font-semibold tracking-tight text-ink md:text-6xl">
              Requirements in. An explainable stack out.
            </h1>
            <p className="mt-5 max-w-lg text-lg text-ink-soft">
              Two guided calculators — one for developer architecture, one for business SaaS — scored for fit,
              cost, and compatibility. Not commission.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/developer-stack"
                className="rounded-md bg-teal px-5 py-3 text-sm font-medium text-white hover:bg-teal-deep"
              >
                Developer Stack Finder
              </Link>
              <Link
                href="/software-stack"
                className="rounded-md border border-line bg-paper-elevated px-5 py-3 text-sm font-medium text-ink hover:border-teal/40"
              >
                Software Stack Calculator
              </Link>
            </div>
          </div>
          <div className="sp-panel rounded-2xl p-5 md:p-6">
            <p className="text-xs uppercase tracking-[0.16em] text-ink-soft">Narrow entry points</p>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link href="/stack/nextjs-saas" className="font-medium text-ink hover:text-teal">
                  Next.js SaaS stack
                </Link>
                <p className="text-ink-soft">Database, auth, hosting, email, monitoring</p>
              </li>
              <li>
                <Link href="/software-stack/agency" className="font-medium text-ink hover:text-teal">
                  Agency software stack
                </Link>
                <p className="text-ink-soft">CRM, projects, email, support within budget</p>
              </li>
              <li>
                <Link href="/software-stack/ecommerce" className="font-medium text-ink hover:text-teal">
                  Ecommerce launch stack
                </Link>
                <p className="text-ink-soft">Store, marketing, analytics, support</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="sp-container grid gap-6 pb-20 md:grid-cols-3">
        {[
          {
            title: "Deterministic scoring",
            body: "Requirement fit, cost, compatibility, ease, maturity and preference — commission excluded.",
          },
          {
            title: "Structured reasons",
            body: "Every pick ships with why-it-fits reasons, caveats and cheaper or stronger alternatives.",
          },
          {
            title: "Transparent monetization",
            body: "Affiliate CTAs are optional and disclosed. Ranking stays independent of payout.",
          },
        ].map((item) => (
          <div key={item.title} className="sp-panel rounded-2xl p-5">
            <h2 className="text-lg font-semibold text-ink">{item.title}</h2>
            <p className="mt-2 text-sm text-ink-soft">{item.body}</p>
          </div>
        ))}
      </section>
    </div>
  );
}

import Link from "next/link";

const links = [
  { href: "/developer-stack", label: "Developer Stack" },
  { href: "/software-stack", label: "Software Stack" },
  { href: "/tools", label: "Tools" },
  { href: "/compare", label: "Compare" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-line/80 bg-paper/80 backdrop-blur-md">
      <div className="sp-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="font-semibold tracking-tight text-ink">
          Stack<span className="text-teal">Pilot</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-ink-soft md:flex">
          {links.map((link) => (
            <Link key={link.href} href={link.href} className="transition hover:text-ink">
              {link.label}
            </Link>
          ))}
        </nav>
        <Link
          href="/developer-stack"
          className="rounded-md bg-teal px-3 py-2 text-sm font-medium text-white transition hover:bg-teal-deep"
        >
          Start calculator
        </Link>
      </div>
    </header>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t border-line bg-paper-elevated/70">
      <div className="sp-container flex flex-col gap-3 py-8 text-sm text-ink-soft md:flex-row md:items-center md:justify-between">
        <p>StackPilot recommends fit first. Affiliate relationships do not change scoring.</p>
        <div className="flex gap-4">
          <Link href="/disclosure" className="hover:text-ink">
            Affiliate disclosure
          </Link>
          <Link href="/admin" className="hover:text-ink">
            Admin
          </Link>
        </div>
      </div>
    </footer>
  );
}

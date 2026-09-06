import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description: "How StackPilot handles affiliate relationships and recommendation scoring.",
};

export default function DisclosurePage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <h1 className="text-3xl font-semibold tracking-tight">Affiliate disclosure</h1>
      <div className="prose mt-6 max-w-2xl space-y-4 text-ink-soft">
        <p>
          Some links on StackPilot are affiliate or referral links. We may earn a commission if you purchase
          through them.
        </p>
        <p>
          Affiliate relationships do not change our recommendation scoring. Commercial eligibility can determine
          whether a call-to-action is monetized, but it does not distort the core recommendation score.
        </p>
        <p>
          Program terms change. We store last-verified dates on commercial fields and recommend verifying vendor
          pricing and terms before purchase.
        </p>
        <p>
          Questions? Use the feedback control on result pages or review partner terms linked from tool profiles
          when available.
        </p>
      </div>
      <Link href="/" className="mt-8 inline-block text-teal hover:underline">
        ← Back home
      </Link>
    </div>
  );
}

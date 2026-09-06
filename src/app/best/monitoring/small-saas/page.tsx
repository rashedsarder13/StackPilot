import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Best monitoring stack for small SaaS",
  description: "A lean observability starting point for early SaaS teams.",
  headline: "Best monitoring stack for small SaaS",
  body: "Most early SaaS teams should instrument errors first, then logs/traces as traffic grows. Avoid buying an enterprise observability suite before you have a clear on-call workflow.",
  factors: [
    "Error monitoring catches user-facing failures quickly",
    "Product analytics is complementary, not a substitute for errors",
    "Ingest pricing becomes the real cost driver",
  ],
  ctaHref: "/developer-stack",
  ctaLabel: "Build monitoring into my stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

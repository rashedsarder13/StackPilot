import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Best transactional email API for startups",
  description: "Pick a transactional email provider for startup deliverability and developer experience.",
  headline: "Best transactional email API for startups",
  body: "Start with a developer-friendly transactional provider. Optimize for deliverability and template workflow first; marketing automation belongs in a separate tool unless you truly need one suite.",
  factors: [
    "Transactional vs marketing product boundaries",
    "DX for templates and webhooks",
    "Volume pricing as you leave the free tier",
  ],
  ctaHref: "/developer-stack",
  ctaLabel: "Get email + full stack picks",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

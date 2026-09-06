import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Small SaaS business software stack",
  description: "Business software stack for early SaaS companies beyond the product itself.",
  headline: "Small SaaS business software stack",
  body: "Your product stack is not your company stack. Early SaaS teams still need CRM/pipeline, support, analytics and lightweight finance tooling sized to seat count and self-serve motion.",
  factors: [
    "Self-serve vs sales-assisted motion",
    "Support channel before enterprise Intercom bills",
    "Keep marketing site tooling separate from app infra",
  ],
  ctaHref: "/software-stack",
  ctaLabel: "Build SaaS company stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Email marketing for small agencies",
  description: "Choose email marketing tools that fit agency budgets and client workflows.",
  headline: "Email marketing for small agencies",
  body: "Agencies need reliable campaigns and light automation without ecommerce-only complexity. Favor tools with clear contact pricing and CRM integrations you already use.",
  factors: [
    "Contact-based pricing vs feature tiers",
    "CRM and form integrations",
    "Client-safe simplicity over deep ecommerce flows",
  ],
  ctaHref: "/software-stack",
  ctaLabel: "Build agency stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

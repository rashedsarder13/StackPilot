import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Ecommerce marketing stack",
  description: "Store, lifecycle email/SMS, analytics and support tools that share customer data.",
  headline: "Ecommerce marketing stack",
  body: "The winning ecommerce stack shares customer and order data across storefront, email/SMS and support. Prioritize native integrations over a pile of disconnected point tools.",
  factors: [
    "Store platform as the system of record",
    "Lifecycle email/SMS tied to purchase events",
    "Helpdesk that understands orders",
  ],
  ctaHref: "/software-stack/ecommerce",
  ctaLabel: "Calculate ecommerce stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

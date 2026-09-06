import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Customer support tools for small ecommerce teams",
  description: "Helpdesk options for small ecommerce support teams.",
  headline: "Support tools for small ecommerce teams",
  body: "Ecommerce support is order-aware. A general helpdesk can work early, but Shopify-native workflows save time once ticket volume and macOS macros become daily work.",
  factors: [
    "Order context inside the inbox",
    "Macros / automation for repeats",
    "Ticket volume pricing surprises",
  ],
  ctaHref: "/software-stack",
  ctaLabel: "Personalize support + stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

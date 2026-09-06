import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Monthly software cost calculator for small business",
  description: "Estimate a small-business software stack against your monthly budget.",
  headline: "Monthly software cost calculator",
  body: "List the jobs you must do this month, set a budget band, then let StackPilot recommend a core stack with cheaper and premium alternatives. Seat assumptions matter as much as list price.",
  factors: [
    "Budget band before brand preference",
    "Core stack first, growth add-ons second",
    "Seat and contact pricing drive real totals",
  ],
  ctaHref: "/software-stack",
  ctaLabel: "Run cost-aware calculator",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

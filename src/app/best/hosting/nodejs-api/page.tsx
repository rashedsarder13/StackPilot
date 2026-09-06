import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Best hosting for Node.js API",
  description: "Choose container or PaaS hosting for a Node.js API with cost and ops trade-offs.",
  headline: "Best hosting for a Node.js API",
  body: "APIs usually want predictable runtimes more than edge SSR. Prefer containers or managed PaaS when you need long-lived processes, background workers, or steadier pricing than bursty serverless functions.",
  factors: [
    "Cold starts matter less for steady APIs than for spiky web apps",
    "Containers help when you outgrow pure serverless constraints",
    "Budget for observability and database separately from compute",
  ],
  ctaHref: "/developer-stack",
  ctaLabel: "Personalize hosting + stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

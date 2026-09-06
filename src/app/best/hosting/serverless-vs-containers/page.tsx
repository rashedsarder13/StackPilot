import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Serverless vs container hosting calculator",
  description: "Decide between serverless and containers using your traffic, team and budget constraints.",
  headline: "Serverless vs containers",
  body: "Serverless wins for Next.js-style apps with preview deploys and bursty traffic. Containers win for long-running workers, custom runtimes, or steadier high utilization. Use the calculator to score hosting against your full stack.",
  factors: [
    "Traffic shape: spiky vs steady",
    "Ops capacity on the team",
    "Framework fit (especially Next.js)",
  ],
  ctaHref: "/developer-stack",
  ctaLabel: "Run hosting decision calculator",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

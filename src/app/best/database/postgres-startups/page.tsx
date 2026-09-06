import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Postgres hosting comparison for startups",
  description: "Compare managed Postgres options for early-stage startups.",
  headline: "Postgres hosting for startups",
  body: "Managed Postgres is the default for most startups. Compare branching, connection limits, free-tier usefulness and how the database integrates with your deployment target — then personalize.",
  factors: [
    "Branching / preview database workflows",
    "Connection pooling on serverless",
    "Bundled auth/storage vs dedicated database",
  ],
  ctaHref: "/compare/neon-vs-supabase",
  ctaLabel: "Compare Neon vs Supabase",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

import { buildIntentPage, intentMetadata } from "@/components/IntentPage";

const spec = {
  title: "Project management software for agencies",
  description: "Pick project management software for client delivery teams.",
  headline: "Project management for agencies",
  body: "Agency delivery needs clear ownership, client-facing status and light documentation — not an enterprise PPM suite on day one. Start simple and upgrade when portfolio reporting becomes painful.",
  factors: [
    "Client delivery visibility",
    "Docs + tasks in one place vs dedicated PM",
    "Seat cost as the team grows",
  ],
  ctaHref: "/software-stack/agency",
  ctaLabel: "Customize agency stack",
};

export const metadata = intentMetadata(spec);
export default buildIntentPage(spec);

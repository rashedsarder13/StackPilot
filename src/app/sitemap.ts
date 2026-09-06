import type { MetadataRoute } from "next";
import { listProducts } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  const staticRoutes = [
    "",
    "/developer-stack",
    "/software-stack",
    "/software-stack/agency",
    "/software-stack/ecommerce",
    "/software-stack/freelancer",
    "/stack/nextjs-saas",
    "/stack/ai-app",
    "/tools",
    "/compare",
    "/disclosure",
    "/best/database/nextjs-saas",
    "/best/database/postgres-startups",
    "/best/auth/b2b-saas",
    "/best/crm/small-agency",
    "/best/hosting/nodejs-api",
    "/best/hosting/serverless-vs-containers",
    "/best/email/transactional-startups",
    "/best/monitoring/small-saas",
    "/best/email-marketing/small-agency",
    "/best/project-management/agencies",
    "/best/ecommerce/marketing-stack",
    "/best/support/small-ecommerce",
    "/best/saas/small-business-stack",
    "/best/cost/small-business",
  ];

  const toolRoutes = listProducts().map((p) => `/tools/${p.slug}`);
  const compareRoutes = [
    "/compare/neon-vs-supabase",
    "/compare/clerk-vs-auth0",
    "/compare/resend-vs-postmark",
    "/compare/hubspot-crm-vs-pipedrive",
    "/compare/asana-vs-notion",
    "/compare/mailchimp-vs-brevo",
  ];

  return [...staticRoutes, ...toolRoutes, ...compareRoutes].map((path) => ({
    url: `${base}${path}`,
    lastModified: new Date("2026-09-06"),
  }));
}

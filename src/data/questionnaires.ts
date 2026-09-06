import type { ProductMode } from "@/lib/types";

export type QuestionOption = {
  value: string;
  label: string;
};

export type Question = {
  id: string;
  prompt: string;
  help?: string;
  type: "single" | "multi";
  options: QuestionOption[];
  optional?: boolean;
};

export type Questionnaire = {
  mode: ProductMode;
  version: string;
  title: string;
  description: string;
  questions: Question[];
};

export const DEVELOPER_QUESTIONNAIRE: Questionnaire = {
  mode: "developer",
  version: "dev-v1",
  title: "Developer Stack Finder",
  description: "Answer a few questions to get an explainable infrastructure stack with cost estimates.",
  questions: [
    {
      id: "project_type",
      prompt: "What are you building?",
      type: "single",
      options: [
        { value: "saas", label: "SaaS product" },
        { value: "api", label: "API / backend service" },
        { value: "ecommerce", label: "Ecommerce" },
        { value: "ai", label: "AI app" },
        { value: "content", label: "Content / marketing site" },
        { value: "internal", label: "Internal tool" },
      ],
    },
    {
      id: "frontend",
      prompt: "Preferred frontend / runtime?",
      type: "single",
      options: [
        { value: "nextjs", label: "Next.js" },
        { value: "react", label: "React SPA" },
        { value: "node", label: "Node.js" },
        { value: "python", label: "Python" },
        { value: "php", label: "PHP" },
        { value: "none", label: "No preference" },
      ],
    },
    {
      id: "scale",
      prompt: "Expected usage in 12 months?",
      type: "single",
      options: [
        { value: "hobby", label: "Hobby / prototype" },
        { value: "lt10k", label: "<10k MAU" },
        { value: "10k_100k", label: "10k–100k MAU" },
        { value: "100k_plus", label: "100k+ MAU" },
        { value: "unknown", label: "Unknown" },
      ],
    },
    {
      id: "team",
      prompt: "Team size / DevOps capacity?",
      type: "single",
      options: [
        { value: "solo", label: "Solo" },
        { value: "2_5", label: "2–5 people" },
        { value: "6_20", label: "6–20 people" },
        { value: "platform", label: "Dedicated platform team" },
      ],
    },
    {
      id: "budget",
      prompt: "Monthly infrastructure budget?",
      type: "single",
      options: [
        { value: "lt50", label: "<$50" },
        { value: "50_200", label: "$50–200" },
        { value: "200_1k", label: "$200–1k" },
        { value: "1k_plus", label: "$1k+" },
      ],
    },
    {
      id: "data_needs",
      prompt: "Primary data needs?",
      type: "single",
      options: [
        { value: "relational", label: "Relational (Postgres/SQL)" },
        { value: "document", label: "Document" },
        { value: "vector", label: "Vector / AI retrieval" },
        { value: "realtime", label: "Realtime" },
        { value: "unsure", label: "Not sure" },
      ],
    },
    {
      id: "deployment",
      prompt: "Deployment preference?",
      type: "single",
      options: [
        { value: "serverless", label: "Serverless" },
        { value: "containers", label: "Containers" },
        { value: "managed_paas", label: "Managed PaaS" },
        { value: "self_hosted", label: "Self-hosted" },
        { value: "none", label: "No preference" },
      ],
    },
    {
      id: "auth_needs",
      prompt: "Need B2B organizations / MFA / SSO?",
      type: "single",
      options: [
        { value: "yes", label: "Yes" },
        { value: "no", label: "No" },
        { value: "later", label: "Later" },
      ],
    },
    {
      id: "regions",
      prompt: "Regions / compliance needs?",
      type: "single",
      optional: true,
      options: [
        { value: "global", label: "Global" },
        { value: "eu", label: "EU preference" },
        { value: "specific", label: "Specific region" },
        { value: "regulated", label: "Regulated requirements" },
      ],
    },
    {
      id: "priorities",
      prompt: "Top priority?",
      type: "single",
      options: [
        { value: "cost", label: "Lowest cost" },
        { value: "speed", label: "Fastest build" },
        { value: "ops", label: "Easiest ops" },
        { value: "control", label: "Maximum control" },
        { value: "scale", label: "Scale readiness" },
      ],
    },
  ],
};

export const BUSINESS_QUESTIONNAIRE: Questionnaire = {
  mode: "business",
  version: "biz-v1",
  title: "Software Stack Calculator",
  description: "Build a budget-aware business software stack for your team and goals.",
  questions: [
    {
      id: "business_type",
      prompt: "Business type?",
      type: "single",
      options: [
        { value: "agency", label: "Digital agency" },
        { value: "saas", label: "SaaS company" },
        { value: "ecommerce", label: "Ecommerce" },
        { value: "freelancer", label: "Freelancer" },
        { value: "consulting", label: "Consulting" },
        { value: "smb", label: "Other SMB" },
      ],
    },
    {
      id: "team_size",
      prompt: "Team size?",
      type: "single",
      options: [
        { value: "1", label: "Just me" },
        { value: "2_5", label: "2–5" },
        { value: "6_20", label: "6–20" },
        { value: "21_100", label: "21–100" },
      ],
    },
    {
      id: "budget",
      prompt: "Monthly software budget?",
      type: "single",
      options: [
        { value: "lt100", label: "<$100" },
        { value: "100_300", label: "$100–300" },
        { value: "300_1k", label: "$300–1k" },
        { value: "1k_plus", label: "$1k+" },
      ],
    },
    {
      id: "goals",
      prompt: "Top jobs to be done?",
      help: "Select all that apply.",
      type: "multi",
      options: [
        { value: "leads", label: "Acquire leads" },
        { value: "sales", label: "Manage sales pipeline" },
        { value: "projects", label: "Manage projects" },
        { value: "support", label: "Support customers" },
        { value: "automation", label: "Automate operations" },
        { value: "analytics", label: "Analyze performance" },
        { value: "finance", label: "Invoice / bookkeep" },
      ],
    },
    {
      id: "sales_motion",
      prompt: "Sales motion?",
      type: "single",
      options: [
        { value: "self_serve", label: "Self-serve" },
        { value: "inbound", label: "Inbound sales" },
        { value: "outbound", label: "Outbound sales" },
        { value: "ecommerce", label: "Ecommerce" },
      ],
    },
    {
      id: "customer_volume",
      prompt: "Customer / order volume?",
      type: "single",
      options: [
        { value: "early", label: "Early" },
        { value: "moderate", label: "Moderate" },
        { value: "high", label: "High" },
        { value: "unknown", label: "Unknown" },
      ],
    },
    {
      id: "automation_need",
      prompt: "Automation need?",
      type: "single",
      options: [
        { value: "low", label: "Low" },
        { value: "medium", label: "Medium" },
        { value: "high", label: "High" },
      ],
    },
    {
      id: "ease_vs_custom",
      prompt: "Ease vs customization?",
      type: "single",
      options: [
        { value: "simple", label: "Keep it simple" },
        { value: "balanced", label: "Balanced" },
        { value: "advanced", label: "Advanced / customizable" },
      ],
    },
    {
      id: "website_need",
      prompt: "Need a website or store?",
      type: "single",
      options: [
        { value: "website", label: "Marketing website" },
        { value: "ecommerce", label: "Ecommerce store" },
        { value: "have_one", label: "Already have one" },
      ],
    },
  ],
};

export function getQuestionnaire(mode: ProductMode): Questionnaire {
  return mode === "developer" ? DEVELOPER_QUESTIONNAIRE : BUSINESS_QUESTIONNAIRE;
}

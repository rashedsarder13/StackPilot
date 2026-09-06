import { getQuestionnaire } from "@/data/questionnaires";
import {
  categoryLabel,
  getCatalogVersion,
  getProductById,
  isMonetized,
  listProducts,
} from "@/lib/catalog";
import type {
  CatalogProduct,
  CategoryRecommendation,
  ProductMode,
  Reason,
  RecommendationResult,
  ScoredRecommendation,
} from "@/lib/types";
import { nanoid } from "nanoid";

export const RULES_VERSION = "rules-v1";

const WEIGHTS = {
  requirement_fit: 0.4,
  cost_efficiency: 0.2,
  compatibility: 0.15,
  ease_of_operation: 0.1,
  maturity: 0.1,
  user_preference: 0.05,
} as const;

type Answers = Record<string, string | string[]>;

type ScoreBreakdown = {
  requirement_fit: number;
  cost_efficiency: number;
  compatibility: number;
  ease_of_operation: number;
  maturity: number;
  user_preference: number;
  bonus: number;
  penalty: number;
};

function asString(value: string | string[] | undefined, fallback = ""): string {
  if (Array.isArray(value)) return value[0] ?? fallback;
  return value ?? fallback;
}

function asArray(value: string | string[] | undefined): string[] {
  if (!value) return [];
  return Array.isArray(value) ? value : [value];
}

function budgetCeiling(mode: ProductMode, budget: string): number {
  if (mode === "developer") {
    if (budget === "lt50") return 50;
    if (budget === "50_200") return 200;
    if (budget === "200_1k") return 1000;
    return 5000;
  }
  if (budget === "lt100") return 100;
  if (budget === "100_300") return 300;
  if (budget === "300_1k") return 1000;
  return 5000;
}

function budgetLabel(mode: ProductMode, budget: string): string {
  const q = getQuestionnaire(mode).questions.find((item) => item.id === "budget");
  return q?.options.find((o) => o.value === budget)?.label ?? budget;
}

function clamp(n: number, min = 0, max = 100) {
  return Math.max(min, Math.min(max, n));
}

function estimatedCost(product: CatalogProduct): number | null {
  if (product.estimatedMonthlyFrom != null) return product.estimatedMonthlyFrom;
  const paid = product.pricingPlans.find((p) => p.monthlyPrice && p.monthlyPrice > 0);
  return paid?.monthlyPrice ?? product.pricingPlans[0]?.monthlyPrice ?? null;
}

function complexityScore(product: CatalogProduct, team: string, priority: string): number {
  let score = 70;
  if (product.setupComplexity === "low") score += 20;
  if (product.setupComplexity === "high") score -= 20;
  if ((team === "solo" || team === "1") && product.setupComplexity === "high") score -= 25;
  if (priority === "ops" || priority === "simple") {
    if (product.setupComplexity === "low") score += 10;
    if (product.setupComplexity === "high") score -= 15;
  }
  if (priority === "control" && product.deploymentModels.includes("self_hosted")) score += 10;
  return clamp(score);
}

function maturityScore(product: CatalogProduct, scale: string, team: string): number {
  const map = { hobby: 40, startup: 70, growth: 85, enterprise: 95 } as const;
  let score = map[product.maturity];
  if ((scale === "hobby" || team === "solo" || team === "1") && product.maturity === "enterprise") {
    score -= 35;
  }
  if ((scale === "100k_plus" || team === "platform" || team === "21_100") && product.maturity === "hobby") {
    score -= 40;
  }
  return clamp(score);
}

function developerCategories(answers: Answers): string[] {
  const cats = ["deployment", "database", "authentication", "email", "observability", "storage", "cicd"];
  const dataNeeds = asString(answers.data_needs);
  if (dataNeeds === "vector" && !cats.includes("database")) cats.push("database");
  return cats;
}

function businessCategories(answers: Answers): { core: string[]; optional: string[] } {
  const businessType = asString(answers.business_type);
  const goals = asArray(answers.goals);
  const websiteNeed = asString(answers.website_need);
  const automationNeed = asString(answers.automation_need);
  const salesMotion = asString(answers.sales_motion);

  const core: string[] = [];
  const optional: string[] = [];

  if (goals.includes("leads") || goals.includes("sales") || ["agency", "saas", "consulting"].includes(businessType)) {
    core.push("crm");
  }
  if (goals.includes("projects") || ["agency", "consulting", "freelancer"].includes(businessType)) {
    core.push("project_management");
  }
  if (goals.includes("leads") || businessType === "ecommerce" || businessType === "agency") {
    core.push("email_marketing");
  }
  if (websiteNeed === "ecommerce" || businessType === "ecommerce" || salesMotion === "ecommerce") {
    core.push("ecommerce");
  } else if (websiteNeed === "website") {
    core.push("website");
  }
  if (goals.includes("support") || businessType === "ecommerce" || businessType === "saas") {
    core.push("support");
  }
  if (goals.includes("finance") || ["freelancer", "agency", "smb"].includes(businessType)) {
    core.push("finance");
  }
  if (goals.includes("analytics")) {
    core.push("analytics");
  } else {
    optional.push("analytics");
  }
  if (automationNeed === "high" || goals.includes("automation")) {
    core.push("automation");
  } else if (automationNeed === "medium") {
    optional.push("automation");
  }

  const unique = (arr: string[]) => [...new Set(arr)];
  return { core: unique(core), optional: unique(optional).filter((c) => !core.includes(c)) };
}

function requirementFit(product: CatalogProduct, mode: ProductMode, answers: Answers, category: string): { score: number; reasons: Reason[] } {
  const reasons: Reason[] = [];
  let score = 55;

  if (mode === "developer") {
    const project = asString(answers.project_type);
    const frontend = asString(answers.frontend);
    const deployment = asString(answers.deployment);
    const dataNeeds = asString(answers.data_needs);
    const authNeeds = asString(answers.auth_needs);

    if (product.targetSegments.includes(project)) {
      score += 15;
      reasons.push({ type: "fit", text: `Strong fit for ${project} projects` });
    }

    if (category === "deployment") {
      if (frontend === "nextjs" && product.features.some((f) => f.key === "nextjs_native" && f.value === true)) {
        score += 25;
        reasons.push({ type: "fit", text: "Native Next.js deployment experience" });
      }
      if (deployment !== "none" && product.deploymentModels.includes(deployment as CatalogProduct["deploymentModels"][number])) {
        score += 15;
        reasons.push({ type: "fit", text: `Matches ${deployment.replaceAll("_", " ")} preference` });
      }
    }

    if (category === "database") {
      if (dataNeeds === "relational") {
        if (product.features.some((f) => f.key === "postgres" && f.value === true)) {
          score += 25;
          reasons.push({ type: "fit", text: "Supports managed relational/Postgres workloads" });
        } else if (product.features.some((f) => f.key === "relational" && f.value === true)) {
          score += 8;
          reasons.push({ type: "fit", text: "Relational database option" });
        }
      }
      if (dataNeeds === "document" && product.features.some((f) => f.key === "document")) {
        score += 25;
        reasons.push({ type: "fit", text: "Document model matches your data needs" });
      }
      if (dataNeeds === "vector" && product.features.some((f) => f.key === "vector")) {
        score += 30;
        reasons.push({ type: "fit", text: "Supports vector / retrieval workloads" });
      }
      if (dataNeeds === "realtime" && product.features.some((f) => f.key === "realtime")) {
        score += 25;
        reasons.push({ type: "fit", text: "Realtime capabilities included" });
      }
      if (dataNeeds === "unsure" && product.features.some((f) => f.key === "postgres")) {
        score += 10;
        reasons.push({ type: "fit", text: "Safe default: managed Postgres" });
      }
      if (product.id === "upstash-redis") {
        score -= 40; // secondary store, not primary DB pick
      }
      if (product.id === "pinecone-vector" && dataNeeds !== "vector" && project !== "ai") {
        score -= 50;
      }
    }

    if (category === "authentication") {
      if (authNeeds === "yes") {
        if (product.features.some((f) => f.key === "organizations" && f.value === true)) {
          score += 20;
          reasons.push({ type: "fit", text: "Supports organizations for B2B auth" });
        }
        if (product.features.some((f) => f.key === "sso" && f.value === true)) {
          score += 10;
          reasons.push({ type: "fit", text: "SSO-ready when you need it" });
        }
        if (product.id === "supabase-auth-product") score -= 15;
      }
      if (authNeeds === "no" && product.id === "auth0-auth") score -= 20;
    }
  } else {
    const businessType = asString(answers.business_type);
    const ease = asString(answers.ease_vs_custom);
    const salesMotion = asString(answers.sales_motion);

    if (product.targetSegments.includes(businessType)) {
      score += 18;
      reasons.push({ type: "fit", text: `Common choice for ${businessType} teams` });
    }
    if (category === "crm") {
      if (product.features.some((f) => f.key === "pipeline" && f.value === true)) {
        score += 18;
        reasons.push({ type: "fit", text: "Pipeline CRM capabilities for leads and deals" });
      }
      if (product.features.some((f) => f.key === "scheduling" && f.value === true) && !product.features.some((f) => f.key === "pipeline")) {
        score -= 40;
      }
    }
    if (category === "email_marketing" && businessType === "ecommerce") {
      if (product.id === "klaviyo-email") {
        score += 35;
        reasons.push({ type: "fit", text: "Built for ecommerce lifecycle marketing" });
      } else if (!product.features.some((f) => f.key === "ecommerce" && f.value === true)) {
        score -= 15;
      }
    }
    if (category === "support" && businessType === "ecommerce") {
      if (product.id === "gorgias-support") {
        score += 30;
        reasons.push({ type: "fit", text: "Ecommerce-native helpdesk workflows" });
      } else if (!product.features.some((f) => f.key === "ecommerce" && f.value === true)) {
        score -= 12;
      }
    }
    if (category === "ecommerce" && (businessType === "ecommerce" || salesMotion === "ecommerce")) {
      score += 15;
    }
    if (ease === "simple" && product.setupComplexity === "low") {
      score += 12;
      reasons.push({ type: "ease", text: "Low setup complexity for lean teams" });
    }
    if (ease === "advanced" && product.setupComplexity !== "low") {
      score += 8;
    }
  }

  if (reasons.length === 0) {
    reasons.push({ type: "fit", text: `Relevant ${categoryLabel(category).toLowerCase()} option for your profile` });
  }

  return { score: clamp(score), reasons };
}

function costEfficiency(product: CatalogProduct, ceiling: number, priority: string): { score: number; reasons: Reason[] } {
  const cost = estimatedCost(product);
  const reasons: Reason[] = [];
  if (cost == null) {
    reasons.push({ type: "budget", text: "Usage-based pricing — estimate depends on volume" });
    return { score: 65, reasons };
  }
  if (cost === 0) {
    reasons.push({ type: "budget", text: "Has a free tier to start" });
    return { score: priority === "cost" ? 100 : 90, reasons };
  }
  const ratio = cost / Math.max(ceiling, 1);
  let score = 90;
  if (ratio > 0.5) score = 55;
  if (ratio > 0.8) score = 35;
  if (ratio > 1.2) score = 15;
  if (cost <= ceiling * 0.25) {
    reasons.push({ type: "budget", text: "Fits comfortably inside the stated budget" });
  } else if (cost <= ceiling) {
    reasons.push({ type: "budget", text: "Within the selected monthly budget band" });
  } else {
    reasons.push({ type: "budget", text: "Above the selected budget — better as a premium alternative" });
  }
  if (priority === "cost" && cost > 0) score -= 5;
  return { score: clamp(score), reasons };
}

function preferenceScore(product: CatalogProduct, answers: Answers, mode: ProductMode): number {
  let score = 50;
  if (mode === "developer") {
    const priority = asString(answers.priorities);
    const frontend = asString(answers.frontend);
    if (priority === "speed" && product.setupComplexity === "low") score += 30;
    if (priority === "ops" && product.setupComplexity === "low") score += 25;
    if (priority === "control" && product.deploymentModels.includes("self_hosted")) score += 30;
    if (priority === "scale" && (product.maturity === "growth" || product.maturity === "enterprise")) score += 25;
    if (frontend === "nextjs" && product.features.some((f) => f.key === "nextjs_native")) score += 20;
  } else {
    const ease = asString(answers.ease_vs_custom);
    if (ease === "simple" && product.setupComplexity === "low") score += 30;
    if (ease === "advanced") score += 10;
  }
  return clamp(score);
}

function hardExclude(product: CatalogProduct, mode: ProductMode, answers: Answers, category: string, ceiling: number): string | null {
  if (product.status !== "active") return "inactive";

  const cost = estimatedCost(product);
  const scale = asString(answers.scale) || asString(answers.customer_volume);
  const team = asString(answers.team) || asString(answers.team_size);

  if (cost != null && cost > ceiling * 1.5 && !(product.maturity === "enterprise" && (scale === "100k_plus" || team === "platform"))) {
    // keep as possible premium alternative via soft scoring, but exclude from primary pool if way over
    if (cost > ceiling * 2.5) return "over_budget";
  }

  if (mode === "developer") {
    const dataNeeds = asString(answers.data_needs);
    const project = asString(answers.project_type);
    if (category === "database" && product.id === "pinecone-vector" && dataNeeds !== "vector" && project !== "ai") {
      return "wrong_data_model";
    }
    if (category === "database" && product.id === "upstash-redis") {
      return "not_primary_db";
    }
    if (asString(answers.regions) === "regulated" && product.maturity === "hobby") {
      return "insufficient_maturity";
    }
  }

  if (mode === "business") {
    const businessType = asString(answers.business_type);
    if (category === "ecommerce" && businessType !== "ecommerce" && asString(answers.website_need) !== "ecommerce" && asString(answers.sales_motion) !== "ecommerce") {
      return "not_needed";
    }
    if (product.id === "klaviyo-email" && businessType !== "ecommerce") {
      return "ecommerce_only";
    }
    if (product.id === "gorgias-support" && businessType !== "ecommerce") {
      return "ecommerce_only";
    }
  }

  return null;
}

function compatibilityAdjustment(
  product: CatalogProduct,
  selected: CatalogProduct[],
): { bonus: number; penalty: number; reasons: Reason[]; caveats: string[] } {
  let bonus = 0;
  let penalty = 0;
  const reasons: Reason[] = [];
  const caveats: string[] = [...product.limitations.slice(0, 1)];

  for (const other of selected) {
    const native = product.integrations.some(
      (i) => i.integratesWith === other.id && i.depth === "native",
    ) || other.integrations.some((i) => i.integratesWith === product.id && i.depth === "native");

    if (native) {
      bonus += 8;
      reasons.push({
        type: "integration",
        text: `Native integration with ${other.name}`,
      });
    }
  }

  // Prefer Supabase auth when Supabase DB is chosen
  if (product.category === "authentication") {
    const hasSupabaseDb = selected.some((p) => p.id === "supabase-db");
    if (hasSupabaseDb && product.id === "supabase-auth-product") {
      bonus += 10;
      reasons.push({ type: "integration", text: "Pairs cleanly with Supabase database and RLS" });
    }
    if (hasSupabaseDb && product.id === "clerk-auth") {
      // still fine, slight soft conflict only if budget is tight - no hard penalty
    }
  }

  if (product.id === "auth0-auth") {
    caveats.push("Can become expensive as MAUs and enterprise features grow");
  }
  if (product.id === "vercel-hosting") {
    caveats.push("Watch serverless execution and bandwidth pricing as traffic grows");
  }

  return { bonus: Math.min(bonus, 15), penalty, reasons, caveats };
}

function scoreProduct(
  product: CatalogProduct,
  mode: ProductMode,
  answers: Answers,
  category: string,
  selected: CatalogProduct[],
  ceiling: number,
): { scored: ScoredRecommendation; breakdown: ScoreBreakdown } | null {
  if (hardExclude(product, mode, answers, category, ceiling)) return null;

  const team = asString(answers.team) || asString(answers.team_size);
  const scale = asString(answers.scale) || asString(answers.customer_volume);
  const priority = asString(answers.priorities) || asString(answers.ease_vs_custom);

  const fit = requirementFit(product, mode, answers, category);
  const cost = costEfficiency(product, ceiling, priority);
  const ease = complexityScore(product, team, priority);
  const maturity = maturityScore(product, scale, team);
  const preference = preferenceScore(product, answers, mode);
  const compatBase = selected.length
    ? 70
    : product.integrations.length
      ? 65
      : 60;
  const adj = compatibilityAdjustment(product, selected);

  const breakdown: ScoreBreakdown = {
    requirement_fit: fit.score,
    cost_efficiency: cost.score,
    compatibility: clamp(compatBase + adj.bonus - adj.penalty),
    ease_of_operation: ease,
    maturity,
    user_preference: preference,
    bonus: adj.bonus,
    penalty: adj.penalty,
  };

  const base =
    WEIGHTS.requirement_fit * breakdown.requirement_fit +
    WEIGHTS.cost_efficiency * breakdown.cost_efficiency +
    WEIGHTS.compatibility * breakdown.compatibility +
    WEIGHTS.ease_of_operation * breakdown.ease_of_operation +
    WEIGHTS.maturity * breakdown.maturity +
    WEIGHTS.user_preference * breakdown.user_preference;

  const finalScore = clamp(Math.round(base + adj.bonus - adj.penalty));

  const reasons = [...fit.reasons, ...cost.reasons, ...adj.reasons].slice(0, 4);
  if (reasons.length < 2) {
    reasons.push({ type: "maturity", text: `${product.maturity}-ready tooling with active ecosystem` });
  }

  return {
    breakdown,
    scored: {
      toolId: product.id,
      category,
      score: finalScore,
      reasons,
      caveats: adj.caveats.slice(0, 2),
      alternatives: [],
      estimatedMonthly: estimatedCost(product),
      monetized: isMonetized(product),
    },
  };
}

function rankCategory(
  category: string,
  mode: ProductMode,
  answers: Answers,
  selected: CatalogProduct[],
  ceiling: number,
): ScoredRecommendation[] {
  const candidates = listProducts({ mode, category });
  const scored = candidates
    .map((product) => scoreProduct(product, mode, answers, category, selected, ceiling))
    .filter((x): x is NonNullable<typeof x> => Boolean(x))
    .sort((a, b) => b.scored.score - a.scored.score);

  // Attach cheaper / alternative ids
  return scored.map((item, index, arr) => ({
    ...item.scored,
    alternatives: arr
      .filter((_, i) => i !== index)
      .slice(0, 2)
      .map((x) => x.scored.toolId),
  }));
}

function buildWhy(mode: ProductMode, answers: Answers, categories: CategoryRecommendation[]): string {
  if (mode === "developer") {
    const project = asString(answers.project_type);
    const priority = asString(answers.priorities);
    const frontend = asString(answers.frontend);
    const picks = categories.map((c) => getProductById(c.primary.toolId)?.name).filter(Boolean).slice(0, 4).join(", ");
    return `For a ${project} project${frontend === "nextjs" ? " on Next.js" : ""}, this stack prioritizes ${priority.replaceAll("_", " ")} while keeping managed services where they reduce ops load. Core picks: ${picks}.`;
  }
  const business = asString(answers.business_type);
  const ease = asString(answers.ease_vs_custom);
  const picks = categories.filter((c) => !c.optional).map((c) => getProductById(c.primary.toolId)?.name).filter(Boolean).slice(0, 4).join(", ");
  return `For a ${business} team that wants a ${ease} setup, the core stack focuses on the jobs you selected first, then optional growth add-ons. Core picks: ${picks}.`;
}

function buildSummary(mode: ProductMode, answers: Answers, categories: CategoryRecommendation[]) {
  const costs = categories.map((c) => c.primary.estimatedMonthly ?? 0);
  const min = costs.reduce((a, b) => a + b, 0);
  const max = categories.reduce((sum, c) => {
    const product = getProductById(c.primary.toolId);
    return sum + (product?.estimatedMonthlyTo ?? c.primary.estimatedMonthly ?? 0);
  }, 0);

  const names = categories
    .filter((c) => !c.optional)
    .map((c) => getProductById(c.primary.toolId)?.name)
    .filter(Boolean)
    .slice(0, 5);

  if (mode === "developer") {
    return {
      audience: `${asString(answers.team)} · ${asString(answers.project_type)}`,
      goal: `Build a ${asString(answers.project_type)} stack`,
      monthlyBudgetLabel: budgetLabel(mode, asString(answers.budget)),
      estimatedSpendMin: min,
      estimatedSpendMax: max,
      oneLiner: names.join(" + "),
    };
  }

  return {
    audience: `${asString(answers.business_type)} · team ${asString(answers.team_size)}`,
    goal: `Operate a ${asString(answers.business_type)} software stack`,
    monthlyBudgetLabel: budgetLabel(mode, asString(answers.budget)),
    estimatedSpendMin: min,
    estimatedSpendMax: max,
    oneLiner: names.join(" + "),
  };
}

export function recommend(mode: ProductMode, answers: Answers): RecommendationResult {
  const questionnaire = getQuestionnaire(mode);
  const ceiling = budgetCeiling(mode, asString(answers.budget));
  const selected: CatalogProduct[] = [];
  const categoryBlocks: CategoryRecommendation[] = [];

  const plan =
    mode === "developer"
      ? { core: developerCategories(answers), optional: [] as string[] }
      : businessCategories(answers);

  for (const category of plan.core) {
    const ranked = rankCategory(category, mode, answers, selected, ceiling);
    if (!ranked.length) continue;
    const primary = ranked[0];
    const product = getProductById(primary.toolId);
    if (product) selected.push(product);
    categoryBlocks.push({
      category,
      label: categoryLabel(category),
      primary,
      alternatives: ranked.slice(1, 3),
      optional: false,
    });
  }

  for (const category of plan.optional) {
    const ranked = rankCategory(category, mode, answers, selected, ceiling);
    if (!ranked.length) continue;
    categoryBlocks.push({
      category,
      label: categoryLabel(category),
      primary: ranked[0],
      alternatives: ranked.slice(1, 3),
      optional: true,
    });
  }

  const risks: string[] = [];
  if (asString(answers.regions) === "regulated") {
    risks.push("Regulated workloads may need vendor BAAs, region pinning and a security review beyond this calculator.");
  }
  if (asString(answers.budget) === "lt50" || asString(answers.budget) === "lt100") {
    risks.push("Low budgets favor free tiers; usage-based costs (egress, emails, seats) can still appear later.");
  }
  for (const block of categoryBlocks) {
    for (const caveat of block.primary.caveats) {
      if (!risks.includes(caveat)) risks.push(caveat);
    }
  }

  const id = nanoid(12);
  return {
    id,
    shareSlug: id,
    mode,
    questionnaireVersion: questionnaire.version,
    profile: answers,
    summary: buildSummary(mode, answers, categoryBlocks),
    categories: categoryBlocks,
    whyThisStack: buildWhy(mode, answers, categoryBlocks),
    risks: risks.slice(0, 5),
    createdAt: new Date().toISOString(),
    catalogVersion: getCatalogVersion(),
    rulesVersion: RULES_VERSION,
  };
}

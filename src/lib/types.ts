export type ProductMode = "developer" | "business";

export type ProductStatus = "active" | "paused" | "discontinued" | "unverified";

export type DeploymentModel =
  | "serverless"
  | "containers"
  | "managed_paas"
  | "self_hosted"
  | "saas";

export type Maturity = "hobby" | "startup" | "growth" | "enterprise";

export type SetupComplexity = "low" | "medium" | "high";

export type IntegrationDepth = "native" | "api" | "zapier";

export interface Vendor {
  id: string;
  name: string;
  slug: string;
  website: string;
  description: string;
  logoUrl?: string;
  status: ProductStatus;
  lastVerifiedAt: string;
}

export interface PricingPlan {
  id: string;
  plan: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  seatPrice: number | null;
  usageMetric?: string;
  currency: string;
  notes?: string;
}

export interface ProductFeature {
  key: string;
  value: boolean | string | number;
  confidence?: number;
  sourceUrl?: string;
}

export interface ProductIntegration {
  integratesWith: string;
  depth: IntegrationDepth;
}

export interface AffiliateProgram {
  id: string;
  network: string;
  status: "active" | "pending" | "rejected" | "none";
  commissionNote?: string;
  cookieWindowNote?: string;
  termsUrl?: string;
  trackingUrl?: string;
  destinationUrl?: string;
  verifiedAt?: string;
}

export interface CatalogProduct {
  id: string;
  vendorId: string;
  name: string;
  slug: string;
  category: string;
  mode: ProductMode | "both";
  targetSegments: string[];
  maturity: Maturity;
  setupComplexity: SetupComplexity;
  deploymentModels: DeploymentModel[];
  description: string;
  strengths: string[];
  limitations: string[];
  features: ProductFeature[];
  pricingPlans: PricingPlan[];
  integrations: ProductIntegration[];
  affiliate?: AffiliateProgram;
  estimatedMonthlyFrom: number | null;
  estimatedMonthlyTo: number | null;
  status: ProductStatus;
  lastVerifiedAt: string;
}

export interface Reason {
  type: "fit" | "budget" | "integration" | "ease" | "maturity" | "preference" | "caveat";
  text: string;
}

export interface ScoredRecommendation {
  toolId: string;
  category: string;
  score: number;
  reasons: Reason[];
  caveats: string[];
  alternatives: string[];
  estimatedMonthly: number | null;
  monetized: boolean;
}

export interface CategoryRecommendation {
  category: string;
  label: string;
  primary: ScoredRecommendation;
  alternatives: ScoredRecommendation[];
  optional?: boolean;
}

export interface RecommendationResult {
  id: string;
  shareSlug: string;
  mode: ProductMode;
  questionnaireVersion: string;
  profile: Record<string, unknown>;
  summary: {
    audience: string;
    goal: string;
    monthlyBudgetLabel: string;
    estimatedSpendMin: number;
    estimatedSpendMax: number;
    oneLiner: string;
  };
  categories: CategoryRecommendation[];
  whyThisStack: string;
  risks: string[];
  createdAt: string;
  catalogVersion: string;
  rulesVersion: string;
}

export interface AnalyticsEvent {
  id: string;
  sessionId?: string;
  eventName: string;
  toolId?: string;
  page?: string;
  referrer?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
}

import { products, vendors, CATALOG_VERSION } from "@/data/catalog";
import type { CatalogProduct, Vendor } from "@/lib/types";

export function getCatalogVersion() {
  return CATALOG_VERSION;
}

export function listProducts(filter?: {
  mode?: "developer" | "business";
  category?: string;
  segment?: string;
}): CatalogProduct[] {
  return products.filter((p) => {
    if (p.status !== "active") return false;
    if (filter?.mode && p.mode !== "both" && p.mode !== filter.mode) return false;
    if (filter?.category && p.category !== filter.category) return false;
    if (filter?.segment && !p.targetSegments.includes(filter.segment)) return false;
    return true;
  });
}

export function getProductById(id: string): CatalogProduct | undefined {
  return products.find((p) => p.id === id);
}

export function getProductBySlug(slug: string): CatalogProduct | undefined {
  return products.find((p) => p.slug === slug || p.id === slug);
}

export function getVendor(vendorId: string): Vendor | undefined {
  return vendors.find((v) => v.id === vendorId);
}

export function listVendors(): Vendor[] {
  return vendors.filter((v) => v.status === "active");
}

export function isMonetized(product: CatalogProduct): boolean {
  return product.affiliate?.status === "active" && Boolean(product.affiliate.trackingUrl || product.affiliate.destinationUrl);
}

export function getOutboundUrl(product: CatalogProduct): string {
  if (product.affiliate?.status === "active" && product.affiliate.trackingUrl) {
    return product.affiliate.trackingUrl;
  }
  return product.affiliate?.destinationUrl || getVendor(product.vendorId)?.website || "#";
}

export const CATEGORY_LABELS: Record<string, string> = {
  deployment: "Deployment / hosting",
  database: "Database",
  authentication: "Authentication",
  email: "Transactional email",
  observability: "Observability",
  storage: "Storage / CDN",
  cicd: "CI/CD",
  crm: "CRM",
  project_management: "Project management",
  email_marketing: "Email marketing",
  website: "Website / CMS",
  ecommerce: "Ecommerce",
  support: "Customer support",
  finance: "Finance",
  automation: "Automation",
  analytics: "Analytics",
};

export function categoryLabel(category: string): string {
  return CATEGORY_LABELS[category] ?? category;
}

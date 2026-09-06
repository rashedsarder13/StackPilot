import { mkdir, readFile, writeFile } from "fs/promises";
import path from "path";
import { products } from "@/data/catalog";
import type { CatalogProduct } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), ".data");
const OVERRIDES_FILE = path.join(DATA_DIR, "affiliate-overrides.json");

export type AffiliateOverride = {
  status?: "active" | "pending" | "rejected" | "none";
  trackingUrl?: string | null;
  destinationUrl?: string | null;
  active?: boolean;
  note?: string;
  updatedAt?: string;
};

export type AffiliateOverrideStore = Record<string, AffiliateOverride>;

async function readOverrides(): Promise<AffiliateOverrideStore> {
  try {
    const raw = await readFile(OVERRIDES_FILE, "utf8");
    return JSON.parse(raw) as AffiliateOverrideStore;
  } catch {
    return {};
  }
}

export async function listAffiliateOverrides(): Promise<AffiliateOverrideStore> {
  return readOverrides();
}

export async function upsertAffiliateOverride(
  productId: string,
  patch: AffiliateOverride,
): Promise<AffiliateOverrideStore> {
  await mkdir(DATA_DIR, { recursive: true });
  const store = await readOverrides();
  store[productId] = {
    ...store[productId],
    ...patch,
    updatedAt: new Date().toISOString(),
  };
  await writeFile(OVERRIDES_FILE, JSON.stringify(store, null, 2), "utf8");
  return store;
}

function applyOverride(product: CatalogProduct, override?: AffiliateOverride): CatalogProduct {
  if (!override || !product.affiliate) return product;
  const active = override.active !== false;
  return {
    ...product,
    affiliate: {
      ...product.affiliate,
      status: !active ? "none" : (override.status ?? product.affiliate.status),
      trackingUrl:
        override.trackingUrl === null
          ? undefined
          : (override.trackingUrl ?? product.affiliate.trackingUrl),
      destinationUrl:
        override.destinationUrl === null
          ? undefined
          : (override.destinationUrl ?? product.affiliate.destinationUrl),
      commissionNote: override.note
        ? `${product.affiliate.commissionNote ?? ""}${product.affiliate.commissionNote ? " · " : ""}${override.note}`
        : product.affiliate.commissionNote,
    },
  };
}

/** Server-controlled affiliate destinations only. */
export async function resolveAffiliateDestination(toolSlugOrId: string): Promise<{
  product: CatalogProduct;
  url: string;
  monetized: boolean;
  linkId: string;
} | null> {
  const base = products.find((p) => p.slug === toolSlugOrId || p.id === toolSlugOrId);
  if (!base || base.status !== "active") return null;

  const overrides = await readOverrides();
  const product = applyOverride(base, overrides[base.id] ?? overrides[base.slug]);
  const affiliate = product.affiliate;
  if (!affiliate) return null;

  if (affiliate.status === "active" && affiliate.trackingUrl) {
    return {
      product,
      url: affiliate.trackingUrl,
      monetized: true,
      linkId: affiliate.id,
    };
  }

  const url = affiliate.destinationUrl;
  if (!url) return null;

  return {
    product,
    url,
    monetized: affiliate.status === "active",
    linkId: affiliate.id,
  };
}

export async function listAffiliateProgramRows() {
  const overrides = await readOverrides();
  return products
    .filter((p) => p.affiliate)
    .map((p) => {
      const override = overrides[p.id] ?? overrides[p.slug];
      const effective = applyOverride(p, override);
      return {
        productId: p.id,
        name: p.name,
        slug: p.slug,
        network: p.affiliate?.network,
        catalogStatus: p.affiliate?.status,
        effectiveStatus: effective.affiliate?.status,
        hasTrackingUrl: Boolean(effective.affiliate?.trackingUrl),
        destinationUrl: effective.affiliate?.destinationUrl,
        termsUrl: p.affiliate?.termsUrl,
        commissionNote: effective.affiliate?.commissionNote,
        override,
      };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

import { upsertAffiliateOverride } from "@/lib/affiliate";
import { z } from "zod";
import { NextResponse } from "next/server";

const schema = z.object({
  productId: z.string().min(1),
  status: z.enum(["active", "pending", "rejected", "none"]).optional(),
  trackingUrl: z.string().url().nullable().optional(),
  destinationUrl: z.string().url().nullable().optional(),
  active: z.boolean().optional(),
  note: z.string().max(500).optional(),
});

export async function POST(request: Request) {
  // MVP: open local admin endpoint. Gate with auth before production.
  const body = await request.json();
  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid override", details: parsed.error.flatten() }, { status: 400 });
  }

  if (parsed.data.trackingUrl) {
    try {
      const host = new URL(parsed.data.trackingUrl).protocol;
      if (host !== "https:" && host !== "http:") {
        return NextResponse.json({ error: "trackingUrl must be http(s)" }, { status: 400 });
      }
    } catch {
      return NextResponse.json({ error: "Invalid trackingUrl" }, { status: 400 });
    }
  }

  const store = await upsertAffiliateOverride(parsed.data.productId, parsed.data);
  return NextResponse.json({ ok: true, overrides: store });
}

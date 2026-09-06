import { resolveAffiliateDestination } from "@/lib/affiliate";
import { trackEvent } from "@/lib/storage";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ tool: string }> };

export async function GET(request: Request, { params }: Params) {
  const { tool } = await params;
  const url = new URL(request.url);
  const resultId = url.searchParams.get("result") ?? undefined;
  const slot = url.searchParams.get("slot") ?? undefined;
  const variant = url.searchParams.get("variant") ?? "primary";

  const destination = await resolveAffiliateDestination(tool);
  if (!destination) {
    return NextResponse.json({ error: "Unknown or inactive tool link" }, { status: 404 });
  }

  await trackEvent("affiliate_click", {
    toolId: destination.product.id,
    page: url.pathname,
    referrer: request.headers.get("referer") ?? undefined,
    metadata: {
      result_id: resultId,
      category: slot,
      variant,
      network: destination.product.affiliate?.network,
      link_id: destination.linkId,
      monetized: destination.monetized,
    },
  });

  return NextResponse.redirect(destination.url, 302);
}

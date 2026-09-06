import { getResult, trackEvent } from "@/lib/storage";
import { NextResponse } from "next/server";

type Params = { params: Promise<{ slug: string }> };

export async function GET(_request: Request, { params }: Params) {
  const { slug } = await params;
  const result = await getResult(slug);
  if (!result) {
    return NextResponse.json({ error: "Result not found" }, { status: 404 });
  }
  await trackEvent("recommendation_view", {
    metadata: { result_id: result.id },
    page: `/result/${slug}`,
  });
  return NextResponse.json(result);
}

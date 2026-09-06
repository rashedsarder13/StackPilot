import { trackEvent } from "@/lib/storage";
import { feedbackSchema } from "@/lib/validation";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  const parsed = feedbackSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid feedback" }, { status: 400 });
  }

  await trackEvent("feedback", {
    toolId: parsed.data.toolId,
    metadata: {
      result_id: parsed.data.resultId,
      category: parsed.data.category,
      relevant: parsed.data.relevant,
      reason: parsed.data.reason,
    },
  });

  return NextResponse.json({ ok: true });
}

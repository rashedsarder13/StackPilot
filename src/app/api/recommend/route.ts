import { recommend } from "@/lib/recommender/engine";
import { saveResult, trackEvent } from "@/lib/storage";
import { recommendInputSchema } from "@/lib/validation";
import { getQuestionnaire } from "@/data/questionnaires";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = recommendInputSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid input", details: parsed.error.flatten() }, { status: 400 });
    }

    const { mode, questionnaireVersion, answers } = parsed.data;
    const questionnaire = getQuestionnaire(mode);
    if (questionnaire.version !== questionnaireVersion) {
      return NextResponse.json({ error: "Unsupported questionnaire version" }, { status: 400 });
    }

    // Basic required-answer check
    for (const question of questionnaire.questions) {
      if (question.optional) continue;
      const value = answers[question.id];
      if (value == null || value === "" || (Array.isArray(value) && value.length === 0)) {
        return NextResponse.json({ error: `Missing answer: ${question.id}` }, { status: 400 });
      }
    }

    const result = recommend(mode, answers);
    await saveResult(result);
    await trackEvent("calculator_complete", {
      metadata: {
        result_id: result.id,
        mode,
        duration: undefined,
        categories_count: result.categories.length,
      },
      page: mode === "developer" ? "/developer-stack" : "/software-stack",
    });

    return NextResponse.json({
      resultId: result.id,
      shareSlug: result.shareSlug,
      summary: result.summary,
      categories: result.categories,
      totalCostRange: {
        min: result.summary.estimatedSpendMin,
        max: result.summary.estimatedSpendMax,
      },
      whyThisStack: result.whyThisStack,
      risks: result.risks,
    });
  } catch {
    return NextResponse.json({ error: "Failed to generate recommendation" }, { status: 500 });
  }
}

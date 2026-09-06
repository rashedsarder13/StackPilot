import { z } from "zod";

export const recommendInputSchema = z.object({
  mode: z.enum(["developer", "business"]),
  questionnaireVersion: z.string().min(1),
  answers: z.record(z.string(), z.union([z.string(), z.array(z.string())])),
});

export const feedbackSchema = z.object({
  resultId: z.string().min(1),
  toolId: z.string().optional(),
  category: z.string().optional(),
  relevant: z.boolean(),
  reason: z.enum(["wrong_fit", "too_expensive", "too_complex", "missing_integration", "other"]).optional(),
});

export type RecommendInput = z.infer<typeof recommendInputSchema>;

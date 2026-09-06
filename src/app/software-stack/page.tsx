import type { Metadata } from "next";
import { CalculatorWizard } from "@/components/CalculatorWizard";
import { BUSINESS_QUESTIONNAIRE } from "@/data/questionnaires";

export const metadata: Metadata = {
  title: "Software Stack Calculator",
  description: "Build a budget-aware business software stack for agencies, ecommerce and freelancers.",
};

export default function SoftwareStackPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Software Stack Calculator</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Pick business tools that fit budget and jobs-to-be-done
        </h1>
        <p className="mt-3 text-ink-soft">{BUSINESS_QUESTIONNAIRE.description}</p>
      </div>
      <CalculatorWizard questionnaire={BUSINESS_QUESTIONNAIRE} />
    </div>
  );
}

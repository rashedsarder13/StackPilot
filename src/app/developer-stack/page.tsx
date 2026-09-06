import type { Metadata } from "next";
import { CalculatorWizard } from "@/components/CalculatorWizard";
import { DEVELOPER_QUESTIONNAIRE } from "@/data/questionnaires";

export const metadata: Metadata = {
  title: "Developer Stack Finder",
  description: "Build a production-ready app stack in a few minutes with explainable recommendations.",
};

export default function DeveloperStackPage() {
  return (
    <div className="sp-container py-12 md:py-16">
      <div className="mb-8 max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.18em] text-teal">Developer Stack Finder</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">
          Choose architecture that matches your constraints
        </h1>
        <p className="mt-3 text-ink-soft">{DEVELOPER_QUESTIONNAIRE.description}</p>
      </div>
      <CalculatorWizard questionnaire={DEVELOPER_QUESTIONNAIRE} />
    </div>
  );
}

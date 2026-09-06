"use client";

import { useMemo, useState, useTransition } from "react";
import type { Questionnaire } from "@/data/questionnaires";
import type { RecommendationResult } from "@/lib/types";
import { useRouter } from "next/navigation";

type Answers = Record<string, string | string[]>;

export function CalculatorWizard({ questionnaire }: { questionnaire: Questionnaire }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [error, setError] = useState<string | null>(null);
  const [pending, startTransition] = useTransition();

  const question = questionnaire.questions[step];
  const progress = ((step + 1) / questionnaire.questions.length) * 100;

  const canContinue = useMemo(() => {
    if (question.optional) return true;
    const value = answers[question.id];
    if (question.type === "multi") return Array.isArray(value) && value.length > 0;
    return typeof value === "string" && value.length > 0;
  }, [answers, question]);

  function setSingle(value: string) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
  }

  function toggleMulti(value: string) {
    setAnswers((prev) => {
      const current = Array.isArray(prev[question.id]) ? [...(prev[question.id] as string[])] : [];
      const next = current.includes(value) ? current.filter((v) => v !== value) : [...current, value];
      return { ...prev, [question.id]: next };
    });
  }

  async function submit() {
    setError(null);
    startTransition(async () => {
      try {
        const res = await fetch("/api/recommend", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            mode: questionnaire.mode,
            questionnaireVersion: questionnaire.version,
            answers,
          }),
        });
        const data = await res.json();
        if (!res.ok) {
          setError(data.error ?? "Could not generate recommendation");
          return;
        }
        router.push(`/result/${data.shareSlug}`);
      } catch {
        setError("Network error — please try again");
      }
    });
  }

  function next() {
    if (step >= questionnaire.questions.length - 1) {
      void submit();
      return;
    }
    setStep((s) => s + 1);
  }

  return (
    <div className="sp-panel rounded-2xl p-6 shadow-sm md:p-8">
      <div className="mb-6">
        <div className="mb-2 flex items-center justify-between text-xs uppercase tracking-[0.14em] text-ink-soft">
          <span>
            Step {step + 1} of {questionnaire.questions.length}
          </span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-1.5 overflow-hidden rounded-full bg-line">
          <div className="h-full rounded-full bg-teal transition-all duration-300" style={{ width: `${progress}%` }} />
        </div>
      </div>

      <h2 className="text-2xl font-semibold tracking-tight text-ink md:text-3xl">{question.prompt}</h2>
      {question.help ? <p className="mt-2 text-sm text-ink-soft">{question.help}</p> : null}

      <div className="mt-6 grid gap-3">
        {question.options.map((option) => {
          const selected =
            question.type === "multi"
              ? Array.isArray(answers[question.id]) && (answers[question.id] as string[]).includes(option.value)
              : answers[question.id] === option.value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => (question.type === "multi" ? toggleMulti(option.value) : setSingle(option.value))}
              className={`rounded-xl border px-4 py-3 text-left transition ${
                selected
                  ? "border-teal bg-teal-soft text-ink"
                  : "border-line bg-paper-elevated hover:border-teal/40"
              }`}
            >
              {option.label}
            </button>
          );
        })}
      </div>

      {error ? <p className="mt-4 text-sm text-[var(--danger)]">{error}</p> : null}

      <div className="mt-8 flex items-center justify-between gap-3">
        <button
          type="button"
          disabled={step === 0 || pending}
          onClick={() => setStep((s) => Math.max(0, s - 1))}
          className="rounded-md border border-line px-4 py-2 text-sm text-ink-soft disabled:opacity-40"
        >
          Back
        </button>
        <button
          type="button"
          disabled={!canContinue || pending}
          onClick={next}
          className="rounded-md bg-teal px-5 py-2.5 text-sm font-medium text-white transition hover:bg-teal-deep disabled:opacity-40"
        >
          {pending ? "Building stack…" : step === questionnaire.questions.length - 1 ? "See my stack" : "Continue"}
        </button>
      </div>
    </div>
  );
}

export type { RecommendationResult };

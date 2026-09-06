import { ResultView } from "@/components/ResultView";
import { getResult, trackEvent } from "@/lib/storage";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const result = await getResult(slug);
  if (!result) return { title: "Result not found" };
  return {
    title: result.summary.oneLiner || "Shared stack result",
    description: result.whyThisStack,
  };
}

export default async function ResultPage({ params }: Props) {
  const { slug } = await params;
  const result = await getResult(slug);
  if (!result) notFound();

  await trackEvent("recommendation_view", {
    metadata: { result_id: result.id },
    page: `/result/${slug}`,
  });

  return (
    <div className="sp-container py-12 md:py-16">
      <div className="mb-6 text-sm">
        <Link href={result.mode === "developer" ? "/developer-stack" : "/software-stack"} className="text-teal hover:underline">
          ← Run calculator again
        </Link>
      </div>
      <ResultView result={result} />
    </div>
  );
}

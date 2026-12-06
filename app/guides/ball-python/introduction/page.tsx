import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";

import ChapterContent from "./ChapterContent";

export const metadata: Metadata = {
  title: "Ball Python Guide: Introduction",
  description: "Start the ScalesWiki Ball Python guide with evidence-informed husbandry principles and the realities of long-term reptile care.",
  alternates: { canonical: "/guides/ball-python/introduction" },
};

export default function IntroductionPage() {
  return (
    <ChapterLayout
      chapter="Chapter 1"
      title="Introduction"
      readingTime="6 minutes"
      guideHref="/guides/ball-python"
      previousHref="/guides/ball-python"
      nextHref="/guides/ball-python/natural-history"
    >
      <ChapterContent />
    </ChapterLayout>
  );
}

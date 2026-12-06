import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";

import ChapterContent from "./ChapterContent";

export const metadata: Metadata = {
  title: "Ball Python Natural History",
  description: "Learn how the Ball Python's native range, habitat, climate, and behavior inform responsible captive husbandry.",
  alternates: { canonical: "/guides/ball-python/natural-history" },
};

export default function NaturalHistoryPage() {
  return (
    <ChapterLayout
      chapter="Chapter 2"
      title="Natural History"
      readingTime="8 minutes"
      guideHref="/guides/ball-python"
      previousHref="/guides/ball-python/introduction"
      nextHref="/guides/ball-python/is-a-ball-python-right-for-you"
    >
      <ChapterContent />
    </ChapterLayout>
  );
}

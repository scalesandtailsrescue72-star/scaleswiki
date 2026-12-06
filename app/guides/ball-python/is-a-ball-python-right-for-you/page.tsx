import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";

import ChapterContent from "./ChapterContent";

export const metadata: Metadata = {
  title: "Is a Ball Python Right for You?",
  description: "Evaluate the time, cost, feeding, space, veterinary access, and long-term responsibility involved in keeping a Ball Python.",
  alternates: { canonical: "/guides/ball-python/is-a-ball-python-right-for-you" },
};

export default function IsABallPythonRightForYouPage() {
  return (
    <ChapterLayout
      chapter="Chapter 3"
      title="Is a Ball Python Right for You?"
      readingTime="10 minutes"
      guideHref="/guides/ball-python"
      previousHref="/guides/ball-python/natural-history"
      nextHref="/guides/ball-python/preparing-before-you-buy"
    >
      <ChapterContent />
    </ChapterLayout>
  );
}

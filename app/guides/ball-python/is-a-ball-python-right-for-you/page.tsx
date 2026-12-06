import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";

import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Is a Ball Python a Good Pet for You?",
  "Decide whether a ball python fits your household, budget, schedule, and long-term plans before you bring one home.",
  "is-a-ball-python-right-for-you",
);

export default function IsABallPythonRightForYouPage() {
  return (
    <ChapterLayout
      chapter="Chapter 3"
      title="Is a Ball Python Right for You?"
      readingTime="10 minutes"
      guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/preparing-before-you-buy", title: "Before-you-buy setup checklist" },
        { href: "/guides/ball-python/selecting-a-healthy-ball-python", title: "Choosing a healthy ball python" },
      ]}
      previousHref="/guides/ball-python/natural-history"
      nextHref="/guides/ball-python/preparing-before-you-buy"
    >
      <ChapterContent />
    </ChapterLayout>
  );
}

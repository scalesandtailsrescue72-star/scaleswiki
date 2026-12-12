import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";

import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Care for Beginners",
  "Start learning what ball pythons need, from basic husbandry to the time, planning, and long-term commitment of keeping a pet snake.",
  "introduction",
);

export default function IntroductionPage() {
  return (
    <ChapterLayout
      chapter="Chapter 1"
      title="Introduction"
      readingTime="6 minutes"
      guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/is-a-ball-python-right-for-you", title: "Is a ball python right for you?" },
        { href: "/guides/ball-python/preparing-before-you-buy", title: "Before-you-buy setup checklist" },
      ]}
      previousHref="/guides/ball-python"
      nextHref="/guides/ball-python/natural-history"
    >
      <ChapterContent />
    </ChapterLayout>
  );
}

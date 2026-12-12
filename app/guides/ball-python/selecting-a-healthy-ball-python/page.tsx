import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "How to Choose a Healthy Ball Python",
  "Learn what to observe when choosing a ball python, what to ask about its care history, and how to prepare for arrival.",
  "selecting-a-healthy-ball-python",
);
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 5" title="Selecting a Healthy Ball Python" readingTime="7 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/quarantine-biosecurity", title: "Quarantine and biosecurity" },
        { href: "/guides/ball-python/health-preventive-care", title: "Health and preventive care" },
      ]} previousHref="/guides/ball-python/preparing-before-you-buy" nextHref="/guides/ball-python/quarantine-biosecurity">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Health & Signs of Illness",
  "Learn what to monitor in your ball python, how to spot changes in health or behavior, and when to contact a reptile veterinarian.",
  "health-preventive-care",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 14" title="Health & Preventive Care" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/quarantine-biosecurity", title: "Quarantine and biosecurity" },
        { href: "/guides/ball-python/common-mistakes-troubleshooting", title: "Common mistakes and troubleshooting" },
      ]} previousHref="/guides/ball-python/handling-behavior" nextHref="/guides/ball-python/common-mistakes-troubleshooting">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

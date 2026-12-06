import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Feeding Guide & Prey Selection",
  "Learn about prey selection, feeding routines, and how to monitor body condition and troubleshoot feeding refusals.",
  "feeding-nutrition",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 12" title="Feeding & Nutrition" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
        { href: "/guides/ball-python/common-mistakes-troubleshooting", title: "Common mistakes and troubleshooting" },
      ]} previousHref="/guides/ball-python/substrate-maintenance" nextHref="/guides/ball-python/handling-behavior">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

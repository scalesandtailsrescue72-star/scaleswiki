import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Care Mistakes & Troubleshooting",
  "Work through common ball python care problems involving enclosure setup, heat, humidity, shedding, and feeding.",
  "common-mistakes-troubleshooting",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 15" title="Common Mistakes & Troubleshooting" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
        { href: "/guides/ball-python/feeding-nutrition", title: "Feeding and prey selection" },
      ]} previousHref="/guides/ball-python/health-preventive-care">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

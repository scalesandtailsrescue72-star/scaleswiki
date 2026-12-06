import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "How to Handle a Ball Python Safely",
  "Learn how to support your ball python during handling, recognize signs of stress, and decide when to leave it undisturbed.",
  "handling-behavior",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 13" title="Handling & Behavior" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/natural-history", title: "Ball python natural history" },
        { href: "/guides/ball-python/enclosure-design", title: "Enclosure setup and design" },
      ]} previousHref="/guides/ball-python/feeding-nutrition" nextHref="/guides/ball-python/health-preventive-care">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

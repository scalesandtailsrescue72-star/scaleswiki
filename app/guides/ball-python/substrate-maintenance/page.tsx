import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Substrate & Enclosure Cleaning",
  "Compare substrate options for ball pythons and learn practical routines for spot cleaning, moisture management, and enclosure maintenance.",
  "substrate-maintenance",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 11" title="Substrate & Enclosure Maintenance" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/humidity-hydration", title: "Humidity and hydration" },
        { href: "/guides/ball-python/quarantine-biosecurity", title: "Quarantine and biosecurity" },
      ]} previousHref="/guides/ball-python/lighting-uvb" nextHref="/guides/ball-python/feeding-nutrition">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

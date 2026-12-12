import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Humidity & Hydration Guide",
  "Learn how to monitor humidity, provide fresh water, and manage moisture and ventilation in a ball python enclosure.",
  "humidity-hydration",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 9" title="Humidity & Hydration" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
        { href: "/guides/ball-python/substrate-maintenance", title: "Substrate and enclosure cleaning" },
      ]} previousHref="/guides/ball-python/heating-temperature" nextHref="/guides/ball-python/lighting-uvb">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

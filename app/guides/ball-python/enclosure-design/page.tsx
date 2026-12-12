import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Enclosure Setup & Design",
  "Plan a ball python enclosure with room to move, secure hides, cover, and the equipment you need to manage heat and humidity.",
  "enclosure-design",
);
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 7" title="Enclosure Design" readingTime="7 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
        { href: "/guides/ball-python/humidity-hydration", title: "Humidity and hydration" },
      ]} previousHref="/guides/ball-python/quarantine-biosecurity" nextHref="/guides/ball-python/heating-temperature">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

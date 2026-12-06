import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Temperature & Heating Guide",
  "Learn how to set up a warm and cool side, control your heat source with a thermostat, and monitor enclosure temperatures.",
  "heating-temperature",
);
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 8" title="Heating & Temperature" readingTime="7 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/enclosure-design", title: "Enclosure setup and design" },
        { href: "/guides/ball-python/humidity-hydration", title: "Humidity and hydration" },
      ]} previousHref="/guides/ball-python/enclosure-design" nextHref="/guides/ball-python/humidity-hydration" >
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

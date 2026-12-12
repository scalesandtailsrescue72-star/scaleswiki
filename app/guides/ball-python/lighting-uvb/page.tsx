import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Do Ball Pythons Need UVB? Lighting Guide",
  "Explore UVB, day and night lighting, and how to provide shade and light safely in a ball python enclosure.",
  "lighting-uvb",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 10" title="Lighting & UVB" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/enclosure-design", title: "Enclosure setup and design" },
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
      ]} previousHref="/guides/ball-python/humidity-hydration" nextHref="/guides/ball-python/substrate-maintenance">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

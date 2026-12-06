import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Enclosure Design | Ball Python Guide", description: "Plan a secure, furnished ball python enclosure with appropriate ventilation and thermal gradient.", alternates: { canonical: "/guides/ball-python/enclosure-design" } };
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 7" title="Enclosure Design" readingTime="7 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/quarantine-biosecurity" nextHref="/guides/ball-python/heating-temperature">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

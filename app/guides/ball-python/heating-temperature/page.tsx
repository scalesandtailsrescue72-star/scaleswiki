import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Heating & Temperature | Ball Python Guide", description: "Understand thermal gradients, thermostats, temperature monitoring and burn prevention.", alternates: { canonical: "/guides/ball-python/heating-temperature" } };
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 8" title="Heating & Temperature" readingTime="7 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/enclosure-design" nextHref="/guides/ball-python/humidity-hydration" >
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

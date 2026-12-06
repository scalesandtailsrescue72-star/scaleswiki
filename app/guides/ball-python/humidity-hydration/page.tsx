import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Humidity & Hydration | Ball Python Guide", description: "Record humidity at snake level on both ends of the enclosure. Check the substrate surface and ventilation before adding water. Keep drinking water available and clean. Never peel retained eye caps; seek veterinary advice for persistent shedding problems.", alternates: { canonical: "/guides/ball-python/humidity-hydration" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 9" title="Humidity & Hydration" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/heating-temperature" nextHref="/guides/ball-python/lighting-uvb">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

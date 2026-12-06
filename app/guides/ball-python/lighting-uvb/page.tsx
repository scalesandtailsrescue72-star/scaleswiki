import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Lighting & UVB | Ball Python Guide", description: "Use a timer for a consistent day/night cycle. Provide shaded retreats and follow lamp-specific distance and mesh guidance. UVB exposure depends on measured output, not wattage alone; avoid excessive exposure and leave darkness overnight.", alternates: { canonical: "/guides/ball-python/lighting-uvb" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 10" title="Lighting & UVB" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/humidity-hydration" nextHref="/guides/ball-python/substrate-maintenance">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

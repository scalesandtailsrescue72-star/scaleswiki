import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Substrate & Enclosure Maintenance | Ball Python Guide", description: "Remove waste promptly, inspect for mold and replace contaminated bedding. Choose untreated materials without fertilizers or pesticides. During quarantine, simple disposable paper bedding can make monitoring easier. Wash and disinfect equipment according to product instructions, rinse as directed and allow it to dry.", alternates: { canonical: "/guides/ball-python/substrate-maintenance" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 11" title="Substrate & Enclosure Maintenance" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/lighting-uvb" nextHref="/guides/ball-python/feeding-nutrition">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

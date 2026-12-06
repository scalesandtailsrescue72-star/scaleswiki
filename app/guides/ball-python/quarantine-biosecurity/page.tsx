import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Quarantine and Biosecurity | Ball Python Guide", description: "Learn how to separate new reptiles, prevent cross-contamination and monitor health during quarantine.", alternates: { canonical: "/guides/ball-python/quarantine-biosecurity" } };
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 6" title="Quarantine and Biosecurity" readingTime="7 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/selecting-a-healthy-ball-python" nextHref="/guides/ball-python/enclosure-design">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Selecting a Healthy Ball Python | Ball Python Guide", description: "Recognize warning signs, evaluate sellers and ask informed questions before acquiring a ball python.", alternates: { canonical: "/guides/ball-python/selecting-a-healthy-ball-python" } };
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 5" title="Selecting a Healthy Ball Python" readingTime="7 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/preparing-before-you-buy" nextHref="/guides/ball-python/quarantine-biosecurity">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

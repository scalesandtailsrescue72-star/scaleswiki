import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Health & Preventive Care | Ball Python Guide", description: "Arrange an initial reptile veterinary examination and discuss routine preventive checks. Record weight, meals, shedding and waste. Open-mouth breathing at rest, severe injury, prolapse or collapse warrant urgent veterinary care. Do not use leftover medication or attempt invasive treatment at home.", alternates: { canonical: "/guides/ball-python/health-preventive-care" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 14" title="Health & Preventive Care" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/handling-behavior" nextHref="/guides/ball-python/common-mistakes-troubleshooting">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

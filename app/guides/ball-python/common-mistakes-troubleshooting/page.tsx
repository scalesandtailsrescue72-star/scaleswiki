import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Common Mistakes & Troubleshooting | Ball Python Guide", description: "When a problem develops, record measured temperatures, humidity, recent meals, weight and equipment changes. Correct immediate hazards first. For nonurgent issues, change one variable at a time and record the response. Persistent appetite changes with weight loss, breathing abnormalities or repeated regurgitation require veterinary assessment.", alternates: { canonical: "/guides/ball-python/common-mistakes-troubleshooting" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 15" title="Common Mistakes & Troubleshooting" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/health-preventive-care">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

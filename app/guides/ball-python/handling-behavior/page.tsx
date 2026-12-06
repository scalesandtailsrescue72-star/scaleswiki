import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Handling & Behavior | Ball Python Guide", description: "Let new arrivals settle and establish feeding before optional handling. Support the body, keep sessions low and secure, and stop when the snake repeatedly tries to escape or becomes defensive. Offer cover, climbing opportunities and exploration within a secure enclosure. Wash hands before and after contact.", alternates: { canonical: "/guides/ball-python/handling-behavior" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 13" title="Handling & Behavior" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/feeding-nutrition" nextHref="/guides/ball-python/health-preventive-care">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

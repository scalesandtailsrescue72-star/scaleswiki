import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Feeding & Nutrition | Ball Python Guide", description: "Use appropriately sized whole prey from a reputable supplier. Thaw frozen prey safely in a refrigerator, warm it before offering with tongs, and discard uneaten prey. Feeding intervals are starting points, not quotas; track weight and body condition. Avoid live prey injuries and unnecessary handling after meals.", alternates: { canonical: "/guides/ball-python/feeding-nutrition" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 12" title="Feeding & Nutrition" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/substrate-maintenance" nextHref="/guides/ball-python/handling-behavior">
      <ChapterContent showGuideNavigation />
 </ChapterLayout>;
}

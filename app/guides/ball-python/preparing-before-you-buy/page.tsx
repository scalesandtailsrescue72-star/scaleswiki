import type { Metadata } from "next";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata: Metadata = { title: "Preparing Before You Buy a Ball Python", description: "Prepare your enclosure, budget, veterinary care and household before bringing a ball python home.", alternates: { canonical: "/guides/ball-python/preparing-before-you-buy" } };
export default function PreparingBeforeYouBuyPage() { return (<ChapterLayout chapter="Chapter 4" title="Preparing Before You Buy" readingTime="7 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/is-a-ball-python-right-for-you" nextHref="/guides/ball-python/selecting-a-healthy-ball-python">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

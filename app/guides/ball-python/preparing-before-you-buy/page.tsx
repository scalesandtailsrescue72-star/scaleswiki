import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Setup Checklist Before You Buy",
  "Plan your ball python’s enclosure, heating, supplies, and first weeks at home with a practical pre-arrival checklist.",
  "preparing-before-you-buy",
);
export default function PreparingBeforeYouBuyPage() { return (<ChapterLayout chapter="Chapter 4" title="Preparing Before You Buy" readingTime="7 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/enclosure-design", title: "Enclosure setup and design" },
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
      ]} previousHref="/guides/ball-python/is-a-ball-python-right-for-you" nextHref="/guides/ball-python/selecting-a-healthy-ball-python">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

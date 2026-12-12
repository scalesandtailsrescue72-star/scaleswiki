import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";
import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Quarantine & Biosecurity",
  "Set up a separate quarantine space for a new ball python and learn how cleaning routines and dedicated equipment reduce cross-contamination.",
  "quarantine-biosecurity",
);
export default function ChapterPage() { return (<ChapterLayout chapter="Chapter 6" title="Quarantine and Biosecurity" readingTime="7 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/substrate-maintenance", title: "Substrate and enclosure cleaning" },
        { href: "/guides/ball-python/health-preventive-care", title: "Health and preventive care" },
      ]} previousHref="/guides/ball-python/selecting-a-healthy-ball-python" nextHref="/guides/ball-python/enclosure-design">
      <ChapterContent showGuideNavigation />
</ChapterLayout>); }

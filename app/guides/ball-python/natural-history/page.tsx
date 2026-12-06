import { ballPythonMetadata } from "../metadata";
import ChapterLayout from "@/app/components/ChapterLayout";

import ChapterContent from "./ChapterContent";

export const metadata = ballPythonMetadata(
  "Ball Python Habitat, Range & Natural Behavior",
  "Learn where ball pythons live in the wild, how they use shelter, and how their natural behavior informs enclosure design and captive care.",
  "natural-history",
);

export default function NaturalHistoryPage() {
  return (
    <ChapterLayout
      chapter="Chapter 2"
      title="Natural History"
      readingTime="8 minutes"
      guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/enclosure-design", title: "Enclosure setup and design" },
        { href: "/guides/ball-python/handling-behavior", title: "Handling and behavior" },
      ]}
      previousHref="/guides/ball-python/introduction"
      nextHref="/guides/ball-python/is-a-ball-python-right-for-you"
    >
      <ChapterContent />
    </ChapterLayout>
  );
}

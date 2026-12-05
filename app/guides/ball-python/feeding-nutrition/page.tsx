import { ballPythonMetadata } from "../metadata";
import Link from "next/link";
import ChapterLayout from "@/app/components/ChapterLayout";
import { Feeding } from "@/app/species/ball-python/components/Feeding";
export const metadata = ballPythonMetadata(
  "Ball Python Feeding Guide & Prey Selection",
  "Learn about prey selection, feeding routines, and how to monitor body condition and troubleshoot feeding refusals.",
  "feeding-nutrition",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 12" title="Feeding & Nutrition" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
        { href: "/guides/ball-python/common-mistakes-troubleshooting", title: "Common mistakes and troubleshooting" },
      ]} previousHref="/guides/ball-python/substrate-maintenance" nextHref="/guides/ball-python/handling-behavior">
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <Feeding />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">Use appropriately sized whole prey from a reputable supplier. Thaw frozen prey safely in a refrigerator, warm it before offering with tongs, and discard uneaten prey. Feeding intervals are starting points, not quotas; track weight and body condition. Avoid live prey injuries and unnecessary handling after meals.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></p>
 </ChapterLayout>;
}

import type { Metadata } from "next";
import Link from "next/link";
import ChapterLayout from "@/app/components/ChapterLayout";
import { Humidity } from "@/app/species/ball-python/components/Humidity";
import { Water } from "@/app/species/ball-python/components/Water";
export const metadata: Metadata = { title: "Humidity & Hydration | Ball Python Guide", description: "Record humidity at snake level on both ends of the enclosure. Check the substrate surface and ventilation before adding water. Keep drinking water available and clean. Never peel retained eye caps; seek veterinary advice for persistent shedding problems.", alternates: { canonical: "/guides/ball-python/humidity-hydration" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 9" title="Humidity & Hydration" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/heating-temperature" nextHref="/guides/ball-python/lighting-uvb">
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <Humidity />
<Water />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">Record humidity at snake level on both ends of the enclosure. Check the substrate surface and ventilation before adding water. Keep drinking water available and clean. Never peel retained eye caps; seek veterinary advice for persistent shedding problems.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></p>
 </ChapterLayout>;
}

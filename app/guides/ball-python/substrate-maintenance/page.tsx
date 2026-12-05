import type { Metadata } from "next";
import Link from "next/link";
import ChapterLayout from "@/app/components/ChapterLayout";
import { Substrate } from "@/app/species/ball-python/components/Substrate";
export const metadata: Metadata = { title: "Substrate & Enclosure Maintenance | Ball Python Guide", description: "Remove waste promptly, inspect for mold and replace contaminated bedding. Choose untreated materials without fertilizers or pesticides. During quarantine, simple disposable paper bedding can make monitoring easier. Wash and disinfect equipment according to product instructions, rinse as directed and allow it to dry.", alternates: { canonical: "/guides/ball-python/substrate-maintenance" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 11" title="Substrate & Enclosure Maintenance" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/lighting-uvb" nextHref="/guides/ball-python/feeding-nutrition">
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <Substrate />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">Remove waste promptly, inspect for mold and replace contaminated bedding. Choose untreated materials without fertilizers or pesticides. During quarantine, simple disposable paper bedding can make monitoring easier. Wash and disinfect equipment according to product instructions, rinse as directed and allow it to dry.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></p>
 </ChapterLayout>;
}

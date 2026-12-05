import type { Metadata } from "next";
import Link from "next/link";
import ChapterLayout from "@/app/components/ChapterLayout";
import { Handling } from "@/app/species/ball-python/components/Handling";
export const metadata: Metadata = { title: "Handling & Behavior | Ball Python Guide", description: "Let new arrivals settle and establish feeding before optional handling. Support the body, keep sessions low and secure, and stop when the snake repeatedly tries to escape or becomes defensive. Offer cover, climbing opportunities and exploration within a secure enclosure. Wash hands before and after contact.", alternates: { canonical: "/guides/ball-python/handling-behavior" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 13" title="Handling & Behavior" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/feeding-nutrition" nextHref="/guides/ball-python/health-preventive-care">
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <Handling />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">Let new arrivals settle and establish feeding before optional handling. Support the body, keep sessions low and secure, and stop when the snake repeatedly tries to escape or becomes defensive. Offer cover, climbing opportunities and exploration within a secure enclosure. Wash hands before and after contact.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></p>
 </ChapterLayout>;
}

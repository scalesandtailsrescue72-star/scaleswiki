import type { Metadata } from "next";
import Link from "next/link";
import ChapterLayout from "@/app/components/ChapterLayout";
import { CommonMistakes } from "@/app/species/ball-python/components/CommonMistakes";
export const metadata: Metadata = { title: "Common Mistakes & Troubleshooting | Ball Python Guide", description: "When a problem develops, record measured temperatures, humidity, recent meals, weight and equipment changes. Correct immediate hazards first. For nonurgent issues, change one variable at a time and record the response. Persistent appetite changes with weight loss, breathing abnormalities or repeated regurgitation require veterinary assessment.", alternates: { canonical: "/guides/ball-python/common-mistakes-troubleshooting" } };
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 15" title="Common Mistakes & Troubleshooting" readingTime="5 minutes" guideHref="/guides/ball-python" previousHref="/guides/ball-python/health-preventive-care">
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <CommonMistakes />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">When a problem develops, record measured temperatures, humidity, recent meals, weight and equipment changes. Correct immediate hazards first. For nonurgent issues, change one variable at a time and record the response. Persistent appetite changes with weight loss, breathing abnormalities or repeated regurgitation require veterinary assessment.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></p>
 </ChapterLayout>;
}

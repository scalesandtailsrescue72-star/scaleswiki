import { ballPythonMetadata } from "../metadata";
import Link from "next/link";
import ChapterLayout from "@/app/components/ChapterLayout";
import { Lighting } from "@/app/species/ball-python/components/Lighting";
export const metadata = ballPythonMetadata(
  "Do Ball Pythons Need UVB? Lighting Guide",
  "Explore UVB, day and night lighting, and how to provide shade and light safely in a ball python enclosure.",
  "lighting-uvb",
);
export default function ChapterPage() {
 return <ChapterLayout chapter="Chapter 10" title="Lighting & UVB" readingTime="5 minutes" guideHref="/guides/ball-python"
      relatedChapters={[
        { href: "/guides/ball-python/enclosure-design", title: "Enclosure setup and design" },
        { href: "/guides/ball-python/heating-temperature", title: "Heating and temperature" },
      ]} previousHref="/guides/ball-python/humidity-hydration" nextHref="/guides/ball-python/substrate-maintenance">
 <p className="text-sm text-gray-400">Educational content — independent veterinary review pending. <Link className="underline" href="/veterinary-review">Review process</Link>.</p>
 <Lighting />
 <h2 className="mt-10 text-3xl font-bold">Practical keeper takeaways</h2>
 <p className="mt-4 text-lg leading-8 text-gray-300">Use a timer for a consistent day/night cycle. Provide shaded retreats and follow lamp-specific distance and mesh guidance. UVB exposure depends on measured output, not wattage alone; avoid excessive exposure and leave darkness overnight.</p>
 <h2 className="mt-10 text-3xl font-bold">Further reading</h2>
 <p className="mt-4 text-gray-300">Divers SJ and Mader DR, editors. <em>Current Therapy in Reptile Medicine and Surgery.</em> Consult a qualified reptile veterinarian for individual care advice.</p>
 <p className="mt-4"><Link className="text-green-300 underline" href="/species/ball-python#references">Guide references</Link> · <Link className="text-green-300 underline" href="/academy/ball-python">Academy knowledge checks</Link> · <Link className="text-green-300 underline" href="/guides/ball-python">All chapters</Link></p>
 </ChapterLayout>;
}

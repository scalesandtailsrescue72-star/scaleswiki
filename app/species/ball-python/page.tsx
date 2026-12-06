import type { Metadata } from "next";
import Link from "next/link";
import { GuideContents } from "@/app/components/ui/GuideContents";
import { GuideDownloadCard } from "@/app/components/ui/GuideDownloadCard";

import { Hero } from "./components/Hero";
import { PublicationHeader } from "@/app/components/ui/PublicationHeader";
import { PublicationCover } from "@/app/components/ui/PublicationCover";
import { QuickFacts } from "./components/QuickFacts";
import { Introduction } from "./components/Introduction";
import { NaturalHistory } from "./components/NaturalHistory";
import { IsItRightForYou } from "./components/IsItRightForYou";
import { Enclosure } from "./components/Enclosure";
import { EnclosureBlueprint } from "./components/EnclosureBlueprint";
import { Heating } from "./components/Heating";
import { Humidity } from "./components/Humidity";
import { Lighting } from "./components/Lighting";
import { Substrate } from "./components/Substrate";
import { Water } from "./components/Water";
import { Feeding } from "./components/Feeding";
import { Handling } from "./components/Handling";
import { Health } from "./components/Health";
import { CommonMistakes } from "./components/CommonMistakes";
import { FAQ } from "./components/FAQ";
import { References } from "./components/References";

const title = "Ball Python Care Guide for Beginners";
const description = "Learn ball python care, from enclosure setup and heating to humidity, feeding, and health. Explore 15 free chapters, printable resources, and Ball Python 101.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/species/ball-python" },
  openGraph: {
    type: "article",
    title: title + " | ScalesWiki",
    description,
    url: "/species/ball-python",
  },
  twitter: { card: "summary", title: title + " | ScalesWiki", description },
};

export default function BallPythonPage() {
  return (
    <main className="min-h-screen bg-[#08120D] text-white">
      <Hero />
      <nav aria-label="Ball python care resources" className="mx-auto flex max-w-5xl flex-wrap gap-x-6 gap-y-3 px-6 py-6 text-sm font-semibold text-green-300 [&_a]:underline [&_a]:underline-offset-4 [&_a:hover]:text-white">
        <Link href="/guides/ball-python">15 free chapters</Link>
        <a href="#guide-downloads">Free Quick-Start PDF and paid guide</a>
        <a href="#adopter-starter-pack">Free adopter starter pack</a>
        <Link href="/academy/ball-python">Free Ball Python 101 course</Link>
      </nav>
      <PublicationCover />
      <PublicationHeader />
      <GuideDownloadCard />
      <section id="adopter-starter-pack" className="mx-auto max-w-5xl scroll-mt-24 px-6 pb-10"><div className="rounded-2xl border border-green-500/30 bg-[#102017] p-6 sm:p-8">
          <p className="text-sm font-semibold uppercase tracking-widest text-green-400">Free printable resource</p>
          <h2 className="mt-2 text-2xl font-bold">Ball Python Adopter Starter Pack</h2>
          <p className="mt-3 leading-7 text-gray-300">Six printable sheets: welcome to ball python ownership, enclosure readiness checklist, first 30 days, feeding and weight record, health and emergency reference, and rescue adoption handoff.</p>
          <a href="/ball-python-adopter-starter-pack.pdf" download="ball-python-adopter-starter-pack.pdf" className="mt-5 inline-flex rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-500 focus-visible:ring-2 focus-visible:ring-green-400">Download free starter pack (PDF)</a>
          <p className="mt-4 text-sm leading-6 text-gray-300">No account or payment required. Free to print and share unchanged. Independent veterinary review pending; this resource does not replace veterinary care.</p>
        </div></section>

      <section className="mx-auto max-w-5xl px-6 pb-10">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <Link href="/guides/ball-python" className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 transition hover:border-green-400/50 hover:bg-green-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-400">Read chapter by chapter</p>
            <h2 className="mt-2 text-xl font-semibold">Ball Python Chapter Library</h2>
            <p className="mt-2 text-sm leading-6 text-gray-300">Use the chaptered edition for focused reading, decisions, and practical keeper takeaways.</p>
            <p className="mt-4 font-semibold text-green-300">Browse chapters →</p>
          </Link>

          <Link href="/shop/ball-python-supplies" className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 transition hover:border-green-400/50 hover:bg-green-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-400">Build the habitat</p>
            <h2 className="mt-2 text-xl font-semibold">Setup & Supplies</h2>
            <p className="mt-2 text-sm leading-6 text-gray-300">Required and recommended enclosure, heating, monitoring, feeding, cleaning, and quarantine supplies.</p>
            <p className="mt-4 font-semibold text-green-300">View checklist →</p>
          </Link>

          <Link href="/academy/ball-python" className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 transition hover:border-green-400/50 hover:bg-green-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-400">Learn step by step</p>
            <h2 className="mt-2 text-xl font-semibold">Ball Python 101</h2>
            <p className="mt-2 text-sm leading-6 text-gray-300">Turn the guide into structured lessons, practical examples, quizzes, progress tracking, and a course certificate.</p>
            <p className="mt-4 font-semibold text-green-300">Start Academy course →</p>
          </Link>

          <Link href="/articles/quarantine-for-new-reptiles" className="rounded-2xl border border-green-500/20 bg-green-500/5 p-6 transition hover:border-green-400/50 hover:bg-green-500/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-400">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-green-400">Before arrival</p>
            <h2 className="mt-2 text-xl font-semibold">Quarantine Guide</h2>
            <p className="mt-2 text-sm leading-6 text-gray-300">Learn how separation, dedicated equipment, observation, and veterinary testing protect new and established reptiles.</p>
            <p className="mt-4 font-semibold text-green-300">Read quarantine article →</p>
          </Link>
        </div>
      </section>

      <QuickFacts />
      <GuideContents
        title="Ball Python Guide"
        sections={[
          { id: "introduction", title: "Introduction" },
          { id: "natural-history", title: "Natural History" },
          { id: "is-it-right-for-you", title: "Is It Right For You?" },
          { id: "enclosure", title: "Enclosure" },
          { id: "heating", title: "Heating" },
          { id: "humidity", title: "Humidity" },
          { id: "lighting", title: "Lighting" },
          { id: "substrate", title: "Substrate" },
          { id: "water", title: "Water" },
          { id: "feeding", title: "Feeding" },
          { id: "handling", title: "Handling" },
          { id: "health", title: "Health" },
          { id: "common-mistakes", title: "Common Mistakes" },
          { id: "faq", title: "FAQ" },
          { id: "references", title: "References" },
        ]}
      />
      <Introduction />
      <NaturalHistory />
      <IsItRightForYou />
      <Enclosure />
      <EnclosureBlueprint />
      <Heating />
      <Humidity />
      <Lighting />
      <Substrate />
      <Water />
      <Feeding />
      <Handling />
      <Health />
      <CommonMistakes />
      <FAQ />
      <References />
    </main>
  );
}

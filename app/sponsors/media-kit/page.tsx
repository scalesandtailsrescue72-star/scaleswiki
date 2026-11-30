import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Sponsorship Media Kit",
  description: "ScalesWiki mission, intended audience, sponsorship opportunities and editorial standards.",
  alternates: { canonical: "/sponsors/media-kit" },
};

export default function MediaKitPage() {
  return <main className="min-h-screen bg-[#08120D] text-white">
    <div className="print:hidden"><Navbar /></div>
    <article className="mx-auto max-w-4xl space-y-8 px-6 py-16 print:bg-white print:text-black">
      <header><p className="font-semibold uppercase tracking-widest text-green-400">ScalesWiki • Partner media kit</p><h1 className="mt-4 text-5xl font-bold">Support better reptile care.</h1><p className="mt-4 text-lg">ScalesWiki is a rescue-rooted educational initiative focused on accessible reptile husbandry, practical keeper resources and transparent independent review.</p></header>
      <section><h2 className="text-2xl font-bold">Who we aim to serve</h2><p className="mt-3">New and experienced reptile keepers, prospective adopters, rescue organizations and educators. Our initial species focus is the ball python. Audience size, traffic and engagement figures are not yet included in this kit; verified metrics will be supplied when available.</p></section>
      <section><h2 className="text-2xl font-bold">Educational channels</h2><p className="mt-3">Species guides, educational articles, the ScalesWiki Academy, printable resources and rescue-focused education. Additional species and resources are planned.</p></section>
      <section><h2 className="text-2xl font-bold">Introductory sponsorship packages</h2><div className="mt-4 space-y-3">
        <p><strong>Community — $25:</strong> directory recognition and business website link.</p>
        <p><strong>Education — $100:</strong> Community benefits plus logo recognition and social acknowledgment.</p>
        <p><strong>Founding — $250:</strong> Education benefits plus featured recognition and educational project sponsorship recognition.</p>
        <p>One-time amounts; placement, duration and deliverables agreed before payment. Custom partnerships and disclosed affiliate arrangements may be discussed separately.</p>
      </div></section>
      <section><h2 className="text-2xl font-bold">Trust and transparency</h2><p className="mt-3">Commercial support never determines husbandry recommendations, veterinary review outcomes or product endorsements. Paid placements are disclosed. We do not guarantee audience reach, conversions or tax deductibility.</p></section>
      <section><h2 className="text-2xl font-bold">Contact</h2><p className="mt-3">ScalesWiki | Scales &amp; Tails Rescue initiative</p><p><a className="underline" href="mailto:partners@scaleswiki.org">partners@scaleswiki.org</a></p><p>https://scaleswiki.org</p><Link className="mt-4 inline-block text-green-400 underline print:hidden" href="/sponsors">View sponsorship opportunities</Link></section>
    </article>
    <div className="print:hidden"><Footer /></div>
  </main>;
}

import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/app/components/Navbar";
import { Footer } from "@/app/components/Footer";

export const metadata: Metadata = {
  title: "Reptile Education Sponsorships",
  description: "Partner with ScalesWiki to support accessible reptile care education and rescue-focused resources through transparent commercial sponsorships.",
  alternates: { canonical: "/sponsors" },
};

const tiers = [
  { name: "Community", price: 25, benefits: ["Sponsor directory listing", "Business website link"] },
  { name: "Education", price: 100, benefits: ["Community benefits", "Logo recognition", "Social media acknowledgment"] },
  { name: "Founding Sponsor", price: 250, benefits: ["Education benefits", "Featured sponsor recognition", "Recognition for supporting an educational project"] },
];

export default function SponsorsPage() {
  return (
    <main className="min-h-screen bg-[#08120D] text-white">
      <Navbar />
      <section className="mx-auto max-w-6xl px-6 py-20 lg:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-green-400">ScalesWiki Sponsorship Program</p>
        <h1 className="mt-5 max-w-4xl text-5xl font-bold tracking-tight sm:text-6xl">Help make responsible reptile care education accessible.</h1>
        <p className="mt-6 max-w-3xl text-lg leading-8 text-gray-300">Partner with a rescue-rooted educational initiative building practical care guides, printable resources and an independent veterinary review program. We welcome reptile equipment manufacturers, specialty retailers and businesses that share our animal welfare mission.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="mailto:partners@scaleswiki.org?subject=ScalesWiki%20sponsorship%20inquiry" className="rounded-xl bg-green-600 px-6 py-4 font-semibold hover:bg-green-500">Discuss sponsorship</a>
          <a href="/sponsors/media-kit" className="rounded-xl border border-green-600 px-6 py-4 font-semibold text-green-300">View media kit</a>
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <h2 className="text-3xl font-bold">Founding sponsorship opportunities</h2>
        <p className="mt-3 text-gray-300">One-time introductory sponsorship amounts. Recognition details, placement and duration are agreed in writing before payment.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {tiers.map(tier => <article key={tier.name} className="flex flex-col rounded-2xl border border-white/10 bg-[#102017] p-7">
            <h3 className="text-2xl font-semibold text-green-300">{tier.name}</h3>
            <p className="mt-4 text-4xl font-bold">${tier.price}</p>
            <p className="mt-2 text-sm text-gray-400">One-time sponsorship</p>
            <ul className="my-6 flex-1 space-y-3 text-gray-300">{tier.benefits.map(benefit => <li key={benefit}>✓ {benefit}</li>)}</ul>
            <a className="rounded-xl bg-green-600 px-5 py-3 text-center font-semibold hover:bg-green-500" href={`mailto:partners@scaleswiki.org?subject=${encodeURIComponent("ScalesWiki " + tier.name + " sponsorship inquiry")}`}>Request details</a>
          </article>)}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <h2 className="text-3xl font-bold">What your support helps build</h2>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {[
            ["Accessible guides", "Practical, accessible husbandry education for reptile keepers."],
            ["Educational resources", "Printable checklists, learning materials and species-specific resources."],
            ["Independent review", "Development of transparent review processes and rescue-focused education."],
          ].map(([title, body]) => <article key={title} className="rounded-2xl border border-white/10 bg-[#102017] p-6"><h3 className="text-xl font-semibold text-green-300">{title}</h3><p className="mt-3 text-gray-300">{body}</p></article>)}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-6 py-12 lg:px-8">
        <div className="rounded-2xl border border-green-500/30 bg-[#102017] p-8">
          <h2 className="text-3xl font-bold">Editorial independence comes first</h2>
          <p className="mt-4 leading-7 text-gray-300">Sponsorship does not purchase product endorsements, favorable reviews, veterinary approval or influence over care recommendations. Paid recognition is clearly identified. We retain the right to decline partnerships that conflict with animal welfare. Sponsorship is separate from our Founders Tree and veterinary reviewer programs.</p>
          <Link href="/veterinary-review" className="mt-4 inline-block text-green-300 underline">Explore our review standards</Link>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-16 text-center">
        <h2 className="text-3xl font-bold">Start a partnership conversation</h2>
        <p className="mt-4 text-gray-300">Tell us about your business, your goals and the educational projects you would like to support. Audience metrics are shared when verified; we do not promise sales, impressions or tax deductibility.</p>
        <Link href="/support" className="mt-6 inline-block rounded-xl bg-green-600 px-6 py-4 font-semibold">Contact ScalesWiki</Link>
      </section>
      <Footer />
    </main>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { Footer } from "@/app/components/Footer";
import { Navbar } from "@/app/components/Navbar";

export const metadata: Metadata = {
  title: "Thank You | Founders Tree",
  description: "Thank you for supporting ScalesWiki's educational mission.",
  robots: { index: false, follow: false },
};

export default function FoundersTreeThankYouPage() {
  return (
    <main className="min-h-screen bg-[#08120D] text-white">
      <Navbar />
      <section className="mx-auto max-w-3xl px-6 py-24 text-center lg:px-8">
        <div className="text-6xl" aria-hidden="true">
          🌳
        </div>
        <p className="mt-6 text-sm font-semibold uppercase tracking-[0.3em] text-green-400">
          Welcome to the Founders Tree
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Thank you for helping ScalesWiki grow.
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-gray-300">
          Your one-time support helps expand accessible reptile care guides,
          independent review, and rescue-focused education. We will use the
          email and optional display name from checkout for your Founders Tree
          recognition and supporter updates.
        </p>
        <div className="mx-auto mt-10 max-w-2xl rounded-2xl border border-green-500/20 bg-[#102017] p-6 text-left">
          <h2 className="text-xl font-semibold text-green-300">What happens next</h2>
          <ul className="mt-4 space-y-3 text-gray-300">
            <li>✓ Your payment is recorded securely through Stripe.</li>
            <li>✓ Your Founders Tree recognition will be added during the next update.</li>
            <li>✓ Core husbandry education remains freely accessible.</li>
          </ul>
        </div>
        <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/founders-tree"
            className="rounded-xl border border-green-600 px-6 py-3 font-semibold text-green-300 transition hover:bg-green-950/50"
          >
            Return to the Founders Tree
          </Link>
          <Link
            href="/"
            className="rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-500"
          >
            Explore ScalesWiki
          </Link>
        </div>
      </section>
      <Footer />
    </main>
  );
}

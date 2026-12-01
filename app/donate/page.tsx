import type { Metadata } from "next";
import { Footer } from "@/app/components/Footer";
import { Navbar } from "@/app/components/Navbar";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support free reptile care education and rescue-focused resources from ScalesWiki.",
  alternates: { canonical: "/donate" },
};

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string }>;
}) {
  const { checkout } = await searchParams;

  return (
    <main className="min-h-screen bg-[#08120D] text-white">
      <Navbar />
      <section className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Support Scales &amp; Tails Rescue
        </h1>
        <p className="mt-5 text-lg leading-8 text-gray-300">
          Your donation helps ScalesWiki keep reptile care guides freely available and
          develop practical education for keepers, adopters, and rescues.
        </p>
        {checkout === "returned" ? (
          <p role="status" className="mt-6 rounded-xl bg-green-950 p-4 text-green-100">
            Thank you for supporting our work. You have returned from Stripe Checkout.
          </p>
        ) : (
          <form action="/api/donation-checkout" method="post" className="mt-8 rounded-2xl border border-white/15 bg-[#102017] p-6 sm:p-8">
            {checkout === "unavailable" && (
              <p role="alert" className="mb-5 text-amber-200">
                We couldn’t open Stripe Checkout. Please try again in a moment.
              </p>
            )}
            {checkout === "amount" && (
              <p role="alert" className="mb-5 text-amber-200">
                Enter an amount between $1 and $1,000.
              </p>
            )}
            <label htmlFor="amount" className="block font-semibold">One-time donation amount (USD)</label>
            <input
              id="amount"
              name="amount"
              type="number"
              inputMode="decimal"
              min="1"
              max="1000"
              step="0.01"
              defaultValue="25"
              required
              className="mt-2 w-full rounded-lg border border-white/30 bg-[#08120D] px-4 py-3 text-white"
            />
            <button type="submit" className="mt-5 w-full rounded-xl bg-green-500 px-6 py-3 font-semibold text-[#08120D] hover:bg-green-400">
              Continue to Stripe
            </button>
          </form>
        )}
      </section>
      <Footer />
    </main>
  );
}

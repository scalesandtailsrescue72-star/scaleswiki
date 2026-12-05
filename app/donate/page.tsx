import { RevenueEvent } from "../components/RevenueEvent";
import { verifyRevenue } from "../lib/verifyRevenue";
import type { Metadata } from "next";
import { Footer } from "@/app/components/Footer";
import { Navbar } from "@/app/components/Navbar";

export const metadata: Metadata = {
  title: "Donate",
  description: "Support free reptile care education and rescue-focused resources from ScalesWiki.",
  alternates: { canonical: "/donate" },
};

async function getDonationStatus(sessionId: string | undefined) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeKey || !sessionId || !/^cs_(live|test)_[A-Za-z0-9]{1,200}$/.test(sessionId)) {
    return "unverified";
  }

  try {
    const response = await fetch(
      `https://api.stripe.com/v1/checkout/sessions/${sessionId}`,
      {
        headers: { Authorization: `Bearer ${stripeKey}` },
        cache: "no-store",
        signal: AbortSignal.timeout(10_000),
      },
    );
    if (!response.ok) return "unverified";

    const session = await response.json();
    if (session.metadata?.purpose !== "donation" || session.mode !== "payment") {
      return "unverified";
    }
    if (session.status === "complete") {
      return session.payment_status === "paid" ? "paid" : "pending";
    }
    return "incomplete";
  } catch {
    return "unverified";
  }
}

const donationMessages = {
  paid: "Thank you! Stripe confirmed your donation.",
  pending: "Stripe is still processing your donation. Please don’t submit another payment while it’s pending.",
  incomplete: "Stripe shows this checkout is incomplete.",
  unverified: "We couldn’t confirm this donation. If you already submitted a payment, check your email for a Stripe receipt or contact us before trying again.",
};

export default async function DonatePage({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; session_id?: string }>;
}) {
  const { checkout, session_id } = await searchParams;
  const status = checkout === "returned" ? await getDonationStatus(session_id) : null;

  const revenue = status === "paid" ? await verifyRevenue(session_id, "donation") : null;
  return (
    <main className="min-h-screen bg-[#08120D] text-white">
      <RevenueEvent revenue={revenue} />
      <Navbar />
      <section className="mx-auto max-w-2xl px-6 py-16 sm:py-24">
        <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
          Support Scales &amp; Tails Rescue
        </h1>
        <p className="mt-5 text-lg leading-8 text-gray-300">
          Your donation helps ScalesWiki keep reptile care guides freely available and
          develop practical education for keepers, adopters, and rescues.
        </p>
        {status ? (
          <div className="mt-6 rounded-xl border border-white/15 bg-[#102017] p-5">
            <p role="status" className={status === "paid" ? "text-green-100" : "text-amber-200"}>
              {donationMessages[status]}
            </p>
            {(status === "unverified" || status === "pending") && (
              <a href="/support" className="mt-3 inline-block text-green-300 underline">Contact ScalesWiki support</a>
            )}
          </div>
        ) : (
          <form action="/api/donation-checkout" method="post" className="mt-8 rounded-2xl border border-white/15 bg-[#102017] p-6 sm:p-8">
            {checkout === "canceled" && (
              <p role="status" className="mb-5 text-amber-200">
                You left Stripe Checkout before finishing. You can start a new donation below.
              </p>
            )}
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

"use client";

import { useState } from "react";

type SupportTier = "founders-seed" | "founders-branch" | "founders-canopy";

type SupportCheckoutButtonProps = {
  tier: SupportTier;
  label: string;
};

export function SupportCheckoutButton({
  tier,
  label,
}: SupportCheckoutButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function startCheckout() {
    if (loading) return;

    setLoading(true);
    setError("");

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);

    try {
      const response = await fetch("/api/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ product: tier }),
        signal: controller.signal,
      });
      const data = (await response.json()) as { url?: string; error?: string };

      if (!response.ok) {
        throw new Error(
          data.error ||
            `Checkout could not be created. Server returned ${response.status}.`
        );
      }

      if (!data.url) {
        throw new Error("Stripe did not return a checkout URL.");
      }

      window.location.assign(data.url);
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        setError("Stripe checkout is taking too long. Please try again.");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Something went wrong starting checkout.");
      }

      setLoading(false);
    } finally {
      clearTimeout(timeout);
    }
  }

  return (
    <div className="mt-8">
      <button
        type="button"
        onClick={startCheckout}
        disabled={loading}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-green-300 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? "Connecting to Stripe..." : label}
      </button>
      {error && (
        <div
          role="alert"
          className="mt-3 rounded-lg border border-red-800 bg-red-950/40 p-3 text-left text-sm text-red-200"
        >
          <p>{error}</p>
          <button
            type="button"
            onClick={startCheckout}
            className="mt-2 font-semibold text-red-100 underline underline-offset-2"
          >
            Try again
          </button>
        </div>
      )}
    </div>
  );
}

import { NextResponse } from "next/server";

const donationPage = "https://scaleswiki.org/donate";
const stripeCheckoutEndpoint = "https://api.stripe.com/v1/checkout/sessions";

export async function POST(request: Request) {
  try {
    const form = await request.formData();
    const amount = form.get("amount");
    if (typeof amount !== "string" || !/^\d{1,4}(\.\d{1,2})?$/.test(amount)) {
      return NextResponse.redirect(`${donationPage}?checkout=amount`, 303);
    }

    const cents = Math.round(Number(amount) * 100);
    if (cents < 100 || cents > 100_000) {
      return NextResponse.redirect(`${donationPage}?checkout=amount`, 303);
    }

    const stripeKey = process.env.STRIPE_SECRET_KEY;
    if (!stripeKey) {
      return NextResponse.redirect(`${donationPage}?checkout=unavailable`, 303);
    }

    const body = new URLSearchParams({
      mode: "payment",
      success_url: `${donationPage}?checkout=returned&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${donationPage}?checkout=canceled`,
      "line_items[0][quantity]": "1",
      "line_items[0][price_data][currency]": "usd",
      "line_items[0][price_data][unit_amount]": String(cents),
      "line_items[0][price_data][product_data][name]": "Scales & Tails Rescue donation",
      "metadata[purpose]": "donation",
      "payment_intent_data[metadata][purpose]": "donation",
    });

    const response = await fetch(stripeCheckoutEndpoint, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${stripeKey}`,
        "Content-Type": "application/x-www-form-urlencoded",
      },
      body,
      signal: AbortSignal.timeout(10_000),
      cache: "no-store",
    });
    if (response.ok) {
      const session = await response.json();
      if (typeof session.url === "string" && session.url.startsWith("https://checkout.stripe.com/")) {
        return NextResponse.redirect(session.url, 303);
      }
    }

    console.error("[DonationCheckout] Stripe did not return a checkout URL", response.status);
  } catch (error) {
    console.error("[DonationCheckout] Checkout request failed", error instanceof Error ? error.name : "UnknownError");
  }
  return NextResponse.redirect(`${donationPage}?checkout=unavailable`, 303);
}

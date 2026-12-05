import "server-only";

export type VerifiedRevenue = { transaction_id: string; value: number; currency: string; kind: "purchase" | "donation" };

export async function verifyRevenue(sessionId: string | undefined, kind: VerifiedRevenue["kind"]): Promise<VerifiedRevenue | null> {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key || !sessionId || !/^cs_live_[A-Za-z0-9]{1,200}$/.test(sessionId)) return null;
  try {
    const url = new URL("https://api.stripe.com/v1/checkout/sessions/" + encodeURIComponent(sessionId));
    if (kind === "purchase") url.searchParams.append("expand[]", "line_items.data.price");
    const response = await fetch(url, { headers: { Authorization: "Bearer " + key }, cache: "no-store", signal: AbortSignal.timeout(5000) });
    if (!response.ok) return null;
    const s = await response.json();
    if (s.livemode !== true || s.mode !== "payment" || s.status !== "complete" || s.payment_status !== "paid" || s.currency !== "usd" || !Number.isSafeInteger(s.amount_total) || s.amount_total <= 0 || s.metadata?.test === "true" || typeof s.created !== "number" || s.created < 1796486400) return null;
    if (kind === "purchase" && s.line_items?.data?.[0]?.price?.id !== "price_1U57UCAC7CAaOpm0V7eHznN7") return null;
    if (kind === "donation" && s.metadata?.purpose !== "donation") return null;
    const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(sessionId));
    const transaction_id = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, "0")).join("");
    return { transaction_id, value: s.amount_total / 100, currency: "USD", kind };
  } catch { return null; }
}

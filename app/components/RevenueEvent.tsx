"use client";
import { useEffect } from "react";
import type { VerifiedRevenue } from "../lib/verifyRevenue";

export function RevenueEvent({ revenue }: { revenue: VerifiedRevenue | null }) {
  useEffect(() => {
    if (!revenue) return;
    function send() {
      try {
        if (!revenue || localStorage.getItem("scaleswiki-analytics-consent") !== "yes") return;
        const w = window as unknown as Record<string, unknown>;
        if (typeof w.gtag !== "function" || w["ga-disable-G-C11FXEXTX9"]) return;
        const key = "scaleswiki-revenue-" + revenue.transaction_id;
        if (localStorage.getItem(key)) return;
        const params = { transaction_id: revenue.transaction_id, value: revenue.value, currency: revenue.currency, page_location: location.origin + location.pathname, page_referrer: "", ...(revenue.kind === "purchase" ? { items: [{ item_id: "ball_python_101", item_name: "Ball Python 101", quantity: 1, price: revenue.value }] } : {}) };
        w.gtag("event", revenue.kind, params);
        localStorage.setItem(key, "1");
      } catch {}
    }
    send();
    const timer = setInterval(send, 1000);
    return () => clearInterval(timer);
  }, [revenue]);
  return null;
}

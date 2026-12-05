export function trackEngagement(event: "free_guide_click" | "newsletter_signup" | "academy_first_lesson_view" | "begin_checkout", params: Record<string, unknown> = {}) {
  try {
    if (localStorage.getItem("scaleswiki-analytics-consent") !== "yes") return;
    const w = window as unknown as Record<string, unknown>;
    if (typeof w.gtag !== "function" || w["ga-disable-G-C11FXEXTX9"]) return;
    w.gtag("event", event, { ...params, page_location: location.origin + location.pathname, page_referrer: document.referrer ? new URL(document.referrer).origin : "" });
  } catch {
    // Analytics must never interrupt website actions.
  }
}

"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { trackEngagement } from "../lib/analytics";

const ID = "G-C11FXEXTX9";
const KEY = "scaleswiki-analytics-consent";

export function AnalyticsConsent() {
  const pathname = usePathname();
  const [choice, setChoice] = useState<string | null>(null);
  const [ready, setReady] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try { setChoice(localStorage.getItem(KEY)); } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (choice !== "yes") return;
    const w = window as unknown as Record<string, unknown>;
    w["ga-disable-" + ID] = false;
    if (document.getElementById("scaleswiki-ga")) {
      if (typeof w.gtag === "function") w.gtag("consent", "update", { analytics_storage: "granted" });
      return;
    }
    const queue = (w.dataLayer ||= []) as unknown[];
    function gtag(..._args: unknown[]) { queue.push(arguments); }
    w.gtag = gtag;
    gtag("consent", "default", { analytics_storage: "granted", ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" });
    gtag("js", new Date());
    gtag("config", ID, { allow_google_signals: false, allow_ad_personalization_signals: false, page_location: location.origin + location.pathname, page_referrer: document.referrer ? new URL(document.referrer).origin : "" });
    const script = document.createElement("script");
    script.id = "scaleswiki-ga";
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + ID;
    document.head.appendChild(script);
  }, [choice]);

  useEffect(() => {
    if (choice !== "yes") return;
    function onClick(event: MouseEvent) {
      const anchor = event.target instanceof Element ? event.target.closest("a[href]") : null;
      if (!(anchor instanceof HTMLAnchorElement)) return;
      const url = new URL(anchor.href);
      if (url.origin !== location.origin) return;
      const resource = url.pathname === "/api/download-free-guide" ? "ball_python_quick_start" : url.pathname === "/ball-python-adopter-starter-pack.pdf" ? "ball_python_adopter_pack" : null;
      if (resource) trackEngagement("free_guide_click", { resource });
    }
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, [choice]);

  useEffect(() => {
    if (choice !== "yes" || pathname !== "/academy/ball-python/lessons/1") return;
    try {
      if (sessionStorage.getItem("scaleswiki-first-lesson-view")) return;
      trackEngagement("academy_first_lesson_view", { course: "ball_python" });
      sessionStorage.setItem("scaleswiki-first-lesson-view", "1");
    } catch {}
  }, [choice, pathname]);

  function choose(value: string) {
    try { localStorage.setItem(KEY, value); } catch {}
    if (value === "no") {
      const w = window as unknown as Record<string, unknown>;
      w["ga-disable-" + ID] = true;
      if (typeof w.gtag === "function") w.gtag("consent", "update", { analytics_storage: "denied" });
      for (const cookie of document.cookie.split(";")) {
        const name = cookie.split("=")[0].trim();
        if (name === "_ga" || name.startsWith("_ga_")) {
          document.cookie = name + "=; Max-Age=0; path=/";
          document.cookie = name + "=; Max-Age=0; path=/; domain=" + location.hostname;
        }
      }
    }
    setChoice(value);
    setOpen(false);
  }

  if (!ready) return null;
  return (
    <aside aria-label="Analytics preferences" className="fixed bottom-3 left-3 z-50 max-w-[calc(100vw-1.5rem)]">
      {choice === null || open ? (
        <div className="w-80 max-w-full rounded-xl border border-green-700 bg-[#102017] p-4 text-sm text-white shadow-lg">
          <p className="font-semibold">Optional website analytics</p>
          <p className="mt-2 leading-5">With your permission, Google Analytics uses cookies to measure visits and help improve ScalesWiki. Advertising personalization is disabled. You can change your choice at any time.</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <button type="button" onClick={() => choose("yes")} className="rounded-md bg-green-700 px-3 py-2 font-semibold text-white">Allow analytics</button>
            <button type="button" onClick={() => choose("no")} className="rounded-md border border-gray-400 px-3 py-2 font-semibold text-white">Decline</button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="rounded-md border border-green-700 bg-[#102017] px-2 py-1 text-xs text-white">Analytics preferences</button>
      )}
    </aside>
  );
}

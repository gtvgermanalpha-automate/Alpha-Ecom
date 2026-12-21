"use client";

import * as React from "react";

/**
 * Consent-gated Google Analytics. Renders nothing at all until a GA4
 * measurement ID is set under Site settings in the CMS. With one set, a small
 * consent bar asks first; GA (and so its cookies) only loads for visitors who
 * press Accept, and either choice is remembered on the device.
 */
const KEY = "alpha-consent";

function loadGa(id: string) {
  if (document.getElementById("ga4-src")) return;
  const w = window as unknown as { dataLayer?: unknown[]; gtag?: (...args: unknown[]) => void };
  w.dataLayer = w.dataLayer ?? [];
  // gtag() must push `arguments` (an array breaks GA's consumer), so no arrow spread here.
  w.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    w.dataLayer!.push(arguments);
  };
  w.gtag("js", new Date());
  w.gtag("config", id);
  const s = document.createElement("script");
  s.id = "ga4-src";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function Analytics({ gaId }: { gaId: string }) {
  const id = gaId.trim();
  const [choice, setChoice] = React.useState<string | null>("pending");

  React.useEffect(() => {
    if (!id) return;
    let stored: string | null = null;
    try {
      stored = window.localStorage.getItem(KEY);
    } catch {
      /* storage blocked: ask each visit, remember for this one in memory */
    }
    setChoice(stored);
    if (stored === "granted") loadGa(id);
  }, [id]);

  if (!id || choice !== null) return null;

  const decide = (granted: boolean) => {
    try {
      window.localStorage.setItem(KEY, granted ? "granted" : "denied");
    } catch {
      /* fine — the choice just won't persist */
    }
    setChoice(granted ? "granted" : "denied");
    if (granted) loadGa(id);
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md rounded-2xl bg-petrol-900 p-5 text-white shadow-[0_24px_60px_-20px_rgba(4,29,39,0.7)] ring-1 ring-white/10 sm:inset-x-auto sm:left-5 sm:right-auto"
    >
      <p className="text-sm leading-relaxed text-white/90">
        We&apos;d like to use one analytics cookie to see which pages help visitors most. No ads, no
        selling of data — details in our{" "}
        <a href="/privacy-policy" className="font-semibold text-habanero underline underline-offset-2">
          privacy policy
        </a>
        .
      </p>
      <div className="mt-4 flex gap-2.5">
        <button
          type="button"
          onClick={() => decide(true)}
          className="rounded-lg bg-white px-4 py-2 text-sm font-semibold text-petrol-800 transition-colors hover:bg-white/90"
        >
          Accept
        </button>
        <button
          type="button"
          onClick={() => decide(false)}
          className="rounded-lg px-4 py-2 text-sm font-semibold text-white/80 ring-1 ring-white/25 transition-colors hover:bg-white/10 hover:text-white"
        >
          Decline
        </button>
      </div>
    </div>
  );
}

"use client";

import * as React from "react";

import { cn } from "@/lib/utils";
import { TRAP_FIELD } from "@/lib/spam";

type Status = "idle" | "loading" | "done" | "error";

/** Newsletter sign-up, sent to /api/newsletter. */
export function NewsletterForm({ heading }: { heading: string }) {
  const trap = React.useRef<HTMLInputElement>(null);
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const [invalid, setInvalid] = React.useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return setInvalid(true);
    setStatus("loading");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, [TRAP_FIELD]: trap.current?.value ?? "" }),
      });
      if (!res.ok) throw new Error("request failed");
      setStatus("done");
      setEmail("");
    } catch {
      setStatus("error");
    }
  }

  const message = invalid
    ? "Enter a full email address, like name@company.com."
    : status === "done"
      ? "You're on the list."
      : status === "error"
        ? "We couldn't add you just now. Please try again later."
        : "";

  return (
    <form onSubmit={onSubmit} noValidate className="grid items-end gap-x-16 gap-y-7 lg:grid-cols-12">
      {/* Hidden from people; see lib/spam. */}
      <div className="absolute -left-[9999px]" aria-hidden><input ref={trap} name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" /></div>
      <label htmlFor="newsletter-email" className="t-d2 min-w-0 max-w-[14ch] font-display max-sm:text-[2rem] lg:col-span-6">{heading}</label>
      <div className="min-w-0 lg:col-span-6">
        <div className="flex rounded-full bg-white p-2 focus-within:outline-[3px] focus-within:outline-offset-4 focus-within:outline-white">
          <input
            id="newsletter-email"
            type="email"
            autoComplete="email"
            value={email}
            aria-invalid={invalid}
            aria-describedby="newsletter-note"
            onChange={(e) => {
              setEmail(e.target.value);
              setInvalid(false);
              if (status !== "loading") setStatus("idle");
            }}
            placeholder="you@company.com"
            className="h-14 w-full min-w-0 flex-1 bg-transparent pl-5 pr-3 text-[1.125rem] text-ink placeholder:text-[#6d6f73] focus-visible:outline-none sm:pl-7"
          />
          <button type="submit" disabled={status === "loading"} className="btn btn-brand !min-h-14 shrink-0 !px-6 [--over:var(--ink)] [--over-text:#fff] disabled:opacity-70 sm:!px-9">
            {status === "loading" ? "Signing up" : "Sign up"}
          </button>
        </div>
        <p id="newsletter-note" className={cn("t-small mt-3 min-h-6 pl-5 text-body-dark sm:pl-7", (invalid || status === "error") && "text-white")} aria-live="polite">{message}</p>
      </div>
    </form>
  );
}

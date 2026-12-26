"use client";

import * as React from "react";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { TRAP_FIELD } from "@/lib/spam";

type Status = "idle" | "loading" | "done" | "error" | "invalid";

/** Newsletter capture — posts to /api/newsletter (Resend). */
export function NewsletterForm({ heading }: { heading: string }) {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<Status>("idle");
  const input = React.useRef<HTMLInputElement>(null);
  const trap = React.useRef<HTMLInputElement>(null);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (status === "loading") return;
    if (!valid) {
      setStatus("invalid");
      input.current?.focus();
      return;
    }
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

  return (
    <form onSubmit={onSubmit} className="mt-4" noValidate>
      <label htmlFor="newsletter-email" className="text-sm font-semibold text-white">
        {heading}
      </label>
      <div className="mt-2 flex gap-2">
        <input
          ref={input}
          id="newsletter-email"
          autoComplete="email"
          aria-invalid={status === "invalid"}
          aria-describedby="newsletter-status"
          type="email"
          required
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            if (status !== "loading") setStatus("idle");
          }}
          placeholder="you@company.com"
          className="h-12 w-full min-w-0 rounded-lg border border-white/40 bg-white/5 px-4 text-base text-white placeholder:text-white/65 outline-none transition-colors focus-visible:border-habanero focus-visible:ring-[3px] focus-visible:ring-habanero/40"
        />
        <button
          type="submit"
          aria-label="Subscribe"
          disabled={status === "loading"}
          className="grid size-12 shrink-0 cursor-pointer place-items-center rounded-lg bg-habanero text-petrol-900 transition-colors hover:bg-[#6cf0f2] disabled:opacity-70"
        >
          {status === "loading" ? (
            <Loader2 className="size-5 animate-spin" />
          ) : status === "done" ? (
            <Check className="size-5" />
          ) : (
            <ArrowRight className="size-5" />
          )}
        </button>
      </div>
      {/* Hidden from people; see lib/spam. */}
      <div className="absolute -left-[9999px]" aria-hidden>
        <input ref={trap} name={TRAP_FIELD} type="text" tabIndex={-1} autoComplete="off" />
      </div>
      <p id="newsletter-status" className="mt-2 min-h-5 text-sm text-white/75" aria-live="polite">
        {status === "done"
          ? "Thank you. You're on the list."
          : status === "invalid"
            ? "Please enter a full email address, like name@company.com."
            : status === "error"
              ? "That didn't go through. Please try again."
              : ""}
      </p>
    </form>
  );
}

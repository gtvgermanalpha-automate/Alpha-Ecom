"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type Status = "idle" | "loading" | "done" | "error";

/** Newsletter sign-up, sent to /api/newsletter. */
export function NewsletterForm({ heading }: { heading: string }) {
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
        body: JSON.stringify({ email }),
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
    <form onSubmit={onSubmit} noValidate>
      <label htmlFor="newsletter-email" className="t-small font-[540]">{heading}</label>
      <div className="mt-3 flex max-w-md rounded-[7px] bg-ink-2 shadow-[inset_0_0_0_1px_#6377bf] focus-within:shadow-[inset_0_0_0_2px_#fff]">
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
          className="h-12 min-w-0 flex-1 bg-transparent px-4 text-white placeholder:text-body-dark focus-visible:outline-none"
        />
        <button type="submit" disabled={status === "loading"} className="m-1 rounded-[5px] bg-white px-4 text-[0.9375rem] font-[540] text-ink transition-colors hover:bg-volt-soft disabled:opacity-70">
          {status === "loading" ? "Signing up" : "Sign up"}
        </button>
      </div>
      <p id="newsletter-note" className={cn("t-note mt-2 min-h-5 text-body-dark", (invalid || status === "error") && "text-white")} aria-live="polite">{message}</p>
    </form>
  );
}

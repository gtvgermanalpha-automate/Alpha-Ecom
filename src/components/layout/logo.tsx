import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** The "AD" mark. Every edge leans at the angle the whole site is cut along. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 183 100" aria-hidden className={cn("logo-mark", className)}>
      <path fill="currentColor" d="M0 100L57.74 0L74.26 0L112.71 66.6L85.71 66.6L66 32.5L27 100Z" />
      <path className="logo-accent" d="M39 100L66 53.24L93 100Z" />
      <path className="logo-accent" d="M86.26 0H133A50 50 0 0 1 133 100H105L91.72 77H133A27 27 0 0 0 133 23H99.54Z" />
    </svg>
  );
}

/**
 * The logo, linking home: the mark alone, or `named` with the company name in the site's two voices.
 * `ground` is what it sits on: "light", "dark", or "auto" for the header bar, which is clear
 * over a dark banner and light once the page scrolls (see chrome.css).
 */
export function Logo({
  ground = "light",
  named = false,
  className,
}: {
  ground?: "light" | "dark" | "auto";
  named?: boolean;
  className?: string;
}) {
  const [first, ...rest] = siteConfig.name.trim().split(/\s+/);
  return (
    <Link href="/" aria-label={`${siteConfig.name} — home`} className={cn("logo", `is-${ground}`, className)}>
      <LogoMark />
      {named ? (
        <span className="logo-name">
          <span>{first}</span>
          {rest.length ? <span className="logo-answer">{rest.join(" ")}</span> : null}
        </span>
      ) : null}
    </Link>
  );
}

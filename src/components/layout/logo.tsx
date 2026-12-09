import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** The wordmark artwork: 3840px wide, so it stays sharp at any size it is shown. */
export const WORDMARK = {
  /** Orange "alpha" with the dark "DIGITAL SOLUTIONS" line: for light backgrounds. */
  dark: "/alpha-logo-wordmark.png",
  /** The same with a white "DIGITAL SOLUTIONS" line: for dark backgrounds. */
  light: "/alpha-logo-wordmark-light.png",
  width: 3840,
  height: 1403,
} as const;

/** The symbol: the wordmark's "a" in white on an orange tile (a vector, sharp at any size). */
export const SYMBOL = "/alpha-symbol.svg";

/** Full brand wordmark, linking home. `tone` picks the artwork for the background behind it. */
export function Logo({
  tone = "dark",
  priority = false,
  className,
}: {
  tone?: "dark" | "light";
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "inline-flex items-center transition-opacity hover:opacity-90",
        className,
      )}
    >
      <Image
        src={tone === "light" ? WORDMARK.light : WORDMARK.dark}
        alt={siteConfig.legalName}
        width={WORDMARK.width}
        height={WORDMARK.height}
        priority={priority}
        sizes="180px"
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}

/** The symbol alone, linking home: the mark in the site's top bar. */
export function LogoMark({
  priority = false,
  className,
}: {
  priority?: boolean;
  className?: string;
}) {
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "group/mark inline-flex shrink-0 rounded-[0.7rem] shadow-[0_8px_18px_-10px_rgba(255,123,0,0.85)] outline-offset-4 transition-transform duration-200 ease-out hover:scale-[1.04] active:scale-[0.97]",
        className,
      )}
    >
      <Image
        src={SYMBOL}
        alt={siteConfig.legalName}
        width={40}
        height={40}
        priority={priority}
        unoptimized
        className="size-10"
      />
    </Link>
  );
}

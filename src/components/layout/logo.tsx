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

/**
 * Brand wordmark, linking home.
 * `tone` picks the artwork for the background behind it. "auto" is for the site
 * header: it shows the light version while the bar sits clear over a banner and
 * the dark one otherwise (see `.logo-auto` in globals.css).
 */
export function Logo({
  tone = "dark",
  priority = false,
  className,
}: {
  tone?: "dark" | "light" | "auto";
  priority?: boolean;
  className?: string;
}) {
  const image = (src: string, extra?: string, hidden = false) => (
    <Image
      src={src}
      alt={hidden ? "" : siteConfig.legalName}
      aria-hidden={hidden || undefined}
      width={WORDMARK.width}
      height={WORDMARK.height}
      priority={priority}
      sizes="180px"
      className={cn("h-9 w-auto sm:h-10", extra)}
    />
  );

  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "relative inline-flex items-center transition-opacity hover:opacity-90",
        tone === "auto" && "logo-auto",
        className
      )}
    >
      {tone === "auto" ? (
        <>
          {image(WORDMARK.dark, "logo-on-light")}
          {image(WORDMARK.light, "logo-on-dark absolute inset-0", true)}
        </>
      ) : (
        image(tone === "light" ? WORDMARK.light : WORDMARK.dark)
      )}
    </Link>
  );
}

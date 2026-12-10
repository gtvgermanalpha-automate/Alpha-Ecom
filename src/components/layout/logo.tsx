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

/** The "alpha" lettering on its own, cut from the same artwork: the logo without its "DIGITAL SOLUTIONS" line. */
export const LETTERING = {
  src: "/alpha-logo-mark.png",
  width: 3835,
  height: 1366,
} as const;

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

/** The "alpha" lettering alone, linking home: the logo in the site's header bar. */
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
        "inline-flex shrink-0 items-center outline-offset-4 transition-opacity duration-200 hover:opacity-85",
        className,
      )}
    >
      <Image
        src={LETTERING.src}
        alt={siteConfig.legalName}
        width={LETTERING.width}
        height={LETTERING.height}
        priority={priority}
        sizes="160px"
        className="h-9 w-auto sm:h-10"
      />
    </Link>
  );
}

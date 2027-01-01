import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** The symbol: an "a" shaped like the gates in our pictures, with a parcel passing through it. Takes the text colour; the parcel stays orange. */
export function AlphaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 9 88 90" className={className} aria-hidden>
      <path fill="currentColor" fillRule="evenodd" d="M44 10a44 44 0 0 1 26 8.5V10h18v88H70v-8.5A44 44 0 1 1 44 10Zm0 18a26 26 0 1 0 0 52 26 26 0 0 0 0-52Z" />
      <rect x="31" y="41" width="26" height="26" rx="3.5" fill="var(--brand)" />
    </svg>
  );
}

/** Symbol and name side by side. Its size follows the font size. */
export function AlphaLogo({ className }: { className?: string }) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <span className={cn("inline-flex items-center gap-[0.44em] whitespace-nowrap font-display leading-none tracking-[-0.028em]", className)}>
      <AlphaMark className="h-[1.3em] w-auto shrink-0" />
      <span className="font-[400]"><b className="font-[620]">{first}</b> {rest.join(" ")}</span>
    </span>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link href="/" aria-label={`${siteConfig.name}, home`} className={cn("inline-flex min-h-11 items-center text-ink", className)}>
      <AlphaLogo className="text-[1.3125rem]" />
    </Link>
  );
}

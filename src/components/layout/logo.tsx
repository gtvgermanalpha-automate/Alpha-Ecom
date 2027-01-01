import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** The alpha wordmark, redrawn as a vector from the original logo so it stays sharp at any size. */
export function AlphaMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 599 214" className={className} fill="none" stroke="currentColor" strokeWidth="23.5" aria-hidden>
      <ellipse cx="64" cy="104" rx="52" ry="49" />
      <path d="M114.5 104v58M154.5 1v161" />
      <ellipse cx="256" cy="104" rx="54.5" ry="49" />
      <path d="M201.3 104v110M357.5 1v161M357.5 106c0-31 17-51 41.5-51s42.2 20 42.2 51v56" />
      <ellipse cx="535" cy="104" rx="52" ry="49" />
      <path d="M586.5 104v58" />
    </svg>
  );
}

export function Logo({ className, onDark, plain }: { className?: string; onDark?: boolean; /** One color, for the orange ground. */ plain?: boolean }) {
  return (
    <Link href="/" aria-label={`${siteConfig.name}, home`} className={cn("inline-flex items-baseline gap-2.5", className)}>
      <AlphaMark className={cn("h-[1.9rem] w-auto translate-y-[0.46rem]", !plain && "text-flame")} />
      <span className={cn("font-display text-[1.125rem] font-[500] tracking-[-0.02em]", onDark ? "text-white" : "text-ink")}>E-Commerce</span>
    </Link>
  );
}

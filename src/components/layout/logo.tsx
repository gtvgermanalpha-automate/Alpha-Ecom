import Image from "next/image";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { siteConfig } from "@/lib/site";

/** The "AD" logo, 1920px wide, so it stays sharp at any size it is shown. */
export const LOGO = {
  /** White "A" with the cyan-gradient "D": for dark backgrounds. */
  onDark: "/alpha-logo-on-dark.png",
  /** Navy "A" with the petrol-to-cyan "D": for light backgrounds. */
  onLight: "/alpha-logo-on-light.png",
  width: 1920,
  height: 1063,
} as const;

/**
 * The logo, linking home. `ground` is what it sits on: "light", "dark", or "auto" for
 * the header bar, which is clear over a dark banner and frosted white once the page scrolls.
 */
export function Logo({
  ground = "light",
  priority = false,
  className,
}: {
  ground?: "light" | "dark" | "auto";
  priority?: boolean;
  className?: string;
}) {
  const img = "h-8 w-auto sm:h-10";
  const shared = { width: LOGO.width, height: LOGO.height, priority, sizes: "96px" } as const;
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "relative inline-flex shrink-0 items-center outline-offset-4 transition-opacity duration-200 hover:opacity-85",
        ground === "auto" && "logo-auto",
        className
      )}
    >
      {ground === "auto" ? (
        <>
          <Image src={LOGO.onLight} alt={siteConfig.legalName} {...shared} className={cn(img, "logo-on-light")} />
          <Image src={LOGO.onDark} alt="" aria-hidden {...shared} className={cn(img, "logo-on-dark absolute inset-0")} />
        </>
      ) : (
        <Image
          src={ground === "dark" ? LOGO.onDark : LOGO.onLight}
          alt={siteConfig.legalName}
          {...shared}
          className={img}
        />
      )}
    </Link>
  );
}

/**
 * The full logo, linking home: the mark with the company name set beside it,
 * its first word large and the rest as a spaced line below. For dark grounds.
 */
export function LogoFull({ className }: { className?: string }) {
  const [first, ...rest] = siteConfig.name.split(" ");
  return (
    <Link
      href="/"
      aria-label={`${siteConfig.name} — home`}
      className={cn(
        "inline-flex items-center gap-3 outline-offset-4 sm:gap-4 transition-opacity duration-200 hover:opacity-85",
        className
      )}
    >
      <Image
        src={LOGO.onDark}
        alt=""
        width={LOGO.width}
        height={LOGO.height}
        sizes="128px"
        className="h-11 w-auto sm:h-16"
      />
      <span className="flex min-w-0 flex-col">
        <span className="text-[1.625rem] font-semibold leading-none tracking-[-0.03em] text-white sm:text-[2.375rem]">
          {first}
        </span>
        {rest.length ? (
          <span className="mt-1.5 whitespace-nowrap text-[0.625rem] font-semibold uppercase leading-none tracking-[0.22em] tone-accent-dark sm:mt-2 sm:text-xs sm:tracking-[0.3em]">
            {rest.join(" ")}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

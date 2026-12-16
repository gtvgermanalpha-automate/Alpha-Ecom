import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

type Tone = "white" | "luster" | "luster-strong" | "navy";

const toneClass: Record<Tone, string> = {
  // The page alternates plain white with the brand's warm cream (Luster).
  white: "bg-background text-foreground",
  luster: "border-y border-luster-100 bg-luster-50 text-foreground",
  "luster-strong": "border-y border-luster-100 bg-luster-50 text-navy",
  navy: "bg-petrol-800 text-white",
};

/**
 * Standard section wrapper — locks vertical rhythm and background tone so every
 * section across the site stays visually consistent.
 */
export function Section({
  children,
  tone = "white",
  className,
  containerClassName,
  id,
  bare = false,
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
  containerClassName?: string;
  id?: string;
  /** Skip the inner Container (when a section needs full-bleed children). */
  bare?: boolean;
}) {
  return (
    <section id={id} className={cn("relative scroll-mt-16 py-[clamp(4rem,3rem+5vw,8rem)]", tone === "navy" && "on-dark", toneClass[tone], className)}>
      {bare ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}

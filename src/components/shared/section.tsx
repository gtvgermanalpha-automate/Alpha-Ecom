import * as React from "react";

import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/container";

type Tone = "white" | "luster" | "luster-strong" | "mist" | "navy";

const toneClass: Record<Tone, string> = {
  // Paper, stone and midnight. The names are older than the colours.
  white: "bg-background text-foreground",
  luster: "bg-luster-50 text-foreground",
  "luster-strong": "bg-luster-50 text-navy",
  mist: "bg-wash text-foreground",
  navy: "bg-petrol-900 text-white",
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
    <section id={id} className={cn("relative scroll-mt-16 py-[clamp(4.5rem,8vw,9rem)]", tone === "navy" && "on-dark", toneClass[tone], className)}>
      {bare ? children : <Container className={containerClassName}>{children}</Container>}
    </section>
  );
}

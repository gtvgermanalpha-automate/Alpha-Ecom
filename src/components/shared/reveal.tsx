import * as React from "react";

import { cn } from "@/lib/utils";

type Direction = "up" | "left" | "right" | "zoom" | "fade";
type Tag = "div" | "li" | "span" | "section" | "article" | "ul";

/**
 * Settles its content into place as it scrolls into view. Pure CSS (see `.reveal` in
 * globals.css): it moves the block a little and never hides it, so the page reads the same
 * without scripts, and visitors who ask for less motion get none.
 */
export function Reveal({
  children,
  className,
  direction = "up",
  id,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  direction?: Direction;
  id?: string;
  as?: Tag;
}) {
  return (
    <Tag id={id} data-from={direction} className={cn("reveal", className)}>
      {children}
    </Tag>
  );
}

/** A plain wrapper for a list or grid whose items are RevealItems. */
export function RevealGroup({
  children,
  className,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "div" | "ul" | "ol";
}) {
  return <Tag className={className}>{children}</Tag>;
}

export function RevealItem(props: React.ComponentProps<typeof Reveal>) {
  return <Reveal {...props} />;
}

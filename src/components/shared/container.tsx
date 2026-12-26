import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Constrains content to the site's max width with responsive gutters.
 * `wide` is the header's width, almost edge to edge.
 */
export function Container({
  className,
  children,
  size = "default",
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  size?: "default" | "wide";
  as?: React.ElementType;
}) {
  return (
    <Tag
      className={cn(
        "mx-auto w-full",
        size === "wide" ? "max-w-[120rem] px-[var(--gut)]" : "max-w-[92rem] px-[var(--gut)]",
        className
      )}
    >
      {children}
    </Tag>
  );
}

import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * Constrains content to the site's max width with responsive gutters.
 * `wide` is the header's and the banners' width: closer to the edges of the window.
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
        size === "wide" ? "max-w-[100rem] px-5 sm:px-8 lg:px-12" : "max-w-[72.5rem] px-5 sm:px-6",
        className
      )}
    >
      {children}
    </Tag>
  );
}

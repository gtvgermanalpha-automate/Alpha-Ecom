import * as React from "react";

import { cn } from "@/lib/utils";

/** Constrains content to the site's max width with responsive gutters. */
export function Container({
  className,
  children,
  as: Tag = "div",
}: {
  className?: string;
  children: React.ReactNode;
  as?: React.ElementType;
}) {
  return (
    <Tag className={cn("mx-auto w-full max-w-[72.5rem] px-5 sm:px-6", className)}>
      {children}
    </Tag>
  );
}

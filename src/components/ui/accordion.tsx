import * as React from "react";

import { cn } from "@/lib/utils";

/**
 * A question that opens. The browser's own <details>: it works before any script has loaded, the
 * browser's "find in page" also finds text in closed answers, and items that share a `name` close
 * each other. The movement is in cut.css (.acc).
 */
export function Disclosure({
  name,
  title,
  heading = true,
  className,
  titleClassName,
  bodyClassName,
  style,
  children,
}: {
  name: string;
  title: React.ReactNode;
  /** False in a menu, where the names are not headings of the page. */
  heading?: boolean;
  className?: string;
  titleClassName?: string;
  bodyClassName?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const Title = heading ? "h3" : "span";
  return (
    <details name={name} className={cn("acc", className)} style={style}>
      <summary className={cn("acc-title", titleClassName)}>
        <Title className="acc-name">{title}</Title>
        <span className="acc-mark" aria-hidden />
      </summary>
      <div className={bodyClassName}>{children}</div>
    </details>
  );
}

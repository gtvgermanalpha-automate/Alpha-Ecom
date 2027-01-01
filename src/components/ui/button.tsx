import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

type Look = "flame" | "white" | "ink" | "line";
type Shared = { look?: Look; small?: boolean; className?: string; children: React.ReactNode };

const classes = ({ look = "flame", small, className }: Omit<Shared, "children">) =>
  cn("btn", `btn-${look}`, small && "btn-sm", className);

export function Button({ look, small, className, ...props }: Shared & React.ComponentProps<"button">) {
  return <button {...props} className={classes({ look, small, className })} />;
}

/** Button that goes somewhere. Its page is fetched when pointed at (see PageChange), not on load. Site paths use the client router; mail, phone and outside links do not. */
export function ButtonLink({ look, small, className, href, ...props }: Shared & { href: string } & Omit<React.ComponentProps<"a">, "href">) {
  const cls = classes({ look, small, className });
  return href.startsWith("/") ? <Link href={href} prefetch={false} {...props} className={cls} /> : <a href={href} {...props} className={cls} />;
}

import * as React from "react";

import { cn } from "@/lib/utils";

/** A short instruction beside something the visitor can press or change. */
export function Hint({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={cn("hint", className)}>
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M8 11V4.6a1.4 1.4 0 0 1 2.8 0V9l3.9.8a1.8 1.8 0 0 1 1.4 2l-.5 3a3.4 3.4 0 0 1-3.3 2.8h-1.6a3.4 3.4 0 0 1-2.6-1.2l-3.3-4a1.3 1.3 0 0 1 1.9-1.8L8 11Z" /></svg>
      <span>{children}</span>
    </p>
  );
}

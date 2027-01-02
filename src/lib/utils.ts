import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge conditional class names and de-duplicate conflicting Tailwind utilities. */
/** Keeps "e-commerce" and similar words on one line (an invisible word joiner after the hyphen). */
export const keep = (text: string) => text.replace(/\b(e|co|re)-(?=[a-z])/gi, "$1-\u2060");

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Address of one kind of work inside its service page. */
export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

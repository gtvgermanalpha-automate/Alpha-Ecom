"use client";

import * as React from "react";
import { Link2 } from "lucide-react";

const OWN_SITE = /^(?:https?:\/\/)?(?:www\.)?alphadigitalsol\.com(?=[/?#]|$)/i;

/** What was typed -> an address the site accepts, or null. Pages of this site become /page. */
export function linkAddress(typed: string): string | null {
  const url = typed.trim();
  if (!url || /[\s()]/.test(url)) return null;
  if (OWN_SITE.test(url)) {
    const path = url.replace(OWN_SITE, "");
    return path.startsWith("/") ? path : `/${path}`;
  }
  if (/^(https?:\/\/|mailto:|tel:|\/|#)/i.test(url)) return url;
  return /^www\./i.test(url) ? `https://${url}` : null;
}

/** Ask for a link address. Null when cancelled or not usable. */
export function askLink(): string | null {
  const typed = window.prompt("Page on this site (for example /services/seo-services) or a full address (https://...)");
  if (!typed?.trim()) return null;
  const url = linkAddress(typed);
  if (!url) window.alert("That address will not work. Start it with / for a page on this site, or with https://");
  return url;
}

/** Under a text box: turns the selected words into a link, written as [words](address). */
export function LinkTool({
  target,
  value,
  onChange,
}: {
  target: React.RefObject<HTMLTextAreaElement | HTMLInputElement | null>;
  value: string;
  onChange: (v: string) => void;
}) {
  function add() {
    const el = target.current;
    if (!el) return;
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? start;
    const url = askLink();
    if (!url) return;
    const picked = value.slice(start, end);
    const words = picked.trim();
    // Spaces caught in the selection stay outside the link.
    const lead = words ? picked.slice(0, picked.indexOf(words)) : "";
    const trail = words ? picked.slice(lead.length + words.length) : "";
    const piece = `${lead}[${words || "link text"}](${url})${trail}`;
    onChange(value.slice(0, start) + piece + value.slice(end));
    requestAnimationFrame(() => {
      el.focus();
      el.setSelectionRange(start + piece.length, start + piece.length);
    });
  }
  return (
    <button
      type="button"
      onClick={add}
      title="Select words in the box, then press this to link them"
      className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-aster hover:text-aster-700"
    >
      <Link2 className="size-3.5" /> Link
    </button>
  );
}

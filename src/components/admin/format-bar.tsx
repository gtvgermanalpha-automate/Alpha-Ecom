"use client";

import * as React from "react";
import { Bold, Italic, Link2, Underline } from "lucide-react";

import { insertLink, linkAddress, toggleMark, type Edit, type Mark } from "@/lib/inline-text";

export const toolBtn =
  "inline-flex items-center gap-1.5 rounded-lg border border-border bg-white px-2.5 py-1.5 text-xs font-semibold text-navy transition-colors hover:border-aster hover:text-aster-700 disabled:opacity-60";

export const formatHint =
  "Select words, then press a button. The marks (**bold**, *italic*, __underline__, [words](address)) show here only, not on the site.";

const MARKS: { mark: Mark; label: string; icon: typeof Bold }[] = [
  { mark: "bold", label: "Bold", icon: Bold },
  { mark: "italic", label: "Italic", icon: Italic },
  { mark: "underline", label: "Underline", icon: Underline },
];

/** Bold, Italic, Underline and Link for a paragraph box; they act on the selected words. */
export function FormatBar({
  target,
  value,
  onChange,
  children,
}: {
  target: React.RefObject<HTMLTextAreaElement | null>;
  value: string;
  onChange: (v: string) => void;
  /** More buttons after these. */
  children?: React.ReactNode;
}) {
  // The selection to put back once the box shows the new text, so buttons can be pressed in a row.
  const pending = React.useRef<Edit | null>(null);
  React.useLayoutEffect(() => {
    const el = target.current;
    const next = pending.current;
    pending.current = null;
    if (!el || !next || el.value !== next.value) return;
    el.focus();
    el.setSelectionRange(next.start, next.end);
  }, [target, value]);

  function apply(edit: (start: number, end: number) => Edit | null) {
    const el = target.current;
    if (!el) return;
    const next = edit(el.selectionStart, el.selectionEnd);
    if (!next) return;
    pending.current = next;
    onChange(next.value);
  }

  function link(start: number, end: number) {
    const typed = window.prompt(
      "Link address: another website (https://example.com) or a page on this site (/services/seo-services)"
    );
    if (!typed?.trim()) return null;
    const address = linkAddress(typed);
    if (!address) {
      window.alert("That address will not work. Use a full address (https://...), or start with / for a page on this site.");
      return null;
    }
    return insertLink(value, start, end, address);
  }

  return (
    <div className="mb-2 flex flex-wrap items-center gap-1.5">
      {MARKS.map(({ mark, label, icon: MarkIcon }) => (
        <button
          key={mark}
          type="button"
          className={toolBtn}
          title={`${label}: select words, then press. Press again to remove it`}
          onClick={() => apply((s, e) => toggleMark(value, s, e, mark))}
        >
          <MarkIcon className="size-3.5" /> {label}
        </button>
      ))}
      <button
        type="button"
        className={toolBtn}
        title="Link the selected words to another website or a page on this site"
        onClick={() => apply(link)}
      >
        <Link2 className="size-3.5" /> Link
      </button>
      {children}
    </div>
  );
}

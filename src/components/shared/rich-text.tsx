import * as React from "react";
import Link from "next/link";

import { cn } from "@/lib/utils";
import { INLINE } from "@/lib/inline-text";

/**
 * Tiny inline formatter for CMS paragraphs:
 *   **bold**   *italic*   __underline__   [link text](https://example.com)
 * and, as a whole line, an image:  ![description](/uploads/photo.jpg)
 * Anything else is shown as plain text, so nothing here can inject markup.
 */

const IMAGE_LINE = /^!\[([^\]]*)\]\(([^)\s]+)\)$/;

/** Only web, mail, phone and same-site links are allowed. */
function safeHref(href: string): string | null {
  return /^(https?:\/\/|mailto:|tel:|\/|#)/i.test(href) ? href : null;
}

export function RichInline({
  text,
  light = false,
  links = true,
}: {
  text: string;
  /** On a dark ground: bold words and links are white. */
  light?: boolean;
  /** False inside a card that is itself a link: a link cannot hold another, so only its words show. */
  links?: boolean;
}): React.ReactNode {
  const inner = (t: string) => <RichInline text={t} light={light} links={links} />;
  const out: React.ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of text.matchAll(INLINE)) {
    const at = m.index ?? 0;
    const [whole, bold, underline, italic, label, address] = m;
    if (at > last) out.push(text.slice(last, at));
    if (bold !== undefined) {
      out.push(
        <strong key={key++} className={cn("font-semibold", light ? "text-white" : "text-navy")}>
          {inner(bold)}
        </strong>
      );
    } else if (underline !== undefined) {
      out.push(
        <u key={key++} className="underline underline-offset-2">
          {inner(underline)}
        </u>
      );
    } else if (italic !== undefined) {
      out.push(<em key={key++}>{inner(italic)}</em>);
    } else {
      const href = links ? safeHref(address) : null;
      const cls = cn(
        "font-medium underline underline-offset-2",
        light ? "text-white hover:text-habanero-300" : "text-aster-700 hover:text-navy"
      );
      if (!href) out.push(<React.Fragment key={key++}>{inner(label)}</React.Fragment>);
      else if (href.startsWith("/") || href.startsWith("#"))
        out.push(
          <Link key={key++} href={href} className={cls}>
            {inner(label)}
          </Link>
        );
      else
        out.push(
          <a key={key++} href={href} className={cls} target="_blank" rel="noopener noreferrer">
            {inner(label)}
          </a>
        );
    }
    last = at + whole.length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

/** If the whole block is an image line, return its parts. */
export function parseImageLine(block: string): { alt: string; src: string } | null {
  const m = IMAGE_LINE.exec(block.trim());
  if (!m) return null;
  const src = /^(https?:\/\/|\/)/i.test(m[2]) ? m[2] : null;
  return src ? { alt: m[1], src } : null;
}

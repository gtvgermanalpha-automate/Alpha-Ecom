import * as React from "react";
import { Check } from "lucide-react";

import { slugify } from "@/lib/cms/limits";
import { RichInline, parseImageLine } from "@/components/shared/rich-text";
import { ComparisonTable, isTableLine, parseTableLines } from "@/components/shared/comparison-table";

/** The blocks that hold text: empty lines saved by the editor are dropped. */
export const bodyBlocks = (blocks?: string[]) => (blocks ?? []).filter((b) => typeof b === "string" && b.trim());

/** The "## " headings of a body, in order (for jump links). */
export const bodyHeadings = (blocks: string[]) => blocks.filter((b) => b.startsWith("## ")).map((b) => b.slice(3));

/**
 * Long-form text written in the dashboard's big text box (articles, case
 * studies, service pages). One block per line: "## …" = heading, consecutive
 * "- …" = bullet list, "| a | b |" lines = table, "![alt](src)" = image,
 * anything else a paragraph.
 */
export function ArticleBody({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    const block = blocks[i];
    if (isTableLine(block)) {
      const lines: string[] = [];
      while (i < blocks.length && isTableLine(blocks[i])) lines.push(blocks[i++]);
      const { columns, rows } = parseTableLines(lines);
      out.push(<ComparisonTable key={out.length} columns={columns} rows={rows} className="mt-8" />);
      continue;
    }
    const image = parseImageLine(block);
    if (image) {
      out.push(
        <figure key={out.length} className="mt-8">
          {/* Uploaded through the CMS: size is unknown at build time, so a plain <img> is used. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} loading="lazy" className="w-full rounded-2xl border border-border" />
        </figure>
      );
      i++;
    } else if (block.startsWith("## ")) {
      const text = block.slice(3);
      out.push(
        <h2 key={out.length} id={slugify(text)} className="mt-12 scroll-mt-28 text-2xl font-bold text-navy">
          {text}
        </h2>
      );
      i++;
    } else if (block.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) {
        items.push(blocks[i].slice(2));
        i++;
      }
      out.push(
        <ul key={out.length} className="mt-5 space-y-3">
          {items.map((it, j) => (
            <li key={j} className="flex items-start gap-3 text-navy/80">
              <span className="mt-0.5 grid size-5 shrink-0 place-items-center rounded-full bg-aster-100 text-aster-700">
                <Check className="size-3.5" strokeWidth={3} />
              </span>
              <span>
                <RichInline text={it} />
              </span>
            </li>
          ))}
        </ul>
      );
    } else {
      out.push(
        <p key={out.length} className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          <RichInline text={block} />
        </p>
      );
      i++;
    }
  }
  return <>{out}</>;
}

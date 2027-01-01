import "@/styles/company.css";

import * as React from "react";

import { slugify } from "@/lib/cms/limits";
import { plainInline } from "@/lib/inline-text";
import { ComparisonTable, isTableLine, parseTableLines } from "@/components/shared/comparison-table";
import { parseImageLine, RichInline } from "@/components/shared/rich-text";

const idFor = (heading: string, i: number) => slugify(plainInline(heading)) || `part-${i}`;

/** The section headings of a body, for its contents list. */
export const bodyParts = (blocks: string[]) =>
  blocks.map((b, i) => ({ b, i })).filter(({ b }) => b.startsWith("## ")).map(({ b, i }) => ({ id: idFor(b.slice(3), i), text: plainInline(b.slice(3)).trim() }));

/** Article body: "## …" = heading ("### …" and "#### …" inside it), "- …" = bullet, "| … |" = table, "![…](…)" = picture, else paragraph. */
export function ArticleBody({ blocks }: { blocks: string[] }) {
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    const block = blocks[i];
    const key = out.length;
    const image = parseImageLine(block);
    if (isTableLine(block)) {
      const lines: string[] = [];
      while (i < blocks.length && isTableLine(blocks[i])) lines.push(blocks[i++]);
      out.push(<ComparisonTable key={key} {...parseTableLines(lines)} className="!my-12 !rounded-3xl" />);
    } else if (image) {
      out.push(
        <figure key={key} className="my-12">
          {/* Uploaded through the dashboard: its size is unknown at build time, so a plain <img> is used. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className="w-full rounded-[clamp(1.25rem,2vw,2rem)]" />
        </figure>
      );
      i++;
    } else if (/^#{2,4} /.test(block)) {
      const level = block.indexOf(" ");
      const text = block.replace(/^#+ /, "");
      out.push(React.createElement(`h${level}`, { key, id: idFor(text, i) }, <RichInline text={text} />));
      i++;
    } else if (block.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) items.push(blocks[i++].slice(2));
      out.push(
        <ul key={key}>
          {items.map((it, j) => <li key={j}><RichInline text={it} /></li>)}
        </ul>
      );
    } else {
      out.push(<p key={key}><RichInline text={block} /></p>);
      i++;
    }
  }
  return <>{out}</>;
}

import * as React from "react";

import { slugify } from "@/lib/cms/limits";
import { plainInline } from "@/lib/inline-text";
import { RichInline, parseImageLine } from "@/components/shared/rich-text";
import { ComparisonTable, isTableLine, parseTableLines } from "@/components/shared/comparison-table";

/** The blocks that hold text: empty lines saved by the editor are dropped. */
export const bodyBlocks = (blocks?: string[]) => (blocks ?? []).filter((b) => typeof b === "string" && b.trim());

/** `at` is the heading's place among the blocks. */
export type BodyHeading = { id: string; text: string; at: number };

/** The "## " headings of a body, in order. Two headings with the same words still get their own ids. */
export function bodyHeadings(blocks: string[]): BodyHeading[] {
  const used = new Set<string>();
  const out: BodyHeading[] = [];
  blocks.forEach((block, at) => {
    if (!block.startsWith("## ")) return;
    const text = plainInline(block.slice(3)).trim();
    const base = slugify(text) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    out.push({ id, text, at });
  });
  return out;
}

const isFaq = (h: BodyHeading) => /frequently asked|faqs?\b/i.test(h.text);

/**
 * The entries of a contents list: every heading up to and including "Frequently asked questions"
 * (the single questions after it stay out). Empty for short pieces.
 */
export function bodyContents(blocks: string[]): BodyHeading[] {
  const headings = bodyHeadings(blocks);
  const faqAt = headings.findIndex(isFaq);
  const entries = faqAt >= 0 ? headings.slice(0, faqAt + 1) : headings;
  return entries.length >= 3 ? entries : [];
}

/** A short line that is bold from end to end works as a small heading ("**1. Built a fee calculator**"). */
const stepLine = (block: string) => {
  const m = /^\*\*([^*]+)\*\*$/.exec(block.trim());
  // Sentences, lead-ins and formulas ("Ad fee = rate x sale") stay bold paragraphs.
  return m && m[1].length <= 110 && !/[.:;]$|[=+]/.test(m[1].trim()) ? m[1].trim() : null;
};

/**
 * Long-form text written in the dashboard's big text box (articles, case
 * studies, service pages). One block per line: "## ..." = heading, consecutive
 * "- ..." = bullet list, "| a | b |" lines = table, "![alt](src)" = image,
 * anything else a paragraph.
 */
export function ArticleBody({
  blocks,
  insert,
}: {
  blocks: string[];
  /** Something to place before a block, e.g. an enquiry prompt between two sections. */
  insert?: { before: number; node: React.ReactNode };
}) {
  const headings = bodyHeadings(blocks);
  const ids = new Map(headings.map((h) => [h.at, h.id]));
  // The single questions under "Frequently asked questions" are set smaller than the sections.
  const faqAt = headings.find(isFaq)?.at ?? Infinity;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < blocks.length; ) {
    if (insert?.before === i) out.push(<React.Fragment key="insert">{insert.node}</React.Fragment>);
    const block = blocks[i];
    if (isTableLine(block)) {
      const lines: string[] = [];
      while (i < blocks.length && isTableLine(blocks[i])) lines.push(blocks[i++]);
      const { columns, rows } = parseTableLines(lines);
      out.push(<ComparisonTable key={i} columns={columns} rows={rows} className="my-12" />);
      continue;
    }
    const image = parseImageLine(block);
    const step = stepLine(block);
    if (image) {
      out.push(
        <figure key={i} className="my-12">
          {/* Uploaded through the CMS: size is unknown at build time, so a plain <img> is used. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} loading="lazy" className="w-full" />
        </figure>
      );
      i++;
    } else if (block.startsWith("## ")) {
      out.push(
        <h2
          key={i}
          id={ids.get(i)}
          className={`${i > faqAt && block.trim().endsWith("?") ? "body-question" : "body-heading"} break-words text-ink`}
        >
          <RichInline text={block.slice(3)} />
        </h2>
      );
      i++;
    } else if (step) {
      out.push(
        <h3 key={i} className="mt-10 text-xl font-medium leading-snug text-ink">
          {step}
        </h3>
      );
      i++;
    } else if (block.startsWith("- ")) {
      const items: string[] = [];
      while (i < blocks.length && blocks[i].startsWith("- ")) items.push(blocks[i++].slice(2));
      out.push(
        <ul key={i} className="mt-5 space-y-3">
          {items.map((it, j) => (
            <li key={j} className="relative pl-7 text-base leading-relaxed text-ink-soft sm:text-lg sm:leading-relaxed">
              <span className="lean-mark absolute left-0 top-[0.42em]" aria-hidden />
              <RichInline text={it} />
            </li>
          ))}
        </ul>
      );
    } else {
      out.push(
        <p key={i} className="mt-5 text-base leading-relaxed text-ink-soft sm:text-lg sm:leading-relaxed">
          <RichInline text={block} />
        </p>
      );
      i++;
    }
  }
  return <>{out}</>;
}

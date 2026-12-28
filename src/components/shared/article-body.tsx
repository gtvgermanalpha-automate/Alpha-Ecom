import * as React from "react";

import { slugify } from "@/lib/cms/limits";
import { plainInline } from "@/lib/inline-text";
import { RichInline, parseImageLine } from "@/components/shared/rich-text";
import { ComparisonTable, isTableLine, parseTableLines } from "@/components/shared/comparison-table";

/** The blocks that hold text: empty lines saved by the editor are dropped. */
export const bodyBlocks = (blocks?: string[]) => (blocks ?? []).filter((b) => typeof b === "string" && b.trim());

/** A short line that is bold from end to end works as a small heading ("**1. Built a fee calculator**"). */
const stepLine = (block: string) => {
  const m = /^\*\*([^*]+)\*\*$/.exec(block.trim());
  // Sentences, lead-ins and formulas ("Ad fee = rate x sale") stay bold paragraphs.
  return m && m[1].length <= 110 && !/[.:;]$|[=+]/.test(m[1].trim()) ? m[1].trim() : null;
};

/** A heading line: "## " for a section, "### " and "#### " for the parts inside it. */
const HEADING = /^(#{2,4}) +/;
/** "3. ...", "Step 3: ...", "Month 3: ..." */
const NUMBERED = /^(?:(?:step|stage|phase|part|day|week|month)\s+)?\d{1,2}[.:)]\s/i;

/** `at` is the heading's place among the blocks; `level` 2 is a section, 3 and 4 stand inside one. */
export type BodyHeading = { id: string; text: string; at: number; level: 2 | 3 | 4; question: boolean };

const isFaq = (text: string) => /frequently asked|faqs?\b|^questions about\b/i.test(text);

/**
 * The headings of a body, in order. Two headings with the same words still get their own ids.
 * Numbered steps belong to the section above them, also in articles saved when every heading was
 * a "## ", and so do the single questions under "Frequently asked questions".
 */
export function bodyHeadings(blocks: string[]): BodyHeading[] {
  const used = new Set<string>();
  const out: BodyHeading[] = [];
  let section = false; // an unnumbered section stands above
  let faq = false;
  let parent = 2;
  blocks.forEach((block, at) => {
    const mark = HEADING.exec(block);
    const step = mark ? null : stepLine(block);
    if (!mark && !step) return;
    const text = step ?? plainInline(block.slice(mark![0].length)).trim();
    const question = faq && text.endsWith("?");
    let level: number;
    if (step) level = Math.min(parent + 1, 4);
    else {
      level = mark![1].length;
      if (level === 2 && (question || (section && NUMBERED.test(text)))) level = 3;
      if (level === 2) {
        section = !NUMBERED.test(text);
        faq = isFaq(text);
      }
      parent = level;
    }
    const base = slugify(text) || "section";
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    out.push({ id, text, at, level: level as BodyHeading["level"], question });
  });
  return out;
}

/** The entries of a contents list: every heading but the single questions. Empty for short pieces. */
export function bodyContents(blocks: string[]): BodyHeading[] {
  const entries = bodyHeadings(blocks).filter((h) => !h.question);
  return entries.length >= 3 ? entries : [];
}

/**
 * Long-form text written in the dashboard's big text box (articles, case
 * studies, service pages). One block per line: "## ..." = heading ("### ..." and
 * "#### ..." = headings inside it), consecutive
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
  const headings = new Map(bodyHeadings(blocks).map((h) => [h.at, h]));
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
    const heading = headings.get(i);
    if (image) {
      out.push(
        <figure key={i} className="my-12">
          {/* Uploaded through the CMS: size is unknown at build time, so a plain <img> is used. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={image.src} alt={image.alt} loading="lazy" className="w-full" />
        </figure>
      );
      i++;
    } else if (heading) {
      const Tag = `h${heading.level}` as "h2" | "h3" | "h4";
      const mark = HEADING.exec(block);
      const look = heading.question ? "body-question" : { 2: "body-heading", 3: "body-sub", 4: "body-minor" }[heading.level];
      out.push(
        <Tag key={i} id={heading.id} className={`${look} break-words text-ink`}>
          {mark ? <RichInline text={block.slice(mark[0].length)} /> : heading.text}
        </Tag>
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

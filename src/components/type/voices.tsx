import * as React from "react";

import { cn } from "@/lib/utils";

/** Words a headline naturally turns on: the second voice starts there. */
const HINGES = new Set(["that", "with", "to", "for", "handled", "starts", "&", "and", "in", "from", "on", "by"]);

/**
 * Splits a headline into its statement and its answer. A line break typed in the dashboard
 * decides; otherwise a second sentence, the part after a comma, or the word nearest the middle
 * on which the sentence turns.
 */
export function splitVoices(text: string): [string, string] {
  const clean = text.trim();
  const byLine = clean.split(/\s*\n+\s*/);
  if (byLine.length > 1) return [byLine.slice(0, -1).join(" "), byLine.at(-1)!];

  const sentence = /^(.+[.!?])\s+(\S.*)$/.exec(clean);
  if (sentence) return [sentence[1], sentence[2]];

  const words = clean.split(/\s+/);
  if (words.length < 3) return [clean, ""];

  let best = -1;
  let score = Infinity;
  words.forEach((word, i) => {
    if (i === 0) return;
    const at = words.slice(0, i).join(" ").length / clean.length;
    if (at < 0.3 || at > 0.8) return;
    const comma = words[i - 1].endsWith(",");
    const hinge = HINGES.has(word.toLowerCase());
    // "Marketing, websites and stores that …": a comma or "and" inside a list is a weaker turn.
    const cost = Math.abs(at - 0.56) + (hinge ? (word.toLowerCase() === "and" ? 0.2 : 0) : comma ? 0.08 : 0.35);
    if (cost < score) {
      score = cost;
      best = i;
    }
  });
  return best < 1 ? [clean, ""] : [words.slice(0, best).join(" "), words.slice(best).join(" ")];
}

/**
 * The inside of a large headline in the site's two voices. Put it in the heading element:
 * `<h2 className="display-1" data-m="lines"><Voices text={title} /></h2>`.
 * With `rise` it enters by itself with the page (banners); elsewhere the motion engine does it.
 */
export function Voices({
  text,
  rise = false,
  indent = false,
  className,
}: {
  text: string;
  rise?: boolean;
  /** Sets the answer in from the left edge. */
  indent?: boolean;
  className?: string;
}) {
  const [first, second] = splitVoices(text);
  const wrap = (node: React.ReactNode, i: number) =>
    rise ? (
      <span className="rise" style={{ "--i": i } as React.CSSProperties}>
        <span>{node}</span>
      </span>
    ) : (
      node
    );
  return (
    <>
      <span className={cn("block", className)}>{wrap(first, 0)}</span>
      {second ? (
        <>
          {" "}
          <span className={cn("voice-serif block", indent && "pl-[0.9em]", className)}>{wrap(second, 1)}</span>
        </>
      ) : null}
    </>
  );
}

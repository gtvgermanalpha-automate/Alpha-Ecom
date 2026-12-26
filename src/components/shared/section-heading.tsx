import * as React from "react";

import { cn } from "@/lib/utils";
import { Reveal } from "@/components/shared/reveal";
import { WordReveal } from "@/components/shared/word-reveal";
import { RichInline } from "@/components/shared/rich-text";

/** Eyebrow + title + optional description used at the top of sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  inverted = false,
  className,
  titleClassName,
  as: TitleTag = "h2",
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: React.ReactNode;
  align?: "center" | "left";
  inverted?: boolean;
  className?: string;
  titleClassName?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <Reveal
      className={cn(
        "flex flex-col gap-5",
        align === "center" ? "mx-auto max-w-3xl items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow ? (
        <span className={cn("eyebrow", inverted && "eyebrow-light")}>{eyebrow}</span>
      ) : null}
      <TitleTag
        className={cn(
          "display-2",
          inverted ? "text-white" : "text-navy",
          titleClassName
        )}
      >
        {typeof title === "string" ? <TwoTone text={title} /> : title}
      </TitleTag>
      {description ? (
        <p
          className={cn(
            "lead max-w-2xl",
            inverted ? "text-white/70" : "text-muted-foreground"
          )}
        >
          {typeof description === "string" ? <RichInline text={description} light={inverted} /> : description}
        </p>
      ) : null}
    </Reveal>
  );
}

/**
 * Two-tone headline in the style of the reference: when a title has two
 * sentences ("Six marketplaces. One expert team."), the first one takes the
 * brand accent and the rest stays navy. Single-sentence titles are unchanged.
 */
export function TwoTone({ text }: { text: string }) {
  const m = /^(.+?[.!?])\s+(.+)$/.exec(text.trim());
  return <WordReveal parts={m ? [{ text: m[1], accent: true }, { text: m[2] }] : [{ text }]} />;
}

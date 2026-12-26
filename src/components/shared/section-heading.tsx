import * as React from "react";

import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/** Eyebrow + title + optional description used at the top of sections. */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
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
    <div
      className={cn(
        "flex flex-col gap-4",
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
          inverted ? "text-white" : "text-ink",
          titleClassName
        )}
        data-m="lines"
      >
        {typeof title === "string" ? <Voices text={title} /> : title}
      </TitleTag>
      {description ? (
        <p
          className={cn(
            "lead max-w-2xl",
            inverted ? "text-white/75" : "text-ink-soft"
          )}
        >
          {typeof description === "string" ? <RichInline text={description} light={inverted} /> : description}
        </p>
      ) : null}
    </div>
  );
}

"use client";

import * as React from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

import { cn } from "@/lib/utils";

export type TextPart = { text: string; accent?: boolean };

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * Headline reveal in the style of the reference: each word rises out of its
 * own clip as the heading scrolls into view, a few hundredths of a second
 * apart. Screen readers get the plain sentence; with reduced motion the words
 * are simply there.
 */
export function WordReveal({ parts }: { parts: TextPart[] }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const reduce = useReducedMotion();

  const words = parts.flatMap((part) =>
    part.text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => ({ word, accent: part.accent }))
  );
  const sentence = words.map((w) => w.word).join(" ");

  return (
    <span ref={ref}>
      <span className="sr-only">{sentence}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <React.Fragment key={i}>
            {/* The clip is a little taller than the line so descenders are not cut off. */}
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-bottom">
              <motion.span
                className={cn("inline-block will-change-transform", w.accent && "tone-accent")}
                initial={reduce ? false : { y: "108%" }}
                animate={reduce || inView ? { y: 0 } : { y: "108%" }}
                transition={{ duration: 0.75, ease: EASE, delay: Math.min(i * 0.035, 0.5) }}
              >
                {w.word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </React.Fragment>
        ))}
      </span>
    </span>
  );
}

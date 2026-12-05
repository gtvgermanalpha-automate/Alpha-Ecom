"use client";

import * as React from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

/**
 * The changing word in the hero headline. The word sits on its own line, so a
 * longer or shorter name never reflows the rest of the heading.
 * With reduced motion the words still change, without the slide.
 */
export function HeroRotator({ words, interval = 2400 }: { words: string[]; interval?: number }) {
  const [index, setIndex] = React.useState(0);
  const reduce = useReducedMotion();

  React.useEffect(() => {
    if (words.length < 2) return;
    const id = window.setInterval(() => setIndex((i) => (i + 1) % words.length), interval);
    return () => window.clearInterval(id);
  }, [words.length, interval]);

  const word = words[index] ?? "";

  return (
    <span className="relative inline-flex overflow-hidden align-bottom">
      {/* Screen readers get the full list once instead of a word that keeps changing. */}
      <span className="sr-only">{words.join(", ")}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={word}
          aria-hidden
          className="tone-accent-dark inline-block whitespace-nowrap"
          initial={reduce ? { opacity: 0 } : { y: "0.5em", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          // Leave quickly, arrive a little slower: the line is never empty for long.
          exit={
            reduce
              ? { opacity: 0, transition: { duration: 0.08 } }
              : { y: "-0.3em", opacity: 0, transition: { duration: 0.14, ease: [0.4, 0, 1, 1] } }
          }
          transition={{ duration: reduce ? 0.12 : 0.3, ease: [0.22, 1, 0.36, 1] }}
        >
          {word}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

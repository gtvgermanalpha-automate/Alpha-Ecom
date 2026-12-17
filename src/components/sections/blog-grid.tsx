"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";

import { cn } from "@/lib/utils";
import { insights } from "@/lib/content";
import { BlogCard } from "@/components/shared/blog-card";
import { Reveal } from "@/components/shared/reveal";

const EASE = [0.22, 1, 0.36, 1] as const;

/**
 * The article listing with topic filters, in the portfolio grid's manner:
 * the newest article leads the unfiltered view as a wide card, and picking
 * a topic shows everything written on it.
 */
export function BlogGrid() {
  const topics = React.useMemo(
    () => ["All", ...Array.from(new Set(insights.map((p) => p.category).filter(Boolean)))],
    []
  );
  const [topic, setTopic] = React.useState("All");
  const all = topic === "All";
  const filtered = all ? insights : insights.filter((p) => p.category === topic);
  const [lead, ...rest] = filtered;
  const gridPosts = all ? rest : filtered;

  return (
    <>
      <div className="mb-10 flex flex-wrap justify-center gap-2.5">
        {topics.map((t) => {
          const isActive = t === topic;
          return (
            <button
              key={t}
              type="button"
              aria-pressed={isActive}
              onClick={() => setTopic(t)}
              className={cn(
                "cursor-pointer rounded-lg px-4 py-2 text-sm font-semibold transition-colors duration-200",
                isActive
                  ? "bg-midnight text-white"
                  : "border border-aster-200 bg-surface text-navy hover:border-navy"
              )}
            >
              {t}
            </button>
          );
        })}
      </div>

      {all && lead ? (
        <Reveal className="mb-12">
          <BlogCard post={lead} featured />
        </Reveal>
      ) : null}

      <motion.div layout className="grid gap-x-7 gap-y-10 md:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {gridPosts.map((post) => (
            <motion.div
              key={post.slug ?? post.title}
              layout
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              <BlogCard post={post} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}

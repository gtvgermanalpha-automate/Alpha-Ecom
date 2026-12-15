import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { buttonLabels, type Insight } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Blog/insight preview card — links to the full article at /blog/[slug].
 *
 * - `featured` lays it out wide, picture beside the text, for the lead article.
 * - `compact` makes a shorter card for the carousel: a lower picture, tighter
 *   spacing, and the title and summary held to two lines each.
 * - `tabIndex` lets a carousel keep its repeated copies out of the Tab order.
 */
export function BlogCard({
  post,
  featured = false,
  compact = false,
  tabIndex,
}: {
  post: Insight;
  featured?: boolean;
  compact?: boolean;
  tabIndex?: number;
}) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      tabIndex={tabIndex}
      className={cn(
        "surface surface-hover card-navy card-lift group flex h-full flex-col overflow-hidden",
        featured && "md:flex-row"
      )}
    >
      <div
        className={cn(
          "relative overflow-hidden",
          featured
            ? "aspect-[16/10] border-b border-luster-100 md:aspect-auto md:min-h-[21rem] md:w-[56%] md:border-b-0 md:border-r"
            : cn("border-b border-luster-100", compact ? "aspect-[2/1]" : "aspect-[16/10]")
        )}
      >
        <Image
          src={post.image}
          alt={post.imageAlt?.trim() || post.title}
          fill
          sizes={featured ? "(max-width: 768px) 100vw, 56vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-midnight/55 via-transparent to-transparent" aria-hidden />
      </div>

      <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-6", featured && "justify-center md:p-9")}>
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
          {featured ? <span className="card-tag">{buttonLabels.featured}</span> : null}
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <Clock className="size-3.5" />
            {post.readingTime}
          </span>
        </div>
        <h3
          className={cn(
            "font-bold leading-snug text-navy",
            featured
              ? "mt-4 text-[clamp(1.5rem,1.2rem+1.2vw,2.125rem)] leading-[1.15] tracking-tight"
              : compact
                ? "mt-2 line-clamp-2 text-lg"
                : "mt-2 text-xl"
          )}
        >
          {post.title}
        </h3>
        <p
          className={cn(
            "leading-relaxed text-muted-foreground",
            featured ? "mt-4 text-base" : "mt-2 text-sm",
            compact && "line-clamp-2"
          )}
        >
          {post.excerpt}
        </p>
        <span className={cn("inline-flex items-center gap-2 text-sm font-semibold text-navy", featured ? "mt-7" : compact ? "mt-4" : "mt-5")}>
          {buttonLabels.readMore}
          <span className="arrow-badge bg-habanero text-midnight transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRight className="size-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

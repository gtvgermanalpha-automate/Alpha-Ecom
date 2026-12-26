import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { buttonLabels, type Insight } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";

/**
 * Blog/insight preview card — links to the full article at /blog/[slug].
 *
 * - `featured` lays it out wide, picture beside the text on large screens, for the lead article.
 * - `compact` makes a shorter card for the carousel: tighter spacing, and the
 *   title and summary held to two lines each.
 * - The picture always fills its 16:9 frame; see the comment on the frame.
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
        featured && "xl:flex-row"
      )}
    >
      {/* The picture always fills the frame, whatever its shape. The frame is 16:9, the shape
          of the designed covers, so those show whole; other shapes are trimmed at the edges.
          Beside the text (featured, large screens) the frame is never shorter than 16:9. */}
      <div
        className={cn(
          "relative isolate aspect-video overflow-hidden border-b border-luster-100 bg-accent-fill",
          featured && "xl:w-[56%] xl:shrink-0 xl:border-b-0 xl:border-r"
        )}
      >
        <Image
          src={post.image}
          alt={post.imageAlt?.trim() || post.title}
          fill
          sizes={featured ? "(max-width: 1280px) 100vw, 56vw" : "(max-width: 768px) 100vw, 33vw"}
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className={cn("flex flex-1 flex-col", compact ? "p-5" : "p-6", featured && "justify-center xl:p-9")}>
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
            featured ? "mt-4 text-base xl:line-clamp-3" : "mt-2 text-sm",
            compact && "line-clamp-2"
          )}
        >
          <RichInline text={post.excerpt} links={false} />
        </p>
        <span className={cn("inline-flex items-center gap-2 text-sm font-semibold text-navy", featured ? "mt-7" : compact ? "mt-4" : "mt-5")}>
          {buttonLabels.readMore}
          <span className="arrow-badge bg-accent-fill text-white transition-transform duration-200 group-hover:translate-x-1">
            <ArrowRight className="size-3.5" />
          </span>
        </span>
      </div>
    </Link>
  );
}

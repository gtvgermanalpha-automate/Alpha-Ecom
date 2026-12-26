import type { Insight } from "@/lib/content";
import { cn } from "@/lib/utils";

/** What a list shows of an article, so lists in the browser never carry the article text. */
export type ArticleCard = Pick<Insight, "slug" | "title" | "category" | "readingTime" | "excerpt" | "image" | "imageAlt" | "date">;

export const articleCard = ({ slug, title, category, readingTime, excerpt, image, imageAlt, date }: Insight): ArticleCard => ({
  slug,
  title,
  category,
  readingTime,
  excerpt,
  image,
  imageAlt,
  date,
});

/** Topic, reading time and, where the article has one, its date. */
export function ArticleMeta({ post, className }: { post: ArticleCard; className?: string }) {
  return (
    <p className={cn("flex flex-wrap gap-x-5 gap-y-1 text-[0.9375rem] text-ink-soft", className)}>
      {post.category ? <span className="text-accent-ink">{post.category}</span> : null}
      {post.readingTime ? <span>{post.readingTime}</span> : null}
      {post.date?.trim() ? <span>{post.date}</span> : null}
    </p>
  );
}

import Image from "next/image";
import Link from "next/link";

import type { Insight } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";

/** What a card shows, so lists in the browser never carry the article text. */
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

/** An article in a list: cover, topic, title and summary. The covers are designed at 16:9, so they show whole. */
export function BlogCard({ post, large = false }: { post: ArticleCard; large?: boolean }) {
  return (
    <article className="group relative">
      <div className="frame relative aspect-video overflow-hidden rounded-2xl bg-wash">
        {post.image ? (
          <Image
            src={post.image}
            alt=""
            fill
            sizes={large ? "(min-width: 768px) 540px, 100vw" : "(min-width: 1024px) 350px, (min-width: 768px) 50vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
          />
        ) : null}
      </div>
      <ArticleMeta post={post} className="mt-5" />
      <h3
        className={cn("mt-2 break-words text-ink", large ? "display-3" : "text-xl font-semibold leading-snug tracking-tight")}
      >
        <Link
          href={`/blog/${post.slug}`}
          className="decoration-line-strong decoration-2 underline-offset-[5px] after:absolute after:inset-0 after:rounded-2xl group-hover:underline"
        >
          {post.title}
        </Link>
      </h3>
      <p className="mt-2.5 line-clamp-3 leading-relaxed text-ink-soft">
        <RichInline text={post.excerpt ?? ""} links={false} />
      </p>
    </article>
  );
}

/** Topic, reading time and, where the article has one, its date. */
export function ArticleMeta({ post, className }: { post: ArticleCard; className?: string }) {
  return (
    <p className={cn("flex flex-wrap gap-x-4 gap-y-1 text-[0.9375rem] text-ink-soft", className)}>
      {post.category ? <span className="font-medium text-accent-ink">{post.category}</span> : null}
      {post.readingTime ? <span>{post.readingTime}</span> : null}
      {post.date?.trim() ? <span>{post.date}</span> : null}
    </p>
  );
}

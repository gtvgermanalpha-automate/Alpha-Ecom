import Image from "next/image";
import Link from "next/link";

import type { Insight } from "@/lib/content";
import { cn } from "@/lib/utils";

/** A guide in a list. `wide` is the lead article: picture beside the text on large screens. */
export function ArticleCard({ post, wide }: { post: Insight; wide?: boolean }) {
  return (
    <article className={cn("group relative", !wide && "max-sm:grid max-sm:grid-cols-[7.5rem_1fr] max-sm:items-start max-sm:gap-4", wide && "grid items-center gap-7 lg:grid-cols-12 lg:gap-14")}>
      <div className={cn("relative aspect-video overflow-hidden rounded-[10px] bg-mist", !wide && "max-sm:aspect-[4/3] max-sm:rounded-lg", wide && "lg:col-span-7")}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={wide ? "(max-width: 1024px) 100vw, 780px" : "(max-width: 640px) 240px, (max-width: 1024px) 50vw, 420px"}
          className="object-cover transition-transform duration-700 ease-[var(--ease)] group-hover:scale-[1.035]"
        />
      </div>
      <div className={cn(wide ? "lg:col-span-5" : "sm:mt-5")}>
        <h3 className={wide ? "t-h2" : "t-h4 max-sm:text-[1.0625rem] max-sm:leading-snug"}>
          <Link href={`/blog/${post.slug}`} className="after:absolute after:inset-0 group-hover:text-volt">
            {post.title}
          </Link>
        </h3>
        {wide ? <p className="t-lead mt-4 text-body">{post.excerpt}</p> : null}
        <p className="t-note mt-2 text-body sm:mt-3">
          {post.category}, {post.readingTime}
        </p>
      </div>
    </article>
  );
}

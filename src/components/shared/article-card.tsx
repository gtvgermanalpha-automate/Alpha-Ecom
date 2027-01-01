import Image from "next/image";
import Link from "next/link";

import type { Insight } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";

/** A guide in a list. `wide` is the lead article: a large picture with the text beside it on large screens. */
export function ArticleCard({ post, wide }: { post: Insight; wide?: boolean }) {
  return (
    <article className={cn("group relative", wide && "grid items-end gap-x-12 gap-y-7 lg:grid-cols-12")}>
      <div className={cn("relative aspect-video overflow-clip bg-stone", wide ? "rounded-[var(--round)] lg:col-span-8" : "rounded-[clamp(1.25rem,2vw,2rem)]")}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={wide ? "(max-width: 1024px) 100vw, 930px" : "(max-width: 768px) 100vw, (max-width: 1536px) 48vw, 700px"}
          className="object-cover transition-transform duration-1000 ease-[var(--ease)] group-hover:scale-[1.045]"
        />
        <span className="absolute bottom-4 right-4 grid size-12 translate-y-2 place-items-center rounded-full bg-stone text-ink opacity-0 transition duration-500 ease-[var(--ease)] group-focus-within:translate-y-0 group-focus-within:opacity-100 group-hover:translate-y-0 group-hover:opacity-100" aria-hidden>
          <svg viewBox="0 0 20 20" className="size-5" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 10h12M11 5l5 5-5 5" /></svg>
        </span>
      </div>
      <div className={cn(wide ? "lg:col-span-4 lg:pb-2" : "mt-5")}>
        <h3 className={wide ? "t-h2" : "t-h3"}>
          <Link href={`/blog/${post.slug}`} className="svc-link !bg-[length:0_2px] after:absolute after:inset-0 group-hover:!bg-[length:100%_2px]">
            {post.title}
          </Link>
        </h3>
        {wide ? <p className="t-lead mt-4 text-body"><RichInline text={post.excerpt} links={false} /></p> : null}
        <p className="t-small mt-3 text-body">
          {post.category}, {post.readingTime}
        </p>
      </div>
    </article>
  );
}

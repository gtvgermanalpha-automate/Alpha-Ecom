import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";

import { type Insight } from "@/lib/content";
import { Badge } from "@/components/ui/badge";

/** Blog/insight preview card — links to the full article at /blog/[slug]. */
export function BlogCard({ post }: { post: Insight }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="surface surface-hover tilt group flex h-full flex-col overflow-hidden"
    >
      <div className="relative aspect-[16/10] overflow-hidden border-b border-luster-100">
        <Image
          src={post.image}
          alt={post.title}
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <Badge variant="secondary" className="absolute left-4 top-4">
          {post.category}
        </Badge>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
          <Clock className="size-3.5" />
          {post.readingTime}
        </span>
        <h3 className="mt-2 text-xl font-bold leading-snug text-navy">
          {post.title}
        </h3>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{post.excerpt}</p>
        <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-navy">
          Read more
          <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

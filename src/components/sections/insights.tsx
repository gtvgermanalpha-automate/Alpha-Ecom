import Image from "next/image";
import Link from "next/link";

import { buttonLabels, insights, sectionCopy } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";

/** Home page: the newest article large, the next ones as a reading list, and the topics. */
export function Insights() {
  const posts = insights.filter((p) => p.slug);
  const [lead, ...rest] = posts;
  if (!lead) return null;
  const list = rest.slice(0, 4);
  const topics = [...new Set(posts.map((p) => p.category).filter(Boolean))];

  return (
    <Section tone="white" id="insights">
      <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          title={sectionCopy.insights.title}
          description={sectionCopy.insights.description}
          className="max-w-[38rem]"
        />
        <Button asChild variant="outline" size="lg" className="shrink-0 self-start sm:self-auto">
          <Link href="/blog">{buttonLabels.viewAllArticles}</Link>
        </Button>
      </div>

      {topics.length > 1 ? (
        <nav aria-label="Article topics" className="mt-8">
          <ul className="flex flex-wrap gap-2">
            {topics.map((topic) => (
              <li key={topic}>
                <Link
                  href={`/blog?category=${encodeURIComponent(topic)}`}
                  className="inline-flex min-h-10 items-center rounded-lg bg-wash px-3.5 text-sm font-medium text-ink transition-colors hover:bg-petrol-800 hover:text-white"
                >
                  {topic}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}

      <div className="mt-10 grid gap-x-14 gap-y-10 lg:grid-cols-12">
        <article className="lg:col-span-7">
          <Link href={`/blog/${lead.slug}`} className="group block rounded-2xl">
            <div className="frame relative block aspect-video overflow-hidden rounded-2xl bg-wash">
              <Image
                src={lead.image}
                alt=""
                fill
                sizes="(min-width: 1024px) 660px, 100vw"
                className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </div>
            <div className="mt-6 flex flex-wrap gap-x-4 text-sm text-ink-soft">
              <div className="font-medium text-accent-ink">{lead.category}</div>
              <div>{lead.readingTime}</div>
            </div>
            <h3 className="display-3 mt-2.5 text-ink decoration-line-strong decoration-2 underline-offset-[6px] group-hover:underline">
              {lead.title}
            </h3>
            <div className="mt-3 line-clamp-3 max-w-[38rem] leading-relaxed text-ink-soft">
              <RichInline text={lead.excerpt} links={false} />
            </div>
          </Link>
        </article>

        {list.length ? (
          <ul className="border-t border-line lg:col-span-5">
            {list.map((post) => (
              <li key={post.slug} className="border-b border-line">
                <Link href={`/blog/${post.slug}`} className="group grid grid-cols-[minmax(0,1fr)_7rem] items-center gap-6 py-5 sm:grid-cols-[minmax(0,1fr)_9rem]">
                  <div>
                    <div className="flex flex-wrap gap-x-4 text-sm text-ink-soft">
                      <div className="font-medium text-accent-ink">{post.category}</div>
                      <div>{post.readingTime}</div>
                    </div>
                    <h3 className="mt-1.5 line-clamp-3 text-lg font-semibold leading-snug tracking-tight text-ink decoration-line-strong underline-offset-4 group-hover:underline">
                      {post.title}
                    </h3>
                  </div>
                  <div className="frame relative block aspect-video overflow-hidden rounded-lg bg-wash">
                    <Image src={post.image} alt="" fill sizes="144px" className="object-cover" />
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </Section>
  );
}

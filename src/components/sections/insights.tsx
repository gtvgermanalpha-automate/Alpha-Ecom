import Image from "next/image";
import Link from "next/link";

import { buttonLabels, insights, sectionCopy } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";

/** Home page: the newest article with its cover running off the page, the next ones as an index. */
export function Insights() {
  const posts = insights.filter((p) => p.slug);
  const [lead, ...rest] = posts;
  if (!lead) return null;
  const list = rest.slice(0, 5);
  const { title, description } = sectionCopy.insights;

  return (
    <section id="insights" className="overflow-clip py-[clamp(5rem,10vw,10rem)]">
      <Container size="wide">
        <h2 className="display-1 max-w-[14ch]" data-m="lines">
          <Voices text={title} />
        </h2>
        <div className="mt-6 flex flex-wrap items-end justify-between gap-6">
          <p className="lead max-w-[34rem] text-ink-soft">
            <RichInline text={description} />
          </p>
          <Link href="/blog" className="text-link">
            {buttonLabels.viewAllArticles}
          </Link>
        </div>
      </Container>

      <div className="mt-[clamp(3rem,6vw,6rem)] grid gap-x-[clamp(2rem,5vw,6rem)] gap-y-14 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)]">
        <article data-shared-scope>
          <Link href={`/blog/${lead.slug}`} className="group block" data-tag="Read the article">
            <div data-m="cut" className="overflow-hidden">
              <div className="slab-r relative w-full bg-wash" style={{ "--ar": 1.778 } as React.CSSProperties} data-shared>
                <Image src={lead.image} alt="" fill sizes="(min-width: 1024px) 57vw, 100vw" className="object-cover" />
              </div>
            </div>
            <div className="max-w-[46rem] pl-[clamp(1.25rem,2.6vw,3rem)] pr-5">
              <p className="mt-7 flex gap-5 text-[0.9375rem] text-ink-soft">
                <span className="text-accent-ink">{lead.category}</span>
                <span>{lead.readingTime}</span>
              </p>
              <h3 className="display-2 is-compact mt-3">{lead.title}</h3>
              <p className="mt-4 line-clamp-3 max-w-[38rem] leading-relaxed text-ink-soft">
                <RichInline text={lead.excerpt} links={false} />
              </p>
            </div>
          </Link>
        </article>
        {list.length ? (
          <ul className="index-list px-[clamp(1.25rem,2.6vw,3rem)] lg:pl-0">
            {list.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`} className="index-row">
                  <h3 className="text-[1.3125rem] font-normal leading-[1.25] tracking-[-0.03em]">{post.title}</h3>
                  <span className="mt-2 flex gap-5 text-[0.9375rem] text-ink-soft">
                    <span className="text-accent-ink">{post.category}</span>
                    <span>{post.readingTime}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </div>
    </section>
  );
}

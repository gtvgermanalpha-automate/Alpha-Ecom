import Image from "next/image";
import Link from "next/link";

import { categories, sectionCopy } from "@/lib/content";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { RichInline } from "@/components/shared/rich-text";

/** Our Story: the three areas one team covers, each a row that leads to its services. */
export function StoryAreas() {
  return (
    <Section tone="white">
      <SectionHeading
        title={sectionCopy.services.title}
        description={sectionCopy.services.description}
        className="max-w-[46rem]"
      />
      <ul className="mt-12 border-t border-line lg:mt-16">
        {categories.map((c) => (
          <li
            key={c.key}
            className="group relative grid items-center gap-x-12 gap-y-5 border-b border-line py-8 md:grid-cols-[minmax(0,15rem)_minmax(0,1fr)] lg:grid-cols-[minmax(0,17rem)_minmax(0,1fr)_minmax(0,1fr)] lg:py-10"
          >
            {c.heroPoster ? (
              <div className="frame relative aspect-video overflow-hidden rounded-2xl bg-petrol-800 md:row-span-2 md:aspect-[3/2] lg:row-span-1">
                <Image
                  src={c.heroPoster}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 272px, 100vw"
                  className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.03]"
                />
              </div>
            ) : null}
            <h3 className="display-3 text-ink">
              <Link
                href={c.href}
                className="decoration-line-strong decoration-2 underline-offset-[6px] after:absolute after:inset-0 group-hover:underline"
              >
                {c.name}
              </Link>
            </h3>
            <p className="max-w-[30rem] leading-relaxed text-ink-soft">
              <RichInline text={c.description ?? ""} links={false} />
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
}

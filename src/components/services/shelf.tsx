import { cn } from "@/lib/utils";
import { Section } from "@/components/shared/section";
import {
  columnsFor,
  flushClass,
  Head,
  HeadWithShot,
  ItemIcon,
  ItemText,
  ItemTitle,
  Outro,
  SectionShot,
  type LayoutProps,
} from "@/components/services/parts";

/*
  E-commerce pages read like a shop: points stand on shelves, and the process looks like the
  tracking page of a parcel.
*/

/** The full scope: rows of points, each row standing on its own shelf. */
export function ShelfScope({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3">
        {items.map((item, i) => (
          <li key={i} className="shelf-item relative grid grid-cols-[3rem_minmax(0,1fr)] content-start gap-x-4 py-7 sm:block sm:pb-9 sm:pr-10 sm:pt-10">
            <span className="grid size-12 place-items-center rounded-lg bg-surface">
              <ItemIcon item={item} />
            </span>
            <div className="sm:mt-5">
              <h3 className="text-xl leading-snug">
                <ItemTitle item={item} />
              </h3>
              <ItemText item={item} tone={tone} className="mt-2" />
            </div>
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}

function ListRows({ items, tone, className }: Pick<LayoutProps, "items" | "tone"> & { className?: string }) {
  return (
    <ul className={cn("border-t border-line", className)}>
      {items.map((item, i) => (
        <li key={i} className="relative grid grid-cols-[1.5rem_minmax(0,1fr)] gap-x-5 border-b border-line py-6">
          <ItemIcon item={item} className="mt-0.5" />
          <div>
            <h3 className="text-xl leading-snug">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-1.5" />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** With a picture it leads on the left and stays in view; without one the heading does. */
export function ShelfList({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  const picture = Boolean(section.image?.trim());
  return (
    <Section tone={tone} className={flushClass(flush)}>
      {picture ? (
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
          <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:col-start-2 lg:row-start-1" />
          <div className="lg:col-start-1 lg:row-span-2 lg:row-start-1">
            <SectionShot section={section} className="lg:sticky lg:top-28" />
          </div>
          <div className="lg:col-start-2 lg:row-start-2">
            <ListRows items={items} tone={tone} />
            <Outro section={section} tone={tone} slug={slug} className="mt-8" />
          </div>
        </div>
      ) : (
        <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
          <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
            <Outro section={section} tone={tone} slug={slug} className="mt-8" />
          </Head>
          <ListRows items={items} tone={tone} className="lg:col-span-7" />
        </div>
      )}
    </Section>
  );
}

/** A few reasons side by side, ruled in the store's own colour. */
export function ShelfReasons({ section, items, tone, flush, eyebrow, slug, accent }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <HeadWithShot section={section} eyebrow={eyebrow} tone={tone} />
      <ul className={cn("mt-12 grid gap-x-8 gap-y-9", columnsFor(items.length))}>
        {items.map((item, i) => (
          <li key={i} className="relative pt-6">
            <span
              aria-hidden
              className="absolute left-0 top-0 h-1 w-12 rounded-full bg-accent-ink"
              style={accent?.trim() ? { backgroundColor: accent } : undefined}
            />
            <h3 className="text-lg leading-snug">
              <ItemTitle item={item} />
            </h3>
            <ItemText item={item} tone={tone} className="mt-2" />
          </li>
        ))}
      </ul>
      <Outro section={section} tone={tone} slug={slug} />
    </Section>
  );
}

/** The process as a parcel's tracking line, read from top to bottom. */
export function ShelfSteps({ section, items, tone, flush, eyebrow, slug }: LayoutProps) {
  return (
    <Section tone={tone} className={flushClass(flush)}>
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-12">
        <Head section={section} eyebrow={eyebrow} tone={tone} compact className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
          <SectionShot section={section} sizes="(min-width: 1024px) 28rem, 100vw" className="mt-8" />
          <Outro section={section} tone={tone} slug={slug} className="mt-8" />
        </Head>
        <ol className="track lg:col-span-7">
          {items.map((item, i) => (
            <li key={i} className="track-step">
              <span className="track-stop" aria-hidden>
                {i + 1}
              </span>
              <div>
                <h3 className="pt-1.5 text-xl leading-snug">
                  <ItemTitle item={item} />
                </h3>
                <ItemText item={item} tone={tone} className="mt-2" />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  );
}

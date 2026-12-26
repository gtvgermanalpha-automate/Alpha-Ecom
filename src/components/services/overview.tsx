import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";

import { contactHref, serviceCopy, type CategoryKey, type Marketplace } from "@/lib/content";
import { cn } from "@/lib/utils";
import { BackdropClip } from "@/components/shared/backdrop-clip";
import { Clip } from "@/components/shared/clip";
import { RichInline } from "@/components/shared/rich-text";
import { Section } from "@/components/shared/section";
import { Button } from "@/components/ui/button";
import { serviceMedia, storeLogo } from "@/components/services/media";
import { ScreenshotFrame } from "@/components/services/parts";

const screenshotOf = (m: Marketplace) => m.screenshot?.trim() || "";
const screenshotAlt = (m: Marketplace) => m.screenshotAlt?.trim() || `${m.name} screenshot`;

/** True when the banner shows the service's screenshot, so the overview shows something else. */
const screenshotInBanner = (m: Marketplace, area: CategoryKey) =>
  Boolean(screenshotOf(m)) && (area === "ecommerce" || (area === "marketing" && !serviceMedia(m).ownClip));

/**
 * The right half of the banner on marketing and e-commerce pages. Undefined means the banner
 * shows the service's clip by itself.
 */
export function bannerAside(m: Marketplace, area: CategoryKey) {
  const { video, poster } = serviceMedia(m);
  const inBanner = screenshotInBanner(m, area);
  const shot = (
    <ScreenshotFrame
      src={screenshotOf(m)}
      alt={screenshotAlt(m)}
      priority
      sizes="(min-width: 1024px) 35rem, 100vw"
      className="border-transparent"
    />
  );
  if (area === "marketing") return inBanner ? shot : undefined;
  if (area === "software") return undefined;

  // A screenshot already shows whose store it is; a clip gets the store's sign.
  const logo = inBanner ? null : storeLogo(m);
  return (
    <div className="relative">
      {inBanner ? (
        shot
      ) : (
        <div className="frame frame-light relative isolate aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={poster} alt="" fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="-z-20 object-cover" />
          <BackdropClip src={video} label={serviceCopy(m).mediaCaption} />
        </div>
      )}
      {logo ? (
        // The store's sign, hung over the lower edge of the window.
        <span className="absolute -bottom-7 left-5 z-10 grid h-20 w-40 place-items-center rounded-2xl bg-white px-6 py-4 shadow-raise sm:left-8 sm:h-24 sm:w-52">
          <span className="relative block size-full">
            <Image src={logo} alt={`${m.name} logo`} fill sizes="13rem" className="object-contain" />
          </span>
        </span>
      ) : null}
    </div>
  );
}

function Copy({ m, className }: { m: Marketplace; className?: string }) {
  const copy = serviceCopy(m);
  const intro = (m.intro ?? []).filter((p) => p.trim());
  const text = intro.length ? intro : [m.description];
  return (
    <div className={className}>
      <div className="max-w-2xl space-y-5">
        {text.map((p, i) => (
          <p
            key={i}
            className={
              i === 0 ? "text-xl font-medium leading-relaxed tracking-tight text-ink" : "text-lg leading-relaxed text-ink-soft"
            }
          >
            <RichInline text={p} />
          </p>
        ))}
      </div>
      <Button asChild size="xl" className="mt-9 h-auto min-h-14 max-w-full whitespace-normal py-3">
        <Link href={contactHref(m.slug)}>{copy.ctaLabel}</Link>
      </Button>
    </div>
  );
}

/** First block under the banner: what the service is, its button and its headline features. */
export function ServiceOverview({
  m,
  area,
  showFeatures,
}: {
  m: Marketplace;
  area: CategoryKey;
  /** False when the page's only section is the feature list itself. */
  showFeatures: boolean;
}) {
  const copy = serviceCopy(m);
  const media = serviceMedia(m);
  const features = showFeatures ? (m.features ?? []).filter((f) => f.trim()) : [];
  const shot = screenshotOf(m) && !screenshotInBanner(m, area);

  if (area === "software") {
    const aside = Boolean(shot || features.length);
    return (
      <Section tone="white">
        <div className="grid items-start gap-x-16 gap-y-12 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-6" : "lg:col-span-9"}>
            <h2 className="display-2">{copy.overviewTitle}</h2>
            <Copy m={m} className="mt-7" />
          </div>
          {aside ? (
            <div className="lg:col-span-6">
              {shot ? <ScreenshotFrame src={screenshotOf(m)} alt={screenshotAlt(m)} /> : null}
              {features.length ? (
                <ul className={cn("divide-y divide-line rounded-2xl border border-line-strong", shot && "mt-6")}>
                  {features.map((f, i) => (
                    <li key={i} className="flex gap-4 px-6 py-5 text-lg font-medium leading-snug text-ink">
                      <Check className="mt-1 size-5 shrink-0 text-accent-ink" aria-hidden />
                      {f}
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          ) : null}
        </div>
      </Section>
    );
  }

  if (area === "ecommerce") {
    // The banner shows the store's screenshot, so its clip opens the overview; otherwise the clip is up there.
    const clip = screenshotInBanner(m, area);
    return (
      <Section tone="white">
        <div className="grid items-start gap-x-16 gap-y-10 lg:grid-cols-12">
          <div className={clip ? "lg:order-2 lg:col-span-6" : "lg:col-span-5"}>
            <h2 className="display-2">{copy.overviewTitle}</h2>
            {clip ? <Copy m={m} className="mt-7" /> : null}
          </div>
          {clip ? (
            <Clip
              src={media.video}
              poster={media.poster}
              label={copy.mediaCaption}
              className="frame aspect-[4/3] rounded-2xl lg:sticky lg:top-28 lg:col-span-6 lg:aspect-square"
              controlClassName="bottom-4 right-4 z-10 size-11"
            />
          ) : (
            <Copy m={m} className="lg:col-span-7" />
          )}
        </div>
        <Features items={features} />
      </Section>
    );
  }

  return (
    <Section tone="white">
      <div className="grid gap-x-16 gap-y-7 lg:grid-cols-12">
        <h2 className="display-2 lg:col-span-5">{copy.overviewTitle}</h2>
        <Copy m={m} className="lg:col-span-7" />
      </div>
      {shot ? <ScreenshotFrame src={screenshotOf(m)} alt={screenshotAlt(m)} sizes="72rem" className="mt-12" /> : null}
      <Features items={features} />
    </Section>
  );
}

/** Headline features on one ruled line. */
function Features({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ul className="mt-14 grid gap-x-10 border-y border-line sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none">
      {items.map((f, i) => (
        <li key={i} className="flex gap-3 border-t border-line py-4 font-medium leading-snug text-ink first:border-t-0 sm:py-6 sm:[&:nth-child(2)]:border-t-0 lg:border-t-0">
          <Check className="mt-0.5 size-4.5 shrink-0 text-accent-ink" aria-hidden />
          {f}
        </li>
      ))}
    </ul>
  );
}

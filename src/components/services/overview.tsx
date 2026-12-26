import * as React from "react";
import Image from "next/image";
import Link from "next/link";

import { contactHref, serviceCopy, type CategoryKey, type Marketplace } from "@/lib/content";
import { cn } from "@/lib/utils";
import { RichInline } from "@/components/shared/rich-text";
import { Voices } from "@/components/type/voices";
import { Button } from "@/components/ui/button";
import { DEPTH } from "@/components/services/blueprint";
import { storeLogo, type ServiceMedia } from "@/components/services/media";
import { Band, Picture } from "@/components/services/parts";

const screenshotOf = (m: Marketplace) => m.screenshot?.trim() || "";
const screenshotAlt = (m: Marketplace) => m.screenshotAlt?.trim() || `${m.name} screenshot`;

function Copy({ m, first, className }: { m: Marketplace; /** Class of the opening paragraph. */ first: string; className?: string }) {
  const copy = serviceCopy(m);
  const intro = (m.intro ?? []).filter((p) => p.trim());
  const text = intro.length ? intro : [m.description];
  return (
    <div className={className}>
      <p className={first}>
        <RichInline text={text[0]} />
      </p>
      <div className="mt-7 max-w-[38rem] space-y-5">
        {text.slice(1).map((p, i) => (
          <p key={i} className="text-lg leading-relaxed text-ink-soft">
            <RichInline text={p} />
          </p>
        ))}
      </div>
      <Button asChild size="xl" className="mt-10 h-auto min-h-[3.75rem] max-w-full whitespace-normal py-3">
        <Link href={contactHref(m.slug)} data-magnet>
          {copy.ctaLabel}
        </Link>
      </Button>
    </div>
  );
}

function Title({ text }: { text: string }) {
  return (
    <h2 className={cn(text.trim().length > 48 ? "display-2" : "display-1", "max-w-[19ch]")} data-m="lines">
      <Voices text={text} />
    </h2>
  );
}

/** First block under the banner: what the service is, its button and its headline features. */
export function ServiceOverview({
  m,
  area,
  media,
  showFeatures,
}: {
  m: Marketplace;
  area: CategoryKey;
  media: ServiceMedia;
  /** False when the page's only section is the feature list itself. */
  showFeatures: boolean;
}) {
  const title = serviceCopy(m).overviewTitle;
  const features = showFeatures ? (m.features ?? []).filter((f) => f.trim()) : [];
  const src = screenshotOf(m);
  const picture = src ? <Picture src={src} alt={screenshotAlt(m)} back={media.photo} /> : null;

  // Software: the words, then the features stepping in and out like code.
  if (area === "software") {
    return (
      <Band>
        <div className="grid items-end gap-x-[6vw] gap-y-12 lg:grid-cols-12">
          <div className={picture ? "lg:col-span-6" : "lg:col-span-12"}>
            <Title text={title} />
            <Copy m={m} first="lead max-w-[36rem] text-ink" className={cn("mt-9", !picture && "lg:ml-[41.666%]")} />
          </div>
          {picture ? <div className="lg:col-span-6">{picture}</div> : null}
        </div>
        {features.length ? (
          <ul className="ov-code">
            {features.map((f, i) => (
              <li key={i} style={{ "--d": DEPTH[i % DEPTH.length] } as React.CSSProperties}>
                {f}
              </li>
            ))}
          </ul>
        ) : null}
      </Band>
    );
  }

  // E-commerce: the store's sign and window, the features in a row parted by the logo's edge.
  if (area === "ecommerce") {
    const logo = storeLogo(m);
    return (
      <Band>
        <div className="grid items-center gap-x-[6vw] gap-y-12 lg:grid-cols-12">
          {picture ? <div className="lg:order-2 lg:col-span-6">{picture}</div> : null}
          <div className={picture ? "lg:col-span-6" : "lg:col-span-12"}>
            {logo ? (
              <span className="relative mb-8 block h-14 w-44">
                <Image src={logo} alt={`${m.name} logo`} fill sizes="11rem" className="object-contain object-left" />
              </span>
            ) : null}
            <Title text={title} />
            <Copy m={m} first="lead max-w-[36rem] text-ink" className={cn("mt-9", !picture && "lg:ml-[41.666%]")} />
          </div>
        </div>
        {features.length ? (
          <ul className="lean-cols ov-shelf">
            {features.map((f, i) => (
              <li key={i} className="display-3">
                {f}
              </li>
            ))}
          </ul>
        ) : null}
      </Band>
    );
  }

  // Marketing: a printed opening, its first paragraph set large in the Caslon.
  return (
    <Band>
      <Title text={title} />
      <div className="mt-[clamp(2.5rem,5vw,5rem)] grid items-start gap-x-[6vw] gap-y-14 lg:grid-cols-12">
        <div className={cn("lg:col-span-5", !picture && "max-lg:hidden")}>{picture}</div>
        <div className="lg:col-span-7">
          <Copy m={m} first="ov-standfirst" />
        </div>
      </div>
      {features.length ? (
        <ul className="ov-covers">
          {features.map((f, i) => (
            <li key={i}>{f}</li>
          ))}
        </ul>
      ) : null}
    </Band>
  );
}

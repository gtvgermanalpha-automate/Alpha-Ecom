import Image from "next/image";
import Link from "next/link";

import { buttonLabels, categories, type Category } from "@/lib/content";
import { FILMS } from "@/lib/films";
import { Film } from "@/components/film/film";
import { Container } from "@/components/shared/container";
import { RichInline } from "@/components/shared/rich-text";
import { StoreWindow } from "@/components/home/store-window";
import { serviceMedia } from "@/components/services/media";
import { Voices } from "@/components/type/voices";

/** The three services, each told in its own way. */
export function Chapters() {
  const by = Object.fromEntries(categories.map((c) => [c.key, c])) as Record<string, Category | undefined>;
  return (
    <>
      {by.marketing?.services.length ? <MarketingChapter area={by.marketing} /> : null}
      {by.software?.services.length ? <WebChapter area={by.software} /> : null}
      {by.ecommerce?.services.length ? <StoresChapter area={by.ecommerce} /> : null}
    </>
  );
}

/**
 * Digital marketing: the shoot beside what it leads to. A film runs off the right edge of the
 * page and real search results lie over its corner like contact prints.
 */
function MarketingChapter({ area }: { area: Category }) {
  const prints = area.services.filter((s) => s.screenshot?.trim());
  const unique = prints.filter((s, i) => prints.findIndex((o) => o.screenshot === s.screenshot) === i).slice(0, 2);
  return (
    <section className="chapter-marketing" id="home-marketing">
      <h2 className="display-1 shoot-title" data-m="lines">
        <Voices text={area.name} />
      </h2>
      <div className="shoot-film" data-m="cut">
        <div className="absolute inset-0">
          <Film src={FILMS.campaign.src} poster={FILMS.campaign.poster} fill sizes="(min-width: 64rem) 66vw, 100vw" focus="62% 50%" />
        </div>
      </div>
      <div className="shoot-prints" aria-hidden>
        {unique.map((s, i) => (
          <div key={s.slug} data-m="drift" data-by={i ? 14 : -10}>
            <Image src={s.screenshot!} alt="" width={798} height={460} sizes="(min-width: 64rem) 26vw, 50vw" />
          </div>
        ))}
      </div>
      <div className="shoot-copy">
        <p className="lead text-ink" data-m="rise">
          <RichInline text={area.heroText.trim() || area.description} />
        </p>
        <ul className="mt-8">
          {area.services.slice(0, 5).map((s) => (
            <li key={s.slug}>
              <Link href={`/services/${s.slug}`} className="plain-row">
                {s.name}
              </Link>
            </li>
          ))}
        </ul>
        <Link href={area.href} className="text-link mt-8">
          {buttonLabels.exploreArea} {area.name}
        </Link>
      </div>
    </section>
  );
}

/**
 * Websites and software: the code fills the screen, and scrolling cuts it open on the
 * person looking at the finished thing.
 */
function WebChapter({ area }: { area: Category }) {
  return (
    <section className="chapter-web on-dark" id="home-web" data-scene="progress">
      <div className="web-stage">
        <Film src={FILMS.code.src} poster={FILMS.code.poster} fill className="web-code" />
        <div className="web-front">
          <h2 className="display-1 text-white" data-m="lines">
            <Voices text={area.name} />
          </h2>
          <p className="lead mt-8 max-w-[30rem] text-white/85">
            <RichInline text={area.heroText.trim() || area.description} light />
          </p>
        </div>
        <div className="web-cut">
          <Film src={FILMS.glasses.src} poster={FILMS.glasses.poster} fill focus="50% 40%" />
          <div className="web-list">
            <ul>
              {area.services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="web-name">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link href={area.href} className="text-link mt-8 text-white">
              {buttonLabels.exploreArea} {area.name}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

/** E-commerce: the stores' names, large enough to walk along, with a window that shows each one. */
function StoresChapter({ area }: { area: Category }) {
  return (
    <section className="chapter-stores" id="home-stores">
      <Container size="wide">
        <div className="grid gap-x-12 gap-y-6 pb-[clamp(2.5rem,6vw,6rem)] lg:grid-cols-12 lg:items-end">
          <h2 className="display-1 lg:col-span-7" data-m="lines">
            <Voices text={area.name} />
          </h2>
          <p className="lead max-w-[32rem] text-ink-soft lg:col-span-5" data-m="rise">
            <RichInline text={area.heroText.trim() || area.description} />
          </p>
        </div>
        <StoreWindow
          stores={area.services.map((s) => {
            const media = serviceMedia(s);
            return { name: s.name, href: `/services/${s.slug}`, blurb: s.blurb, film: media.video, poster: media.poster };
          })}
        />
        <Link href={area.href} className="text-link mt-12">
          {buttonLabels.exploreArea} {area.name}
        </Link>
      </Container>
    </section>
  );
}

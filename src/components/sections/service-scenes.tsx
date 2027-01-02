import Link from "next/link";

import { itemHref, type Service, type Visual } from "@/lib/content";
import { keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";
import { SwipeScene } from "@/components/sections/swipe-scene";
import { RichInline } from "@/components/shared/rich-text";

/** The film that belongs to each kind of work, and the part of it that stays in view. */
export const serviceFilm: Record<Visual, { film: FilmName; focus: string }> = {
  Storefront: { film: "shopfront", focus: "62% 50%" },
  Listings: { film: "market", focus: "55% 50%" },
  Mapping: { film: "ride", focus: "62% 50%" },
  Campaigns: { film: "climb", focus: "60% 50%" },
  Dispatch: { film: "racks", focus: "60% 50%" },
};

/** Full-screen films, one per service, each sliding over the one before. Operations then swipes through its steps. */
export function ServiceScenes({ services }: { services: Service[] }) {
  return (
    <section id="services" className="scenes bg-stone" aria-label="Services">
      {services.map((s) => {
        const f = serviceFilm[s.visual] ?? serviceFilm.Storefront;
        const head = (
          <>
            <h3 className="t-h2"><Link href={`/services/${s.slug}`} className="svc-link">{keep(s.name)}</Link></h3>
            <p className="scene-intro t-body mt-3.5 text-body"><RichInline text={keep(s.summary)} /></p>
          </>
        );
        const foot = <Link href={`/services/${s.slug}`} prefetch={false} aria-label={`See ${s.name}`} className="btn btn-ink btn-sm mt-5">See this service</Link>;
        if (s.visual === "Dispatch") return <SwipeScene key={s.slug} head={head} foot={foot} steps={s.items.slice(0, 4).map((i) => ({ title: i.title, text: <RichInline text={keep(i.text)} /> }))} />;
        return (
          <article key={s.slug} className="scene">
            <div className="scene-in on-stone bg-stone text-ink">
              <Film name={f.film} fill focus={f.focus} />
              <div className="scene-text wrap relative flex h-full items-end pb-[clamp(1.25rem,6svh,4.5rem)] pt-[calc(var(--head)+1rem)]">
                <div className="scene-card">
                  {head}
                  <ul className="mt-5">
                    {s.items.slice(0, 3).map((i) => (
                      <li key={i.title}><Link href={itemHref(s, i.title)} prefetch={false} className="block py-2.5 font-[540] transition-colors hover:text-steel">{i.title}</Link></li>
                    ))}
                  </ul>
                  {foot}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

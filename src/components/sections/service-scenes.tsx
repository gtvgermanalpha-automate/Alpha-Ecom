import Link from "next/link";

import type { Service, Visual } from "@/lib/content";
import { cn, keep } from "@/lib/utils";
import { Film, type FilmName } from "@/components/film/film";

/** The film that belongs to each kind of work, and how the words sit on it. */
export const serviceFilm: Record<Visual, { film: FilmName; dark: boolean; focus: string; at: string; shade: string }> = {
  Storefront: { film: "shopfront", dark: false, focus: "62% 50%", at: "items-end", shade: "linear-gradient(52deg, rgb(226 229 232 / .98) 22%, rgb(226 229 232 / .8) 38%, rgb(226 229 232 / 0) 62%)" },
  Listings: { film: "market", dark: true, focus: "55% 50%", at: "items-start", shade: "linear-gradient(162deg, rgb(20 22 26 / .96) 16%, rgb(20 22 26 / .74) 36%, rgb(20 22 26 / 0) 64%)" },
  Mapping: { film: "ride", dark: true, focus: "62% 50%", at: "items-end", shade: "linear-gradient(15deg, rgb(20 22 26 / .95) 10%, rgb(20 22 26 / 0) 62%)" },
  Campaigns: { film: "climb", dark: false, focus: "60% 50%", at: "items-start", shade: "linear-gradient(150deg, rgb(226 229 232 / .96) 18%, rgb(226 229 232 / .74) 36%, rgb(226 229 232 / 0) 58%)" },
  Dispatch: { film: "racks", dark: true, focus: "60% 50%", at: "items-end", shade: "linear-gradient(75deg, rgb(20 22 26 / .94) 8%, rgb(20 22 26 / 0) 60%)" },
};

/** Five full-screen films, one per service, each sliding over the one before. */
export function ServiceScenes({ services }: { services: Service[] }) {
  return (
    <section id="services" className="scenes bg-ink" aria-label="Services">
      {services.map((s) => {
        const f = serviceFilm[s.visual] ?? serviceFilm.Storefront;
        return (
          <article key={s.slug} className="scene">
            <div className={cn("scene-in", f.dark ? "on-dark bg-ink text-white" : "on-stone bg-stone text-ink")}>
              <Film name={f.film} fill focus={f.focus} />
              <div className="scene-shade" style={{ background: f.shade }} aria-hidden />
              <div className={cn("scene-text wrap relative flex h-full pb-[clamp(2rem,7svh,5rem)] pt-[calc(var(--head)+2rem)]", f.at)}>
                <div className="grid w-full items-end gap-x-12 gap-y-6 lg:grid-cols-12">
                  <div className="lg:col-span-7">
                    <h3 className="t-d1">
                      <Link href={`/services/${s.slug}`} className="after:absolute after:inset-0 focus-visible:outline-offset-8">{keep(s.name)}</Link>
                    </h3>
                    <p className={cn("t-lead mt-5 max-w-[46ch]", f.dark ? "text-white/85" : "font-[450]")}>{keep(s.summary)}</p>
                  </div>
                  <ul className="flex flex-wrap gap-2 max-lg:hidden lg:col-span-5 lg:justify-end">
                    {s.items.slice(0, 6).map((i) => (
                      <li key={i.title} className={cn("rounded-full px-4 py-2 text-[0.9375rem] font-[500] backdrop-blur-md", f.dark ? "bg-ink/55" : "bg-white/75")}>{i.title}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </section>
  );
}

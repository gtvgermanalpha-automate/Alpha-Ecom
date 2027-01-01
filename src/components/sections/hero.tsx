import { keep } from "@/lib/utils";
import { Film } from "@/components/film/film";
import { ButtonLink } from "@/components/ui/button";

type Cta = { label: string; href: string };

/** The opening: the logo standing in the studio, parcels running through its letters. The site's one film. */
export function Hero({ title, subtitle, primary, secondary }: { title: string; subtitle: string; primary: Cta; secondary: Cta }) {
  return (
    <section data-ground="stone" className="opening on-stone relative overflow-clip bg-stone text-ink">
      <div className="opening-zoom absolute"><Film name="gates-day" fill priority moving focus="92% 62%" /></div>
      <div className="opening-copy wrap relative grid items-start gap-x-10 gap-y-5 lg:grid-cols-12">
        <h1 className="t-d1 opening-title lg:col-span-8">{keep(title)}</h1>
        <div className="lg:col-span-4 lg:pt-2">
          <p className="t-lead max-w-[44ch] text-body lg:text-ink">{keep(subtitle)}</p>
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href={primary.href} className="max-sm:min-h-12 max-sm:px-6">{primary.label}</ButtonLink>
            <a href={secondary.href.replace(/^\/#/, "#")} className="wire">{secondary.label}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

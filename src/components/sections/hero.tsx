import { home } from "@/lib/content";
import { keep } from "@/lib/utils";
import { ButtonLink } from "@/components/ui/button";
import { OrderBoard } from "@/components/sections/order-board";

export function Hero() {
  return (
    <section className="on-dark relative overflow-clip bg-ink text-white">
      <div className="wrap grid items-center gap-x-10 gap-y-14 pb-16 pt-[calc(var(--head)+2.25rem)] lg:min-h-[min(100svh,60rem)] lg:grid-cols-12 lg:pb-14 lg:pt-[calc(var(--head)+1.5rem)]">
        <div className="lg:col-span-5">
          <h1 className="t-d1">{keep(home.title)}</h1>
          <p className="t-lead mt-7 max-w-[46ch] text-body-dark">{keep(home.subtitle)}</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4">
            <ButtonLink href={home.primaryCta.href}>{home.primaryCta.label}</ButtonLink>
            <a href={home.secondaryCta.href.replace(/^\/#/, "#")} className="wire">{home.secondaryCta.label}</a>
          </div>
        </div>
        <div className="min-w-0 lg:col-span-7">
          <OrderBoard />
        </div>
      </div>
    </section>
  );
}

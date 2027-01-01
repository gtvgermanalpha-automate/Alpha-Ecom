import Link from "next/link";

import { FilmSwitch } from "@/components/film/film-switch";
import { Film } from "@/components/film/film";
import { AlphaMark } from "@/components/layout/logo";
import { ParcelLabel } from "@/components/shared/parcel-label";
import { ButtonLink } from "@/components/ui/button";

export const metadata = { title: "Page not found" };

const places = [["Services", "/services"], ["Work", "/portfolio"], ["Guides", "/blog"], ["Contact", "/contact"]];

/** Shelves full of parcels, and one label with nothing to go with it. */
export default function NotFound() {
  return (
    <main className="on-dark relative flex min-h-dvh flex-col overflow-clip bg-ink text-white">
      <Film name="racks" fill priority focus="55% 50%" />
      <div className="absolute inset-0 bg-[linear-gradient(75deg,rgb(20_22_26/.95)_22%,rgb(20_22_26/.4)_78%)]" aria-hidden />
      <div className="wrap relative flex items-center justify-between gap-6 pt-6">
        <Link href="/" aria-label="Alpha E-Commerce, home"><AlphaMark className="h-9 w-auto text-brand" /></Link>
        <nav aria-label="Main"><ul className="flex flex-wrap justify-end gap-x-5 sm:gap-x-8">{places.map(([label, href]) => <li key={href}><Link href={href} className="inline-block py-1 font-[520] decoration-stone decoration-2 underline-offset-[6px] hover:underline">{label}</Link></li>)}</ul></nav>
      </div>
      <div className="wrap relative my-auto grid items-center gap-x-16 gap-y-12 py-16 pb-24 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h1 className="t-d1 !text-[clamp(3.25rem,8.6vw,9rem)]">This page is out of stock</h1>
          <p className="t-lead mt-7 max-w-[42ch] text-white/85">The address may have changed or never existed. Everything else is still here.</p>
          <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-4"><ButtonLink href="/">Go to the home page</ButtonLink><ButtonLink href="/contact" look="line">Contact us</ButtonLink></div>
        </div>
        <div className="lg:col-span-5" aria-hidden>
          <ParcelLabel
            className="max-w-[27rem] rotate-3 lg:ml-auto"
            status="Return to sender"
            from={{ name: "Contents", value: "The page you asked for", hint: "" }}
            fromNote="Not found on any shelf"
            lines={[{ name: "Order", value: "404", hint: "" }, { name: "In stock", value: "0", hint: "" }]}
            done={0.3}
          />
        </div>
      </div>
      <FilmSwitch />
    </main>
  );
}

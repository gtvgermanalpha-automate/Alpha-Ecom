import Image from "next/image";
import Link from "next/link";
import * as React from "react";

import { product } from "@/lib/demo";
import { cn, keep } from "@/lib/utils";

/** Address of one kind of work inside its service page. */
export const anchor = (title: string) => title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type Board = { slug: string; name: string; logo: string };

/** A platform's logo on a shop sign, hanging from two cords. */
export function Sign({ sign: s, solo, className }: { sign: Board; solo?: boolean; className?: string }) {
  const logo = <span className="sv-sign-logo"><Image src={s.logo} alt={solo ? `${s.name} logo` : ""} fill priority={solo} sizes={solo ? "300px" : "200px"} className="object-contain" /></span>;
  return (
    <div className={cn("sv-sign", solo && "sv-sign-solo", className)}>
      {solo ? <div className="sv-sign-board">{logo}</div> : <Link href={`/services/${s.slug}`} prefetch={false} aria-label={s.name} className="sv-sign-board">{logo}</Link>}
    </div>
  );
}

/** Signs in a row under one bar. */
export function SignRail({ signs }: { signs: Board[] }) {
  return (
    <div>
      <div className="sv-rail-bar" aria-hidden />
      <div className="sv-signs" data-row data-few={signs.length < 3 || undefined} style={{ "--count": signs.length } as React.CSSProperties}>{signs.map((s) => <Sign key={s.slug} sign={s} />)}</div>
    </div>
  );
}

const Lens = () => (
  <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden><circle cx="13.5" cy="13.5" r="10" /><path d="m21 21 8.5 8.5" /></svg>
);

/** Pages about search, written as the search bar they are about. */
export function QueryLinks({ items }: { items: { href: string; label: string; blurb?: string }[] }) {
  return (
    <ul className="space-y-4 lg:space-y-5">
      {items.map((s) => (
        <li key={s.href}>
          <Link href={s.href} className="sv-query">
            <Lens />
            <span className="grid flex-1 items-center gap-x-12 lg:grid-cols-[1.5fr_1fr]">
              <span className="t-h2 max-sm:!text-[1.375rem]">{keep(s.label)}</span>
              {s.blurb ? <span className="t-small line-clamp-3 max-lg:hidden">{s.blurb}</span> : null}
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

/** What a search page is about, shown as one example search. */
export function SearchDemo({ answers }: { answers?: boolean }) {
  const at = (i: number) => ({ "--i": i }) as React.CSSProperties;
  return (
    <div role="img" aria-label={answers ? "Example of an AI answer that names a store as its source" : "Example of a product search where a store's page comes first"} className="mx-auto w-full max-w-[34rem] text-ink">
      <div className="sv-query !min-h-0 !px-6 !py-5 [&>svg]:!w-6">
        <Lens />
        <span className="t-h4 min-w-0 overflow-hidden font-[540]"><span className="sv-typed">{answers ? "Which headphones suit a studio?" : "studio headphones wired"}</span><span className="sv-caret" /></span>
      </div>
      <div className="panel mt-4 !rounded-[2rem] p-6 sm:p-7">
        {answers ? (
          <>
            <p className="sv-found t-lead font-[480]" style={at(0)}>For long studio sessions, look for a closed back, 40 mm drivers and a cable you can replace.</p>
            <p className="sv-found t-small mt-5 inline-flex items-center gap-3 rounded-full bg-flame py-2 pl-2 pr-5 font-[560]" style={at(2)}><span className="relative size-9 rounded-full bg-white"><Image src={product.image} alt="" fill sizes="36px" className="rounded-full object-contain p-1 mix-blend-multiply" /></span>Source: your store</p>
          </>
        ) : (
          <>
            <div className="sv-found flex items-center gap-5" style={at(0)}>
              <span className="relative size-24 shrink-0 rounded-[1.25rem] bg-mist"><Image src={product.image} alt="" fill sizes="96px" className="object-contain p-2 mix-blend-multiply" /></span>
              <p><span className="t-small inline-block rounded-full bg-flame px-3 py-0.5 font-[560]">Your store</span><span className="t-h3 mt-2 block font-display font-[500]">{product.name}</span></p>
            </div>
            {[78, 62].map((w, i) => (
              <div key={w} className="sv-found mt-5 border-t border-line pt-5" style={at(i + 1)}><span className="block h-3 rounded-full bg-line" style={{ width: `${w}%` }} /><span className="mt-2.5 block h-2.5 rounded-full bg-mist" style={{ width: `${w - 20}%` }} /></div>
            ))}
          </>
        )}
      </div>
      <p className="t-note mt-3 pl-6 text-white/80">Example search, not a client result.</p>
    </div>
  );
}

import Image from "next/image";
import * as React from "react";

import { channels, pounds, priceFor, shelf } from "@/lib/demo";
import type { Visual } from "@/lib/content";
import { cn } from "@/lib/utils";

/**
 * Still pictures of the work, built from live text so they stay sharp and light.
 * Each one shows an example product, seen from one kind of work.
 */

const price = (id: string, item: { cost: number }) => pounds(priceFor(item.cost, channels.find((c) => c.id === id)!.fee));
const Frame = ({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) => (
  <div role="img" aria-label={label} className={cn("select-none", className)}>{children}</div>
);

/** A Shopify product page, with the theme code behind one of its lines. */
export function Storefront({ className }: { className?: string }) {
  return (
    <Frame label="Example Shopify product page for a pair of trainers, with the Liquid theme code that shows live stock" className={cn("relative pb-[4.75rem] sm:pr-10", className)}>
      <div className="panel panel-lift overflow-hidden">
        <div className="flex items-center justify-between border-b border-line px-5 py-3.5 text-[0.875rem]">
          <span className="text-[1.0625rem] font-[620] tracking-[-0.04em]">Fieldnote Footwear</span>
          <span className="hidden gap-5 text-body sm:flex"><span>Trainers</span><span>Boots</span><span>Support</span></span>
          <span>Cart (1)</span>
        </div>
        <div className="grid sm:grid-cols-[1.15fr_1fr]">
          <div className="relative aspect-[1/0.86] bg-mist sm:aspect-auto sm:min-h-[21rem]">
            <Image src={shelf.trainers.image} alt="" fill sizes="(max-width: 640px) 90vw, 380px" className="object-contain p-[9%] mix-blend-multiply" />
          </div>
          <div className="num p-6">
            <p className="text-[1.5rem] font-[560] leading-[1.08] tracking-[-0.035em]">{shelf.trainers.name}</p>
            <p className="mt-3 text-[1.25rem] tracking-[-0.02em]">{price("shopify", shelf.trainers)}</p>
            <p className="t-note mt-4 flex items-center gap-2"><span className="size-2 rounded-full bg-good" />48 in stock</p>
            <p className="t-note mt-1 text-body">Order by 3pm for delivery tomorrow</p>
            <div className="mt-5 flex gap-2">{["#8db9df", "#18212b", "#8fb39f"].map((c, i) => <span key={c} className={cn("size-7 rounded-full", i === 0 && "ring-2 ring-ink ring-offset-2")} style={{ background: c }} />)}</div>
            <p className="mt-6 rounded-full bg-ink py-3 text-center text-[0.875rem] font-[540] text-white">Add to cart</p>
            <p className="t-note mt-3 text-body">30-day returns</p>
          </div>
        </div>
      </div>
      <pre className="panel-sys absolute bottom-0 right-0 max-w-[92%] overflow-hidden px-3.5 py-3.5 font-code text-[clamp(0.5625rem,2.85vw,0.75rem)] leading-[1.7] sm:px-5 sm:py-4 text-body-dark sm:text-[0.875rem]"><code><span className="text-silver">{"{% if"}</span> variant.inventory_quantity <span className="text-silver">{"> 0 %}"}</span>{"\n  "}<span className="text-fore">{"{{ variant.inventory_quantity }}"}</span> left{"\n"}<span className="text-silver">{"{% endif %}"}</span></code></pre>
    </Frame>
  );
}

const listings = [
  { id: "ebay", title: "Compact Digital Camera 24MP 3in Screen Slate Boxed", note: "14 item specifics complete", state: "Live" },
  { id: "onbuy", title: "Compact Digital Camera, Slate", note: "Matched by barcode", state: "Live" },
  { id: "amazon", title: "Compact Digital Camera, 24 MP, 3-Inch Screen, Slate", note: "Image 1 needs a white background", state: "Fix" },
];

/** One product written three ways, because every marketplace searches differently. */
export function Listings({ className }: { className?: string }) {
  return (
    <Frame label="The same example product listed on eBay, OnBuy and Amazon with a different title for each, and one listing marked for a fix" className={className}>
      <div className="space-y-3">
        {listings.map((l, i) => {
          const c = channels.find((x) => x.id === l.id)!;
          return (
            <div key={l.id} className="panel panel-lift flex items-stretch overflow-hidden" style={{ marginLeft: `${i * 5}%`, marginRight: `${(2 - i) * 5}%` }}>
              <div className="relative w-24 shrink-0 bg-mist sm:w-32"><Image src={shelf.camera.image} alt="" fill sizes="128px" className="object-contain p-2.5 mix-blend-multiply" /></div>
              <div className="min-w-0 flex-1 p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4">
                  <Image src={c.logo} alt="" width={80} height={28} className="h-5 w-auto max-w-20 object-contain object-left" />
                  <span className={cn("t-note rounded-full px-2.5 py-0.5 font-[540]", l.state === "Live" ? "bg-stone-soft text-strong" : "bg-[#f3f5f9] text-strong")}>{l.state === "Live" ? "Live" : "To fix"}</span>
                </div>
                <p className="mt-3 text-[0.9375rem] font-[540] leading-snug tracking-[-0.015em]">{l.title}</p>
                <p className="t-note num mt-1.5 text-body">{price(l.id, shelf.camera)}, {l.note.toLowerCase()}</p>
              </div>
            </div>
          );
        })}
      </div>
    </Frame>
  );
}

const map: [string, string, string, boolean][] = [
  ["Title", "Compact Digital Camera 24MP…", "Product name", true],
  ["EAN", "5 012345 678900", "Barcode", true],
  ["Condition: New", "1000", "Condition: new", true],
  ["Color", "Slate", "Attribute: color", true],
  ["Sensor size", "1 inch", "Needs a person", false],
];

/** Fields of an eBay listing translated for OnBuy. */
export function Mapping({ className }: { className?: string }) {
  return (
    <Frame label="Example field mapping from an eBay listing to OnBuy: title, barcode, condition and color match, and one attribute is sent to a person to review" className={className}>
      <div className="panel-sys overflow-hidden">
        <div className="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center border-b border-ink-line sm:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)]">
          {["ebay", "", "onbuy"].map((id, i) => {
            const c = channels.find((x) => x.id === id);
            return c ? <div key={id} className="px-4 py-4 sm:px-6"><span className="inline-grid h-9 place-items-center rounded-md bg-white px-3"><Image src={c.logo} alt="" width={76} height={26} className="h-[1.125rem] w-auto" /></span></div> : <span key={i} />;
          })}
        </div>
        {map.map(([from, value, to, ok], i) => (
          <div key={from} className="grid grid-cols-[minmax(0,1fr)_3rem_minmax(0,1fr)] items-center border-b border-ink-line text-[0.875rem] last:border-0 sm:grid-cols-[minmax(0,1fr)_6rem_minmax(0,1fr)]">
            <div className="min-w-0 px-4 py-3.5 sm:px-6"><p className="font-[540]">{from}</p><p className="t-note num truncate text-body-dark">{value}</p></div>
            <svg viewBox="0 0 96 20" className="w-full" fill="none" aria-hidden>
              <path d="M4 10H92" pathLength={1} className="draw" stroke={ok ? "var(--silver)" : "var(--stone)"} strokeWidth="3" style={{ animationRange: `entry ${20 + i * 8}% cover ${36 + i * 3}%` }} />
              <circle cx="4" cy="10" r="4" fill={ok ? "var(--silver)" : "var(--stone)"} /><circle cx="92" cy="10" r="4" fill={ok ? "var(--silver)" : "var(--stone)"} />
            </svg>
            <p className={cn("px-4 py-3.5 font-[540] sm:px-6", !ok && "text-silver")}>{to}</p>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/** Which products get advertised is a rule, not a list someone remembers to update. */
export function Campaigns({ className }: { className?: string }) {
  const rows: [string, string, string, boolean][] = [
    ["Margin above 20%", "and more than 10 in stock", "Advertise", true],
    ["Margin above 20%", "and 10 or fewer left", "Lower budget", true],
    ["Margin below 20%", "at any stock level", "Leave out", false],
  ];
  return (
    <Frame label="Example advertising rules that decide by margin and stock whether a product is advertised, slowed down or left out" className={className}>
      <div className="panel panel-lift p-5 sm:p-7">
        <div className="flex items-center gap-4 border-b border-line pb-5">
          <span className="relative size-16 shrink-0 rounded-2xl bg-mist"><Image src={shelf.lamp.image} alt="" fill sizes="64px" className="object-contain p-1.5 mix-blend-multiply" /></span>
          <p className="num text-[0.9375rem] leading-snug"><span className="block font-[560]">{shelf.lamp.name}</span><span className="text-body">Margin 22%, 48 in stock</span></p>
        </div>
        <ul className="mt-2">
          {rows.map(([a, b, out, on], i) => (
            <li key={a + b} className={cn("flex items-center justify-between gap-4 border-b border-line py-4 text-[0.9375rem] last:border-0", i === 0 ? "text-ink" : "text-body")}>
              <span className="leading-snug"><span className="block font-[540]">{a}</span><span className="t-note">{b}</span></span>
              <span className={cn("shrink-0 rounded-full px-3.5 py-1.5 text-[0.875rem] font-[540]", i === 0 ? "bg-stone text-ink" : on ? "bg-stone-soft text-strong" : "bg-mist text-body")}>{out}</span>
            </li>
          ))}
        </ul>
        <div className="mt-3 grid grid-cols-2 gap-3 text-center text-[0.875rem] font-[540]">
          <span className="rounded-full bg-mist py-3">Google Shopping</span><span className="rounded-full bg-mist py-3">Meta catalog</span>
        </div>
      </div>
    </Frame>
  );
}

/** The morning order list: routine orders move on, the odd one waits for a decision. */
export function Dispatch({ className }: { className?: string }) {
  const rows: [string, string, string, "wait" | "go"][] = [
    ["2042", "eBay", "Postcode incomplete", "wait"],
    ["2041", "Shopify", "Label printed", "go"],
    ["2040", "Amazon", "Label printed", "go"],
    ["2039", "OnBuy", "Collected 10:42", "go"],
  ];
  return (
    <Frame label="Example order list where three orders are already labeled or collected and one waits for a person because of an incomplete postcode, with a courier label beside it" className={cn("relative pb-[7.75rem]", className)}>
      <div className="panel panel-lift overflow-hidden">
        <p className="flex justify-between border-b border-line px-5 py-3.5 text-[0.875rem]"><span className="font-[560]">Dispatch today</span><span className="text-body">1 needs you</span></p>
        <ul className="num text-[0.9375rem]">
          {rows.map(([no, ch, note, kind]) => (
            <li key={no} className={cn("grid grid-cols-[3.2rem_4.5rem_1fr] items-center gap-3 border-b border-line px-5 py-3.5 last:border-0", kind === "wait" && "bg-[#f5f7fb]")}>
              <span className="font-[560]">{no}</span><span className="text-body">{ch}</span>
              <span className={cn("text-right", kind === "wait" ? "font-[540] text-strong" : "text-body")}>{note}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="panel panel-lift num absolute bottom-0 left-6 w-60 rotate-[-2.5deg] p-4 text-[0.8125rem]">
        <div className="flex justify-between border-b-2 border-ink pb-2"><span className="font-[620]">NEXT DAY</span><span>1 of 1</span></div>
        <svg viewBox="0 0 200 40" className="mt-3 h-9 w-full" preserveAspectRatio="none" aria-hidden>{Array.from({ length: 46 }, (_, i) => <rect key={i} x={i * 4.4} width={[1.2, 2.6, 1.8, 3][(i * 7) % 4]} height="40" fill="var(--ink)" />)}</svg>
        <p className="mt-2">Order 2041, {shelf.speaker.sku}</p>
      </div>
    </Frame>
  );
}

const all: Record<Visual, (p: { className?: string }) => React.ReactNode> = { Storefront, Listings, Mapping, Campaigns, Dispatch };
export function WorkVisual({ name, className }: { name: Visual; className?: string }) {
  const V = all[name] ?? Storefront;
  return <V className={className} />;
}

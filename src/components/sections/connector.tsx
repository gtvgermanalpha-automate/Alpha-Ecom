"use client";

import Image from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";

type Flow = "Products" | "Prices" | "Stock" | "Orders" | "Tracking";
type Node = { id: string; name: string; logo?: string; gives: Flow[]; takes: Flow[] };

/** What each platform's own API (or feed) can hand over and accept. */
const nodes: Node[] = [
  { id: "shopify", name: "Shopify", logo: "/Shopify.png", gives: ["Products", "Prices", "Stock", "Orders"], takes: ["Products", "Prices", "Stock", "Orders", "Tracking"] },
  { id: "ebay", name: "eBay", logo: "/Ebay.png", gives: ["Products", "Prices", "Stock", "Orders"], takes: ["Products", "Prices", "Stock", "Tracking"] },
  { id: "onbuy", name: "OnBuy", logo: "/OnBuy.png", gives: ["Products", "Prices", "Stock", "Orders"], takes: ["Products", "Prices", "Stock", "Tracking"] },
  { id: "amazon", name: "Amazon", logo: "/amazon-logo-amazon-icon-transparent-free-png.webp", gives: ["Products", "Prices", "Stock", "Orders"], takes: ["Products", "Prices", "Stock", "Tracking"] },
  { id: "etsy", name: "Etsy", logo: "/Etsy-circular.png", gives: ["Products", "Prices", "Stock", "Orders"], takes: ["Products", "Prices", "Stock", "Tracking"] },
  { id: "tiktok", name: "TikTok Shop", logo: "/TikTok.png", gives: ["Products", "Prices", "Stock", "Orders"], takes: ["Products", "Prices", "Stock", "Tracking"] },
  { id: "google", name: "Google", gives: [], takes: ["Products", "Prices", "Stock"] },
  { id: "meta", name: "Meta", gives: [], takes: ["Products", "Prices", "Stock"] },
  { id: "courier", name: "Couriers", gives: ["Tracking"], takes: ["Orders"] },
  { id: "warehouse", name: "Your warehouse", gives: ["Stock", "Tracking"], takes: ["Orders"] },
];
const says: Record<Flow, string> = {
  Products: "Names, descriptions, images and attributes, rewritten for the other side.",
  Prices: "Your pricing rule, applied for that channel's fees.",
  Stock: "One figure, updated when anything sells or comes back.",
  Orders: "New orders, with the address and delivery service they need.",
  Tracking: "Tracking numbers, passed back so the buyer is told.",
};

export function Connector() {
  const [from, setFrom] = React.useState("ebay");
  const [to, setTo] = React.useState("onbuy");
  const a = nodes.find((n) => n.id === from)!;
  const b = nodes.find((n) => n.id === to)!;
  const out = a.gives.filter((f) => b.takes.includes(f));
  const back = b.gives.filter((f) => a.takes.includes(f) && !out.includes(f));

  const pick = (label: string, value: string, other: string, set: (v: string) => void, can: (n: Node) => boolean) => (
    <fieldset>
      <legend className="t-small mb-3 text-body">{label}</legend>
      <div className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-2">
        {nodes.filter(can).map((n) => (
          <label key={n.id} className={cn("relative grid h-[4.25rem] cursor-pointer place-items-center rounded-[10px] bg-white px-3 text-center transition-shadow duration-200 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-volt", value === n.id ? "shadow-[inset_0_0_0_3px_var(--volt)]" : "shadow-[inset_0_0_0_1px_var(--line)] hover:shadow-[inset_0_0_0_1px_var(--ink)]", other === n.id && "cursor-not-allowed opacity-35")}>
            <input type="radio" name={label} value={n.id} checked={value === n.id} disabled={other === n.id} onChange={() => set(n.id)} className="sr-only" />
            {n.logo ? <Image src={n.logo} alt={n.name} width={96} height={44} className={cn("w-auto max-w-[5.5rem] object-contain", ["etsy", "tiktok"].includes(n.id) ? "max-h-10" : "max-h-6")} /> : <span className="text-[0.9375rem] font-[560] leading-tight tracking-[-0.02em]">{n.name}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );

  const wire = (f: Flow, reverse: boolean) => (
    <li key={f} className="drop-in">
      <div className="flex items-center gap-3" aria-hidden>
        <span className={cn("size-3.5 rounded-full", f === "Orders" ? "bg-order" : "bg-volt")} />
        <span className={cn("run h-1 flex-1 rounded-full", f === "Orders" ? "bg-order" : "bg-volt", reverse && "run-back")} />
        <span className={cn("size-3.5 rounded-full", f === "Orders" ? "bg-order" : "bg-volt")} />
      </div>
      <p className="mt-2.5 text-[1.0625rem] font-[560] tracking-[-0.02em]">{f} <span className="font-[450] text-body">{reverse ? `from ${b.name} to ${a.name}` : `from ${a.name} to ${b.name}`}</span></p>
      <p className="t-small text-body">{says[f]}</p>
    </li>
  );

  return (
    <div className="grid gap-x-12 gap-y-10 lg:grid-cols-[1fr_1.35fr_1fr]">
      {pick("Connect", from, to, setFrom, (n) => n.gives.length > 0)}
      <div className="flex flex-col justify-center max-lg:order-last" aria-live="polite">
        {out.length + back.length ? (
          <ul key={from + to} className="space-y-5">{out.map((f) => wire(f, false))}{back.map((f) => wire(f, true))}</ul>
        ) : (
          <div key={from + to} className="drop-in rounded-[10px] bg-white p-7">
            <p className="t-h4">These two have nothing to say to each other directly.</p>
            <p className="t-body mt-2 text-body">They usually meet through your store or a marketplace. Pick one of those on either side.</p>
          </div>
        )}
      </div>
      {pick("with", to, from, setTo, () => true)}
    </div>
  );
}

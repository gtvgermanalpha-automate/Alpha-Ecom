"use client";

import Image from "next/image";
import * as React from "react";

import { cn } from "@/lib/utils";
import { Hint } from "@/components/shared/hint";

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
const flows: Flow[] = ["Products", "Prices", "Stock", "Orders", "Tracking"];
/** "Your warehouse" in the middle of a sentence. */
const inText = (name: string) => name.replace(/^Your/, "your");
const says: Record<Flow, string> = {
  Products: "Names, descriptions, images and attributes, rewritten for the other side.",
  Prices: "Your pricing rule, applied for that channel's fees.",
  Stock: "One figure, updated when anything sells or comes back.",
  Orders: "New orders, with the address and delivery service they need.",
  Tracking: "Tracking numbers, passed back so the buyer is told.",
};

/**
 * The switchboard: a key pressed on each side, and the five lanes between them that can run.
 * Parcels travel in the direction the data goes.
 */
export function Connector() {
  const [from, setFrom] = React.useState("ebay");
  const [to, setTo] = React.useState("onbuy");
  const a = nodes.find((n) => n.id === from)!;
  const b = nodes.find((n) => n.id === to)!;
  const lanes = flows.map((flow) => ({
    flow,
    way: a.gives.includes(flow) && b.takes.includes(flow) ? ("on" as const) : b.gives.includes(flow) && a.takes.includes(flow) ? ("back" as const) : undefined,
  }));
  const running = lanes.filter((l) => l.way).length;

  const bank = (side: string, label: string, value: string, other: string, set: (v: string) => void, can: (n: Node) => boolean) => (
    <fieldset className="min-w-0">
      <legend className="t-h4 mb-4 font-[540]">{label}</legend>
      <div className="grid grid-cols-3 gap-x-2.5 gap-y-4 sm:grid-cols-5 lg:grid-cols-2">
        {nodes.filter(can).map((n) => (
          <label key={n.id} className="sv-key">
            <input type="radio" name={side} value={n.id} checked={value === n.id} disabled={other === n.id} onChange={() => set(n.id)} className="sr-only" />
            {n.logo ? <Image src={n.logo} alt={n.name} width={96} height={44} className={cn("w-auto max-w-[78%] object-contain", ["etsy", "tiktok"].includes(n.id) ? "max-h-10" : "max-h-6")} /> : <span className="text-[0.9375rem] font-[560] leading-tight tracking-[-0.02em]">{n.name}</span>}
          </label>
        ))}
      </div>
    </fieldset>
  );

  return (
    <>
    <Hint className="mb-5">Pick a platform on each side to see what can sync</Hint>
    <div className="sv-desk lit grid gap-x-8 gap-y-9 lg:grid-cols-[13.5rem_minmax(0,1fr)_13.5rem] xl:gap-x-10">
      {bank("connect-from", "Connect", from, to, setFrom, (n) => n.gives.length > 0)}

      <div className="sv-screen flex flex-col p-5 sm:p-8 max-lg:order-last">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 sm:gap-5">
          <p key={`a${from}`} className="swap t-h2 max-sm:!text-[1.375rem]">{a.name}</p>
          <button type="button" className="sv-turn" disabled={!b.gives.length} aria-label={`Swap sides: ${b.name} to ${inText(a.name)}`} onClick={() => { setFrom(to); setTo(from); }}>
            <svg viewBox="0 0 24 24" className="w-6" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d="M4 8h15M15 4l4 4-4 4M20 16H5M9 12l-4 4 4 4" /></svg>
          </button>
          <p key={`b${to}`} className="swap t-h2 text-right max-sm:!text-[1.375rem]">{b.name}</p>
        </div>

        <ul className="mt-7 flex flex-1 flex-col justify-between gap-5 sm:mt-9">
          {lanes.map(({ flow, way }) => (
            <li key={flow}>
              <p className="mb-2 flex flex-wrap items-baseline justify-between gap-x-5">
                <span><span className={cn("t-h4 font-[540] transition-colors duration-300", !way && "text-body-dark")}>{flow}</span>{way ? <span className="t-small ml-3.5 text-body-dark max-xl:hidden">{says[flow]}</span> : null}</span>
                <span className={cn("t-small", way ? "text-silver" : "text-body-dark")}>{way === "on" ? `${a.name} to ${inText(b.name)}` : way === "back" ? `${b.name} to ${inText(a.name)}` : "Not passed between these two"}</span>
              </p>
              <div className="sv-lane" data-on={way} aria-hidden>
                <span className="sv-lane-lamp" />
                <span className="sv-lane-bed"><span className="sv-lane-load" key={from + to}>{Array.from({ length: 12 }, (_, i) => <i key={i} />)}</span></span>
                <span className="sv-lane-lamp" />
              </div>
              {way ? <p className="t-small mt-2 text-body-dark xl:hidden">{says[flow]}</p> : null}
            </li>
          ))}
        </ul>

        <p className="t-small mt-7 border-t border-ink-line pt-5" aria-live="polite">
          {running
            ? <><span className="font-[560]">{running} of {flows.length} lanes running.</span> <span className="text-body-dark">Swap the sides to see the way back.</span></>
            : <><span className="font-[560]">These two have nothing to say to each other directly.</span> <span className="text-body-dark">They usually meet through your store or a marketplace. Pick one of those on either side.</span></>}
        </p>
      </div>

      {bank("connect-to", "with", to, from, setTo, () => true)}
    </div>
    </>
  );
}

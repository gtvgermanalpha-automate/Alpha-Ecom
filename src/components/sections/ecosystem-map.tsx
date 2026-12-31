"use client";

import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";

type Stop = { id: string; name: string; x: number; y: number; label: "t" | "b" | "r" | "l"; says: string; feeds: string[]; needs: string[]; href: string; service: string };
type Track = { from: string; to: string; line: "catalog" | "order" | "stock" | "data"; d: string };

const DEV = ["/services/ecommerce-development", "E-commerce development"] as const;
const MKT = ["/services/marketplace-management", "Marketplace management"] as const;
const AUTO = ["/services/automation-engineering", "Automation and engineering"] as const;
const ADS = ["/services/performance-marketing", "Performance marketing"] as const;
const OPS = ["/services/ecommerce-operations", "E-commerce operations"] as const;
const s = (id: string, name: string, x: number, y: number, label: Stop["label"], says: string, feeds: string[], needs: string[], to: readonly [string, string]): Stop => ({ id, name, x, y, label, says, feeds, needs, href: to[0], service: to[1] });

const stops: Stop[] = [
  s("products", "Product management", 120, 110, "t", "One clean record per product: barcode, attributes, images and cost. If it is wrong here, it is wrong everywhere.", ["storefronts", "marketplaces", "marketing"], [], MKT),
  s("storefronts", "Storefronts", 430, 110, "t", "Your own store, where you control the page, the offer and the customer relationship.", ["automation", "marketing"], ["products"], DEV),
  s("marketing", "Marketing", 740, 110, "t", "Ads read the catalog. When stock runs out, the ad should stop before the budget does.", ["analytics"], ["storefronts", "products"], ADS),
  s("analytics", "Analytics", 980, 250, "r", "Orders and ad data in one place, counted once, so two reports never disagree.", ["intelligence"], ["marketing", "orders"], ADS),
  s("intelligence", "Business intelligence", 980, 420, "r", "What to restock, what to drop and which channel earns its place, by margin and not by revenue.", [], ["analytics"], OPS),
  s("inventory", "Inventory", 120, 300, "l", "One stock figure. A sale on any channel lowers it, a return raises it.", ["automation"], ["fulfillment"], OPS),
  s("automation", "Automation", 430, 300, "r", "The interchange. It reads every change and passes it to whoever needs to know.", ["orders", "storefronts", "marketplaces"], ["inventory", "storefronts", "marketplaces"], AUTO),
  s("marketplaces", "Marketplaces", 430, 490, "b", "eBay, OnBuy, Amazon and others. Each has its own rules, fees and product format.", ["automation"], ["products"], MKT),
  s("orders", "Orders", 690, 300, "b", "Every order in one queue with its channel, deadline and delivery rule attached.", ["fulfillment", "analytics"], ["automation"], OPS),
  s("fulfillment", "Fulfillment", 820, 490, "r", "Pick, pack, label, track. What leaves the shelf goes straight back to inventory.", ["inventory"], ["orders"], OPS),
];
const tracks: Track[] = [
  { from: "products", to: "storefronts", line: "catalog", d: "M120 110H430" },
  { from: "storefronts", to: "marketing", line: "catalog", d: "M430 110H740" },
  { from: "products", to: "marketplaces", line: "catalog", d: "M120 110L230 220V430L290 490H430" },
  { from: "marketing", to: "analytics", line: "data", d: "M740 110H840L980 250" },
  { from: "orders", to: "analytics", line: "data", d: "M690 300L740 250H980" },
  { from: "analytics", to: "intelligence", line: "data", d: "M980 250V420" },
  { from: "storefronts", to: "automation", line: "order", d: "M430 110V300" },
  { from: "marketplaces", to: "automation", line: "order", d: "M430 490V300" },
  { from: "automation", to: "orders", line: "order", d: "M430 300H690" },
  { from: "orders", to: "fulfillment", line: "order", d: "M690 300H710L820 410V490" },
  { from: "inventory", to: "automation", line: "stock", d: "M120 300H430" },
  { from: "fulfillment", to: "inventory", line: "stock", d: "M820 490V550L790 580H150L120 550V300" },
];
const lineColor = { catalog: "var(--volt)", order: "var(--order)", stock: "var(--ink)", data: "#7a8db8" };
const lineName = { catalog: "Product line", order: "Order line", stock: "Stock line", data: "Data line" };
const nameOf = (id: string) => stops.find((x) => x.id === id)!.name;

/** The parts of an e-commerce business drawn as a transit map. Pick a stop to see its connections. */
export function EcosystemMap() {
  const [id, setId] = React.useState("automation");
  const now = stops.find((x) => x.id === id)!;
  const near = (x: string) => x === id || now.feeds.includes(x) || now.needs.includes(x);
  const lit = (t: Track) => t.from === id || t.to === id;

  const detail = (
    <>
      <p className="t-lead max-w-[44ch]">{now.says}</p>
      <dl className="t-small mt-5 grid gap-x-10 gap-y-3 sm:grid-cols-2 lg:mt-0">
        <div><dt className="text-body">Passes on to</dt><dd className="mt-0.5 font-[540]">{now.feeds.map(nameOf).join(", ") || "You. This is where decisions are made."}</dd></div>
        <div><dt className="text-body">Depends on</dt><dd className="mt-0.5 font-[540]">{now.needs.map(nameOf).join(", ") || "Nothing. Everything starts here."}</dd></div>
      </dl>
      <p className="t-small mt-5 lg:mt-0"><Link href={now.href} className="wire">{now.service}</Link></p>
    </>
  );

  return (
    <div>
      {/* Map, from tablets up */}
      <div className="hidden md:block">
        <svg viewBox="-22 56 1282 540" className="w-full overflow-visible" fill="none">
          {tracks.map((t) => (
            <path key={t.from + t.to} d={t.d} pathLength={1} stroke={lineColor[t.line]} strokeWidth={lit(t) ? 11 : 7} strokeLinejoin="round" strokeLinecap="round" className="draw transition-[opacity,stroke-width] duration-300" opacity={lit(t) ? 1 : 0.22} />
          ))}
          {stops.map((x) => {
            const on = x.id === id;
            const dx = x.label === "r" ? 34 : x.label === "l" ? -34 : 0;
            const dy = x.label === "t" ? -36 : x.label === "b" ? 52 : 8;
            const at = x.id === "automation" ? { dx: 24, dy: -28 } : { dx, dy };
            return (
              <g
                key={x.id}
                role="button"
                tabIndex={0}
                aria-pressed={on}
                aria-label={x.name}
                onClick={() => setId(x.id)}
                onPointerEnter={(e) => e.pointerType === "mouse" && setId(x.id)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setId(x.id); } }}
                className="stop cursor-pointer outline-none"
              >
                <rect x={x.x - 60} y={x.y - 60} width="120" height="120" fill="transparent" />
                <circle cx={x.x} cy={x.y} r={on ? 21 : 14} fill={on ? "var(--ink)" : "#fff"} stroke="var(--ink)" strokeWidth="6" className="transition-[r,fill] duration-300" />
                <text
                  x={x.x + at.dx}
                  y={x.y + at.dy}
                  textAnchor={x.label === "r" || x.id === "automation" ? "start" : x.label === "l" ? "end" : "middle"}
                  fontSize="25"
                  fontWeight={on ? 620 : 520}
                  letterSpacing="-0.6"
                  fill={near(x.id) ? "var(--ink)" : "#5d6880"}
                >
                  {x.name}
                </text>
              </g>
            );
          })}
        </svg>
        <ul className="t-note mt-2 flex flex-wrap gap-x-7 gap-y-2 text-body" aria-label="Lines on the map">
          {(Object.keys(lineColor) as (keyof typeof lineColor)[]).map((k) => (
            <li key={k} className="flex items-center gap-2"><span className="h-[5px] w-7 rounded-full" style={{ background: lineColor[k] }} aria-hidden />{lineName[k]}</li>
          ))}
        </ul>
        <div className="mt-10 border-t border-line pt-8" aria-live="polite">
          <h3 className="t-h3 mb-4">{now.name}</h3>
          <div key={id} className="swap lg:grid lg:grid-cols-[1.1fr_1.4fr_auto] lg:gap-14">{detail}</div>
        </div>
      </div>

      {/* One vertical line on phones */}
      <ol className="relative md:hidden">
        <span className="absolute bottom-6 left-[0.6875rem] top-6 w-1.5 rounded-full bg-volt" aria-hidden />
        {stops.map((x) => {
          const on = x.id === id;
          return (
            <li key={x.id} className="relative pl-11">
              <button type="button" aria-expanded={on} onClick={() => setId(x.id)} className="flex min-h-12 w-full items-center text-left">
                <span className={cn("absolute left-0 grid size-7 place-items-center rounded-full border-[5px] border-ink transition-colors", on ? "bg-ink" : near(x.id) ? "bg-sky" : "bg-white")} aria-hidden />
                <span className={cn("text-xl tracking-[-0.025em]", on ? "font-[620]" : "font-[520]")}>{x.name}</span>
              </button>
              {on ? <div className="drop-in pb-7 pt-1">{detail}</div> : null}
            </li>
          );
        })}
      </ol>
    </div>
  );
}

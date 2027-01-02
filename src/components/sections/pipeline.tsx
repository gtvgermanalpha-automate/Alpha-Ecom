"use client";

import Image from "next/image";
import * as React from "react";

import { channels, pounds, priceFor, product, profitFor } from "@/lib/demo";
import { cn } from "@/lib/utils";
import { LineFilm } from "@/components/film/line-film";
import { Hint } from "@/components/shared/hint";
import { RichInline } from "@/components/shared/rich-text";

const steps = [
  { name: "Product source", does: "Reads the supplier's file on a schedule, whatever shape it arrives in." },
  { name: "Data processing", does: "Cleans names, fills gaps it can prove and flags the ones it can't." },
  { name: "Marketplace listing", does: "Writes the product in each marketplace's own format, then publishes it." },
  { name: "Price synchronization", does: "Works out a price per channel from your cost, fees and margin." },
  { name: "Inventory updates", does: "Shares one stock figure and keeps a few units back where a channel is slow." },
  { name: "Order processing", does: "Books the courier, sends the tracking and tries again when something is down." },
  { name: "Reporting", does: "Shows what each sale leaves you after fees and delivery." },
];

const sold: Record<string, number> = { shopify: 6, ebay: 9, onbuy: 4, amazon: 7 };
const reserve: Record<string, number> = { shopify: 0, ebay: 0, onbuy: 2, amazon: 1 };

const Row = ({ children, className }: { children: React.ReactNode; className?: string }) => (
  <div className={cn("row flex items-center justify-between gap-5 border-b border-ink-line py-3.5 last:border-0", className)}>{children}</div>
);
const Logo = ({ id }: { id: string }) => {
  const c = channels.find((x) => x.id === id)!;
  return <span className="grid h-8 w-24 shrink-0 place-items-center rounded-md bg-white px-2.5"><Image src={c.logo} alt={c.name} width={76} height={26} className="max-h-[1.125rem] w-auto object-contain" /></span>;
};

/**
 * Seven steps of the automation, each one something to try. With `film`, a parcel travels the
 * line beside them: on large screens the page holds still and scrolling moves it from station
 * to station; on small screens the steps are a row to press.
 */
export function Pipeline({ film, heading, intro }: { film?: boolean; heading?: string; intro?: string }) {
  const start = film ? 0 : 3;
  const [at, setAt] = React.useState(start);
  const track = React.useRef<HTMLDivElement>(null);
  const [cost, setCost] = React.useState(product.cost);
  const [stock, setStock] = React.useState(product.stock);
  const [market, setMarket] = React.useState<"ebay" | "onbuy">("onbuy");
  const [down, setDown] = React.useState(false);
  const tabs = React.useRef<(HTMLButtonElement | null)[]>([]);

  // On phones the steps are a scrolling row: start with the open step in view.
  React.useEffect(() => {
    const tab = tabs.current[start];
    const row = tab?.parentElement;
    if (tab && row) row.scrollLeft = tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2;
  }, [start]);

  // Held on screen: where the page is decides which station the parcel is at.
  const held = () => {
    const el = track.current;
    return el && el.offsetHeight > innerHeight * 1.5 ? el : null;
  };
  React.useEffect(() => {
    if (!film) return;
    let last = -1;
    const onScroll = () => {
      const el = held();
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > innerHeight || r.bottom < 0) return;
      const n = Math.min(steps.length - 1, Math.max(0, Math.floor((-r.top / (r.height - innerHeight)) * steps.length)));
      if (n !== last) setAt((last = n));
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [film]);

  // Where the section is not held (small laptops), the parcel makes the trip once by itself,
  // until the visitor presses or changes something.
  const used = React.useRef(false);
  React.useEffect(() => {
    const el = track.current?.querySelector(".journey-film");
    if (!film || !el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => {
      if (used.current || document.hidden || innerWidth < 1024 || held()) return;
      // Only while the middle of the picture is on screen.
      const r = el.getBoundingClientRect(), middle = (r.top + r.bottom) / 2;
      if (middle < 0 || middle > innerHeight) return;
      setAt((n) => Math.min(n + 1, steps.length - 1));
    }, 4500);
    return () => clearInterval(id);
  }, [film]);

  const go = (i: number, focus = false) => {
    const n = (i + steps.length) % steps.length;
    const el = held();
    if (el) window.scrollTo({ top: el.getBoundingClientRect().top + scrollY + ((n + 0.5) / steps.length) * (el.offsetHeight - innerHeight), behavior: "instant" });
    setAt(n);
    const tab = tabs.current[n];
    if (focus) tab?.focus({ preventScroll: true });
    // Keep the chosen step in view inside its own scrolling row, without moving the page.
    const row = tab?.parentElement;
    if (tab && row) row.scrollTo({ left: tab.offsetLeft - row.clientWidth / 2 + tab.clientWidth / 2, behavior: "smooth" });
  };
  const onKey = (e: React.KeyboardEvent) => {
    const move = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (move) { e.preventDefault(); go(at + move, true); }
  };

  const scenes: React.ReactNode[] = [
    <div key="source">
      <p className="t-small text-body-dark">supplier-stock.csv, as it arrived</p>
      <div className="no-bar mt-4 overflow-x-auto" tabIndex={0} role="group" aria-label="Supplier file, scrollable">
        <table className="num w-full min-w-[34rem] text-left font-code text-[0.8125rem]">
          <thead className="text-body-dark"><tr>{["CODE", "DESC", "COL", "QTY", "COST"].map((h) => <th key={h} className="border-b border-ink-line py-2.5 pr-5 font-normal">{h}</th>)}</tr></thead>
          <tbody>
            {[["0417", "HEADPHNS STUDIO 40MM  BLK", "Blk", "48", "62"], ["417-B", "headphones studio blue", "", "12 pcs", "£62.00"], ["0418", "SPKR DESK PAIR", "Black", "-3", "88"]].map((r, i) => (
              <tr key={i} className={i === 0 ? "text-fore" : "text-body-dark"}>
                {r.map((c, j) => {
                  const bad = (i === 0 && j === 1) || (i === 1 && (j === 2 || j === 3)) || (i === 2 && j === 3);
                  return <td key={j} className="border-b border-ink-line py-3 pr-5"><span className={cn(bad && "rounded bg-stone/35 px-1.5 py-0.5 text-fore")}>{c || "empty"}</span></td>;
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="t-small mt-5 text-body-dark">Four values a marketplace would reject. We follow the first row from here.</p>
    </div>,
    <div key="clean">
      {[["Name", "HEADPHNS STUDIO 40MM  BLK", product.name], ["Code", "0417", product.sku], ["Color", "Blk", "Black"], ["Driver size", "inside the name", "40 mm"], ["Barcode", "missing", "Found in the supplier's catalog"], ["Weight", "missing", "Sent to a person to measure"]].map(([f, a, b], i) => (
        <div key={f} className="grid grid-cols-[1fr_1.4fr] items-baseline gap-x-5 border-b border-ink-line py-3 text-[0.9375rem] last:border-0 sm:grid-cols-[7rem_1fr_1.2fr]">
          <span className="text-body-dark max-sm:row-span-2">{f}</span>
          <span className="font-code text-[0.8125rem] text-body-dark line-through decoration-ink-line decoration-2">{a}</span>
          <span className={cn("font-[540]", i === 5 && "text-silver")}>{b}</span>
        </div>
      ))}
    </div>,
    <div key="listing">
      <Hint>Press a format to see the listing change</Hint>
      <div className="flex gap-2" role="group" aria-label="Marketplace format">
        {(["ebay", "onbuy"] as const).map((m) => (
          <button key={m} type="button" aria-pressed={market === m} onClick={() => setMarket(m)} className={cn("h-11 rounded-md px-4 text-[0.9375rem] font-[540] transition-colors", market === m ? "bg-ink text-white" : "bg-ink-3 text-fore hover:bg-ink-line")}>
            {m === "ebay" ? "eBay format" : "OnBuy format"}
          </button>
        ))}
      </div>
      <pre key={market} className="swap no-bar mt-5 overflow-x-auto font-code text-[0.8125rem] leading-[1.85] text-body-dark" tabIndex={0}>
        <code>
          {(market === "ebay"
            ? [["sku", `"${product.sku}"`], ["title", '"Studio Headphones Over-Ear Wired 40mm Black"'], ["condition", '"NEW"'], ["aspects.Color", '["Black"]'], ["price", `"${priceFor(cost, 0.13).toFixed(2)}"`], ["quantity", `${stock}`]]
            : [["uid", `"${product.sku}"`], ["product_name", '"Studio Headphones, Black"'], ["product_codes", '["5012345678900"]'], ["condition", '"new"'], ["price", `${priceFor(cost, 0.09).toFixed(2)}`], ["stock", `${Math.max(0, stock - 2)}`]]
          ).map(([k, v]) => <React.Fragment key={k}><span className="text-silver">{k}</span>: <span className="text-fore">{v}</span>{"\n"}</React.Fragment>)}
        </code>
      </pre>
      <p className="t-small mt-4 text-body-dark">Same product, two formats. Simplified to stay readable.</p>
    </div>,
    <div key="price">
      <Hint>Drag the dot and watch every price change</Hint>
      <label htmlFor="cost" className="flex items-baseline justify-between"><span>Supplier cost</span><output htmlFor="cost" className="num text-2xl font-[560] tracking-[-0.03em]">{pounds(cost)}</output></label>
      <input id="cost" type="range" min={40} max={90} value={cost} onChange={(e) => setCost(+e.target.value)} className="range mt-3 w-full" style={{ "--at": `${((cost - 40) / 50) * 100}%` } as React.CSSProperties} />
      <div className="num mt-4">
        {channels.map((c) => (
          <Row key={c.id}>
            <Logo id={c.id} />
            <span className="t-small mr-auto hidden text-body-dark sm:block">example fee {Math.round(c.fee * 100)}%</span>
            <span key={priceFor(cost, c.fee)} className="drop-in text-xl font-[560] tracking-[-0.03em]">{pounds(priceFor(cost, c.fee))}</span>
          </Row>
        ))}
      </div>
      <p className="t-small mt-4 text-body-dark">Rule: cost plus {pounds(product.delivery)} delivery, channel fee and a 22% margin, ending in .99.</p>
    </div>,
    <div key="stock">
      <Hint>Press − or + and watch every channel</Hint>
      <div className="flex items-center justify-between gap-5">
        <span id="count">Counted on the shelf</span>
        <div className="flex items-center gap-2" role="group" aria-labelledby="count">
          <button type="button" aria-label="Remove one" disabled={stock === 0} onClick={() => setStock(stock - 1)} className="grid size-11 place-items-center rounded-md bg-ink-3 text-xl hover:bg-ink-line disabled:opacity-40">−</button>
          <output key={stock} className="drop-in num w-16 text-center text-3xl font-[560] tracking-[-0.04em]">{stock}</output>
          <button type="button" aria-label="Add one" disabled={stock === 99} onClick={() => setStock(stock + 1)} className="grid size-11 place-items-center rounded-md bg-ink-3 text-xl hover:bg-ink-line disabled:opacity-40">+</button>
        </div>
      </div>
      <button type="button" onClick={() => setStock(stock > 1 ? 1 : product.stock)} className="wire t-small mt-3">{stock > 1 ? "Try with one left" : "Restock"}</button>
      <div className="num mt-4">
        {channels.map((c) => {
          const q = Math.max(0, stock - reserve[c.id]);
          return (
            <Row key={c.id}>
              <Logo id={c.id} />
              <span className="t-small mr-auto hidden text-body-dark sm:block">{reserve[c.id] ? `keeps ${reserve[c.id]} back` : "shows all"}</span>
              <span key={q} className={cn("drop-in text-right font-[560]", q === 0 && "text-silver")}>{q === 0 ? "Paused, not oversold" : `${q} for sale`}</span>
            </Row>
          );
        })}
      </div>
    </div>,
    <div key="order">
      <Hint>Flip the switch and see what happens</Hint>
      <label className="flex cursor-pointer items-center justify-between gap-5">
        <span>Pretend the courier&apos;s system is down</span>
        <input type="checkbox" role="switch" checked={down} onChange={(e) => setDown(e.target.checked)} className="switch" />
      </label>
      <ol key={String(down)} className="relative mt-6 space-y-5">
        <span className="absolute bottom-3 left-[0.4375rem] top-3 w-0.5 bg-ink-line" aria-hidden />
        {(down
          ? [["10:14:02", "Order 2042 paid on eBay", 1], ["10:14:02", "One unit reserved, stock updated", 1], ["10:14:03", "Courier not answering. Kept in the queue", 2], ["10:15:03", "Second try, still down. Alert sent to the team", 2], ["10:20:04", "Third try worked. Label printed, tracking sent", 1]]
          : [["10:14:02", "Order 2042 paid on eBay", 1], ["10:14:02", "One unit reserved, stock updated", 1], ["10:14:03", "Courier booked, label printed", 1], ["10:14:05", "Tracking number sent to eBay and the buyer", 1]]
        ).map(([t, text, k], i) => (
          <li key={i} className="drop-in relative grid grid-cols-[1fr_auto] gap-4 pl-8" style={{ animationDelay: `${i * 140}ms`, animationFillMode: "both" }}>
            <span className={cn("absolute left-0 top-1.5 size-4 rounded-full ring-4 ring-ink-2", k === 2 ? "bg-stone" : "bg-silver")} aria-hidden />
            <span className="leading-snug">{text}</span><time className="num t-small text-body-dark">{t}</time>
          </li>
        ))}
      </ol>
      {down ? <p className="t-small mt-6 text-body-dark">The buyer never notices. Nobody had to sit and refresh.</p> : null}
    </div>,
    <div key="report" className="num">
      <p className="t-small text-body-dark">Left over per sale, after fees and delivery</p>
      <div className="mt-3">
        {channels.map((c) => {
          const each = profitFor(cost, c.fee);
          const best = Math.max(...channels.map((x) => profitFor(cost, x.fee)));
          return (
            <Row key={c.id}>
              <Logo id={c.id} />
              <span className="h-2 flex-1 overflow-hidden rounded-full bg-ink-3" aria-hidden><span className="block h-full origin-left rounded-full bg-silver transition-transform duration-500" style={{ transform: `scaleX(${each / best})` }} /></span>
              <span className="w-16 text-right font-[560]">{pounds(each)}</span>
              <span className="t-small hidden w-16 text-right text-body-dark sm:block">{sold[c.id]} sold</span>
            </Row>
          );
        })}
      </div>
      <p className="mt-5 flex items-baseline justify-between"><span>Today, all channels</span><span className="text-3xl font-[560] tracking-[-0.04em]">{pounds(channels.reduce((n, c) => n + profitFor(cost, c.fee) * sold[c.id], 0))}</span></p>
      <button type="button" onClick={() => go(3, true)} className="wire t-small mt-3 text-left">Change the cost and watch this total move</button>
    </div>,
  ];

  const tab = (s: (typeof steps)[number], i: number, children: React.ReactNode, className: string) => (
    <button
      key={s.name}
      ref={(el) => { tabs.current[i] = el; }}
      type="button"
      role="tab"
      id={`step-${i}`}
      aria-selected={at === i}
      aria-controls="step-panel"
      tabIndex={at === i ? 0 : -1}
      onClick={() => go(i)}
      data-state={at === i ? "on" : i < at ? "past" : "next"}
      className={className}
    >
      {children}
    </button>
  );
  const next = at === steps.length - 1 ? "Start again" : `Next: ${steps[at + 1].name.toLowerCase()}`;

  if (film)
    return (
      <div ref={track} className="journey" onPointerDown={() => { used.current = true; }} onKeyDown={() => { used.current = true; }}>
        <div className="journey-in wrap">
          <div className="journey-head grid items-end gap-x-16 gap-y-3 lg:grid-cols-12">
            <h2 className="t-h2 lg:col-span-8">{heading}</h2>
            <p className="t-small text-body-dark lg:col-span-4"><RichInline text={intro ?? ""} /></p>
          </div>
          <div className="journey-film frame relative">
            <LineFilm at={at} of={steps.length} />
            <Hint className="hint-over">Press any step below to move the parcel</Hint>
          </div>
          <div id="step-panel" role="tabpanel" aria-labelledby={`step-${at}`} className="journey-panel">
            <div key={at} className="swap">
              <h3 className="t-h3 max-lg:hidden">{steps[at].name}</h3>
              <p className="t-body mt-2 max-w-[44ch] text-body-dark">{steps[at].does}</p>
              <div className="journey-try panel-sys mt-5 p-5 sm:p-6">{scenes[at]}</div>
            </div>
            <p className="t-note mt-4 text-body-dark">Demonstration with example data and example fees.</p>
          </div>
          <div role="tablist" aria-label="Steps of the automation" onKeyDown={onKey} className="rail no-bar" style={{ "--at": at / (steps.length - 1) } as React.CSSProperties}>
            {steps.map((s, i) => tab(s, i, s.name, "rail-step"))}
          </div>
        </div>
      </div>
    );

  return (
    <div className="grid gap-x-14 gap-y-8 lg:grid-cols-12">
      <div role="tablist" aria-label="Steps of the automation" aria-orientation="vertical" onKeyDown={onKey} className="steps no-bar relative -mx-5 flex snap-x overflow-x-auto px-5 sm:-mx-8 sm:px-8 lg:col-span-5 lg:mx-0 lg:block lg:overflow-visible lg:px-0">
        {steps.map((s, i) => (
          tab(s, i, <>
            <span className="step-name block whitespace-nowrap font-[540] tracking-[-0.03em]">{s.name}</span>
            <span className={cn("step-does hidden lg:grid", at === i ? "grid-rows-[1fr]" : "grid-rows-[0fr]")}><span className="overflow-hidden"><span className="t-body block max-w-[40ch] pt-2 text-body-dark">{s.does}</span></span></span>
          </>, cn("step relative shrink-0 snap-start text-left transition-colors", at === i ? "text-fore" : "text-body-dark hover:text-fore"))
        ))}
      </div>

      <div className="lg:col-span-7">
        <div id="step-panel" role="tabpanel" aria-labelledby={`step-${at}`} className="panel-sys flex min-h-[29rem] flex-col p-5 sm:p-8">
          <p className="t-body mb-6 text-body-dark lg:hidden">{steps[at].does}</p>
          <div key={at} className="swap flex-1">{scenes[at]}</div>
        </div>
        <div className="mt-4 flex items-center justify-between gap-4">
          <p className="t-note text-body-dark">Demonstration with example data and example fees.</p>
          <button type="button" onClick={() => go(at + 1)} className="wire shrink-0">{next}</button>
        </div>
      </div>
    </div>
  );
}

"use client";

import Image from "next/image";
import * as React from "react";

import { channels, pounds, priceFor, product, shelf } from "@/lib/demo";
import { cn } from "@/lib/utils";
import { Hint } from "@/components/shared/hint";

type Order = { no: number; channel: string; state: "New" | "Labeled" | "Sent"; fresh?: boolean };
type Wire = { id: string; d: string };

const first: Order[] = [
  { no: 2041, channel: "shopify", state: "Labeled" },
  { no: 2040, channel: "amazon", state: "Sent" },
  { no: 2039, channel: "ebay", state: "Sent" },
];
const nameOf = (id: string) => channels.find((c) => c.id === id)!.name;
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

/** Wire with square runs and cut corners, from one panel edge to another. */
function route(x1: number, y1: number, x2: number, y2: number, vertical: boolean): string {
  if (vertical) return swap(route(y1, x1, y2, x2, false));
  const mid = (x1 + x2) / 2;
  const c = Math.min(12, Math.abs(y2 - y1) / 2);
  const s = Math.sign(y2 - y1);
  if (c < 1) return `M${x1} ${y1}L${x2} ${y2}`;
  return `M${x1} ${y1}L${mid - c} ${y1}L${mid} ${y1 + s * c}L${mid} ${y2 - s * c}L${mid + c} ${y2}L${x2} ${y2}`;
}
const swap = (d: string) => d.replace(/([ML])([-\d.]+) ([-\d.]+)/g, "$1$3 $2");

/**
 * A working model of the thing we build. Buying on any channel sends an order
 * to the product record, which lowers the stock everywhere else.
 */
export function OrderBoard() {
  const board = React.useRef<HTMLDivElement>(null);
  const layer = React.useRef<SVGGElement>(null);
  const touched = React.useRef(false);
  const nextNo = React.useRef(2042);
  const [wires, setWires] = React.useState<Wire[]>([]);
  const [stock, setStock] = React.useState(product.stock);
  const [shown, setShown] = React.useState<Record<string, number>>(() => Object.fromEntries(channels.map((c) => [c.id, product.stock])));
  const [orders, setOrders] = React.useState(first);
  const [today, setToday] = React.useState<Record<string, number>>({ shopify: 6, ebay: 9, onbuy: 4, amazon: 7 });
  const [hot, setHot] = React.useState<string | null>(null);
  const [say, setSay] = React.useState("Waiting for the next sale.");

  // Wires are measured from the real panels, so they fit every screen size.
  React.useEffect(() => {
    const el = board.current;
    if (!el) return;
    const measure = () => {
      const base = el.getBoundingClientRect();
      const box = (k: string) => {
        const n = el.querySelector(`[data-node="${k}"]`);
        const r = n?.getBoundingClientRect();
        return r && r.width ? { l: r.left - base.left, r: r.right - base.left, t: r.top - base.top, b: r.bottom - base.top, x: r.left - base.left + r.width / 2, y: r.top - base.top + r.height / 2 } : null;
      };
      const core = box("core");
      if (!core) return;
      const upright = base.width < 620;
      const out: Wire[] = [];
      channels.forEach((c, i) => {
        const b = box(c.id);
        if (!b) return;
        const at = (i + 1) / (channels.length + 1);
        out.push({ id: c.id, d: upright ? route(b.x, b.b, core.l + (core.r - core.l) * at, core.t, true) : route(b.r, b.y, core.l, core.t + (core.b - core.t) * at, false) });
      });
      ["orders", "label", "today"].forEach((k, i) => {
        const b = box(k);
        if (b) out.push({ id: k, d: upright ? route(core.x, core.b, b.x, b.t, true) : route(core.r, core.t + (core.b - core.t) * ((i + 1) / 4), b.l, b.y, false) });
      });
      setWires(out);
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const pulse = React.useCallback(async (id: string, kind: "order" | "data", back = false) => {
    const path = board.current?.querySelector<SVGPathElement>(`[data-wire="${id}"]`);
    if (!path || !layer.current || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const len = path.getTotalLength();
    const seg = kind === "order" ? 26 : 16;
    const p = path.cloneNode() as SVGPathElement;
    p.removeAttribute("data-wire");
    p.setAttribute("class", "");
    p.setAttribute("stroke", kind === "order" ? "var(--silver)" : "#6f9c82");
    p.setAttribute("stroke-width", kind === "order" ? "4" : "3");
    p.setAttribute("stroke-linecap", "round");
    p.setAttribute("stroke-dasharray", `${seg} ${len + seg}`);
    layer.current.append(p);
    const run = [{ strokeDashoffset: seg }, { strokeDashoffset: -len }];
    await p.animate(back ? run.reverse() : run, { duration: 380 + len * 1.4, easing: "cubic-bezier(.45,0,.3,1)" }).finished.catch(() => {});
    p.remove();
  }, []);

  const buy = React.useCallback(
    async (id: string) => {
      const no = nextNo.current++;
      setHot(id);
      setSay(`${nameOf(id)} sells one.`);
      await pulse(id, "order");
      setStock((s) => (s > 1 ? s - 1 : product.stock));
      setSay(`Order ${no} received. Updating stock on the other channels.`);
      await Promise.all([
        pulse("orders", "order").then(() => {
          setOrders((o) => [{ no, channel: id, state: "New" as const, fresh: true }, ...o.map((x) => ({ ...x, fresh: false }))].slice(0, 3));
          setToday((t) => ({ ...t, [id]: t[id] + 1 }));
        }),
        ...channels.map((c) => pulse(c.id, "data", true).then(() => setShown((s) => ({ ...s, [c.id]: s[c.id] > 1 ? s[c.id] - 1 : product.stock })))),
      ]);
      setHot(null);
      await wait(500);
      await pulse("label", "order");
      setOrders((o) => o.map((x) => (x.no === no ? { ...x, state: "Labeled" } : x)));
      setSay(`Order ${no} is booked with the courier. Nobody typed anything.`);
    },
    [pulse]
  );

  // Two orders play by themselves to show the idea, then it waits for the visitor.
  React.useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let off = false;
    (async () => {
      for (const [id, ms] of [["ebay", 2600], ["onbuy", 5200]] as const) {
        await wait(ms);
        if (off || touched.current || document.hidden) return;
        buy(id);
      }
    })();
    return () => { off = true; };
  }, [buy]);

  const most = Math.max(...Object.values(today));

  return (
    <div>
      <Hint className="mb-5">Press Buy one and watch the stock</Hint>
      <div ref={board} className="board relative">
        <svg className="pointer-events-none absolute inset-0 size-full overflow-visible" fill="none" aria-hidden>
          {wires.map((w) => (
            <path key={w.id} data-wire={w.id} d={w.d} className={cn("transition-[stroke] duration-300", hot === w.id ? "stroke-silver" : "stroke-ink-line")} strokeWidth="1.75" />
          ))}
          <g ref={layer} />
        </svg>

        <ul className="board-channels" aria-label="Sales channels in this demonstration">
          {channels.map((c, i) => (
            <li key={c.id} data-node={c.id} onPointerEnter={() => setHot(c.id)} onPointerLeave={() => setHot(null)} className="panel settle board-channel" style={{ animationDelay: `${120 + i * 70}ms` }}>
              <Image src={c.logo} alt={c.name} width={96} height={36} sizes="96px" className="board-logo" />
              <p className="board-facts num">
                <span className="block text-[0.9375rem] font-[560] tracking-[-0.02em]">{pounds(priceFor(shelf.trainers.cost, c.fee))}</span>
                <span key={shown[c.id]} className={cn("t-note -mx-1 rounded px-1 text-body", shown[c.id] !== product.stock && "flash")}>{shown[c.id]} left</span>
              </p>
              <button
                type="button"
                onClick={() => { touched.current = true; buy(c.id); }}
                aria-label={`Buy one on ${c.name}`}
                className="board-buy rounded-full bg-brand text-[0.8125rem] font-[560] text-ink transition-colors hover:bg-ink hover:text-white active:translate-y-px"
              >
                Buy one
              </button>
            </li>
          ))}
        </ul>

        <div data-node="core" className="panel settle board-core" style={{ animationDelay: "60ms" }}>
          <div className="board-pic"><Image src={shelf.trainers.image} alt="" fill sizes="(max-width: 640px) 120px, 260px" className="object-contain mix-blend-multiply" /></div>
          <div className="p-4">
            <p className="text-[0.9375rem] font-[560] leading-tight tracking-[-0.02em]">{shelf.trainers.name}</p>
            <p className="t-note mt-1 text-body">{shelf.trainers.sku}</p>
            <p className="num mt-3 flex items-end gap-2 border-t border-line pt-3">
              <span key={stock} className="drop-in text-[2.75rem] font-[560] leading-[0.85] tracking-[-0.05em]">{stock}</span>
              <span className="t-note leading-tight text-body">in stock,<br />one record</span>
            </p>
          </div>
        </div>

        <div className="board-ops">
          <div data-node="orders" className="panel-sys settle overflow-hidden" style={{ animationDelay: "260ms" }}>
            <p className="t-note border-b border-ink-line px-4 py-2.5 text-body-dark">Orders</p>
            <ul className="num text-[0.8125rem]">
              {orders.map((o) => (
                <li key={o.no} className={cn("flex items-center gap-2.5 whitespace-nowrap border-b border-ink-line px-4 py-2.5 last:border-0", o.fresh && "drop-in")}>
                  <span className={cn("size-2 shrink-0 rounded-full", o.state === "New" ? "bg-stone" : o.state === "Sent" ? "bg-ink-line" : "bg-silver")} aria-hidden />
                  <span className="font-[540]">{o.no}</span>
                  <span className="text-body-dark">{nameOf(o.channel)}</span>
                  <span className="ml-auto text-body-dark">{o.state}</span>
                </li>
              ))}
            </ul>
          </div>
          <div data-node="label" className="panel settle hidden items-center gap-4 p-4 sm:flex" style={{ animationDelay: "330ms" }}>
            <svg viewBox="0 0 64 44" className="h-11 w-16 shrink-0" aria-hidden>
              {[0, 5, 8, 14, 17, 23, 29, 32, 38, 41, 47, 50, 56, 61].map((x, i) => <rect key={x} x={x} width={i % 3 === 0 ? 3 : 1.6} height="44" fill="var(--ink)" />)}
            </svg>
            <p className="num text-[0.8125rem] leading-snug">
              <span className="block font-[540]">Courier label</span>
              <span className="text-body">Order {orders.find((o) => o.state !== "New")?.no}</span>
            </p>
          </div>
          <div data-node="today" className="panel-sys settle hidden p-4 sm:block" style={{ animationDelay: "400ms" }}>
            <p className="t-note text-body-dark">Orders today</p>
            <ul className="num mt-3 space-y-2 text-[0.8125rem]">
              {channels.map((c) => (
                <li key={c.id} className="grid grid-cols-[3.6rem_1fr_1.25rem] items-center gap-2">
                  <span className="text-body-dark">{c.name}</span>
                  <span className="h-1.5 origin-left rounded-full bg-silver transition-transform duration-700 ease-[var(--ease)]" style={{ transform: `scaleX(${today[c.id] / most})` }} aria-hidden />
                  <span className="text-right">{today[c.id]}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <p className="t-small mt-6 min-h-12 text-body-dark sm:min-h-0" role="status">
        <span className="text-fore">{say}</span> Demonstration with example data.
      </p>
    </div>
  );
}

import "@/styles/company.css";

import { cn } from "@/lib/utils";
import { AlphaMark } from "@/components/layout/logo";

const BARS = Array.from({ length: 44 }, (_, i) => [1.4, 3, 2, 3.6, 1.4, 2.6][(i * 7) % 6]);

/** Barcode that prints from left to right; `done` runs from 0 to 1. */
export function Barcode({ done = 1, className }: { done?: number; className?: string }) {
  return (
    <svg viewBox="0 0 220 40" preserveAspectRatio="none" className={className} aria-hidden>
      {BARS.map((w, i) => <rect key={i} x={i * 5} width={w} height="40" className="fill-[#d1d3d7] transition-[fill] duration-500 data-[on=true]:fill-ink" data-on={(i + 1) / BARS.length <= done + 0.001} />)}
    </svg>
  );
}

type Line = { name: string; value?: string; hint: string };

/** A courier label for a request: who it is from, what is inside and how much is still blank. */
export function ParcelLabel({ from, fromNote, lines, done = 1, status, stamp, className }: {
  from: Line;
  fromNote?: string;
  lines: Line[];
  done?: number;
  status: string;
  stamp?: string;
  className?: string;
}) {
  const row = (l: Line, big?: boolean) => (
    <div className="min-w-0 px-5 py-3.5 transition-colors duration-500 data-[on=true]:bg-[#f5f7fb] sm:px-6" data-on={Boolean(l.value)}>
      <p className="t-note text-body">{l.name}</p>
      <p className={cn("mt-0.5 break-words font-display font-[500] leading-[1.15] tracking-[-0.025em]", big ? "line-clamp-2 text-[1.625rem]" : "line-clamp-2 text-[1.1875rem]", !l.value && "text-[#6f7175]")}>{l.value || l.hint}</p>
      {big && fromNote ? <p className="t-small mt-0.5 truncate text-body">{fromNote}</p> : null}
    </div>
  );
  return (
    <div className={cn("relative overflow-clip rounded-3xl bg-white text-ink shadow-[0_40px_70px_-30px_rgb(2_4_8/0.75)]", className)}>
      <div className="flex items-center justify-between bg-stone px-5 py-3.5 sm:px-6">
        <AlphaMark className="h-8 w-auto translate-y-1 text-brand" />
        <span className="t-small font-[560]">{status}</span>
      </div>
      {row(from, true)}
      <div className="grid grid-cols-2 border-t border-line [&>*+*]:border-l [&>*]:border-line">
        {lines.slice(0, 2).map((l) => <div key={l.name} className="min-w-0">{row(l)}</div>)}
      </div>
      {lines.slice(2).map((l) => <div key={l.name} className="border-t border-line">{row(l)}</div>)}
      <div className="border-t border-line px-5 pb-5 pt-4 sm:px-6"><Barcode done={done} className="h-12 w-full" /></div>
      {stamp ? <p className="label-stamp absolute bottom-7 right-5 rounded-2xl border-[3px] border-[var(--strong)] bg-white px-5 py-2.5 font-display text-[1.75rem] font-[560] tracking-[-0.03em] text-[var(--strong)]">{stamp}</p> : null}
    </div>
  );
}

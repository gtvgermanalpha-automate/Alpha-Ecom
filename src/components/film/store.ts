/**
 * Keeps the site's films in order: one switch for all of them, and never more than two decoding
 * at once (the two that fill most of the window).
 */
type Entry = { el: HTMLVideoElement; ratio: number; hold: boolean; start: () => void; stop: () => void };

const KEY = "alpha-films";
const LIMIT = 2;
const entries = new Set<Entry>();
const listeners = new Set<() => void>();
let on: boolean | null = null;

function allowed() {
  if (on !== null) return on;
  if (typeof window === "undefined") return true;
  let saved: string | null = null;
  try {
    saved = window.localStorage.getItem(KEY);
  } catch {}
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  const quiet =
    window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
    connection?.saveData === true ||
    /(^|-)2g$/.test(connection?.effectiveType ?? "");
  on = saved ? saved === "on" : !quiet;
  return on;
}

export function direct() {
  const wanted = [...entries].filter((e) => e.ratio > 0 && !e.hold && !e.el.closest("[data-idle]")).sort((a, b) => b.ratio - a.ratio);
  const rolling = new Set(allowed() ? wanted.slice(0, LIMIT) : []);
  for (const e of entries) {
    if (rolling.has(e)) e.start();
    else e.stop();
  }
  listeners.forEach((fn) => fn());
}

export function register(entry: Entry) {
  entries.add(entry);
  return () => {
    entries.delete(entry);
    direct();
  };
}

export const films = {
  allowed,
  subscribe(fn: () => void) {
    listeners.add(fn);
    return () => {
      listeners.delete(fn);
    };
  },
  /** "on" | "off" while a film is in view, "" when none is. */
  state: () => ([...entries].some((e) => e.ratio > 0) ? (allowed() ? "on" : "off") : ""),
  toggle() {
    on = !allowed();
    try {
      window.localStorage.setItem(KEY, on ? "on" : "off");
    } catch {}
    direct();
  },
};

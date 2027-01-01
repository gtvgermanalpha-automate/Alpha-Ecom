"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as React from "react";

import type { NavData } from "@/lib/content";
import { cn } from "@/lib/utils";
import { AlphaMark, Logo } from "@/components/layout/logo";
import { ButtonLink } from "@/components/ui/button";

type MenuKey = "services" | "solutions" | "platforms";
const MENUS: { key: MenuKey; label: string; href: string }[] = [
  { key: "services", label: "Services", href: "/services" },
  { key: "solutions", label: "Solutions", href: "/solutions" },
  { key: "platforms", label: "Platforms", href: "/platforms" },
];
const LINKS = [
  { label: "Work", href: "/portfolio" },
  { label: "Guides", href: "/blog" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/**
 * Transparent over the first screen (its colours follow the page's first screen, listed in `grounds`), solid once the page moves. It steps out of the
 * way while reading down and returns on the first scroll up.
 */
export function Header({ nav, email, grounds }: { nav: NavData; email: string; grounds: Record<string, "ink" | "flame"> }) {
  const pathname = usePathname();
  const [solid, setSolid] = React.useState(false);
  /** Colour of the first screen under the bar while the page has not left it yet. */
  const [under, setUnder] = React.useState<"ink" | "flame" | "paper" | null>(null);
  const [away, setAway] = React.useState(false);
  const [open, setOpen] = React.useState<MenuKey | null>(null);
  const [preview, setPreview] = React.useState(0);
  const sheet = React.useRef<HTMLDialogElement>(null);
  const bar = React.useRef<HTMLElement>(null);
  const timer = React.useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      // The home opening holds still while night turns to day: the bar stays clear and follows it.
      const opening = document.querySelector<HTMLElement>(".opening");
      const run = opening ? opening.offsetHeight - window.innerHeight : 0;
      setSolid(y > (run > 100 ? run + window.innerHeight * 0.6 : 24));
      const first = document.querySelector<HTMLElement>("main [data-ground]")?.dataset.ground;
      setUnder(run > 100 ? (y / run > 0.3 ? "flame" : "ink") : first === "ink" || first === "flame" ? first : "paper");
      if (Math.abs(y - last) > 8) {
        setAway(y > last && y > 480);
        last = y;
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // A new page closes everything.
  React.useEffect(() => {
    setOpen(null);
    sheet.current?.close();
  }, [pathname]);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      bar.current?.querySelector<HTMLElement>(`[data-menu="${open}"]`)?.focus();
    };
    const onDown = (e: PointerEvent) => {
      if (!bar.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  const show = (key: MenuKey) => {
    clearTimeout(timer.current);
    setOpen(key);
  };
  const hideSoon = () => {
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setOpen(null), 160);
  };

  const ground = solid || open ? undefined : (under ?? grounds[pathname] ?? (pathname.startsWith("/blog/") ? "ink" : undefined));
  const dark = ground === "ink";
  const isHere = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      ref={bar}
      onPointerLeave={(e) => e.pointerType === "mouse" && hideSoon()}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
      }}
      onFocus={() => setAway(false)}
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-[transform,background-color,box-shadow,color] duration-300 ease-[var(--ease)]",
        away && !open && "-translate-y-full",
        dark ? "on-dark text-white" : "text-ink",
        open ? "bg-paper" : solid ? "bg-paper/90 backdrop-blur-xl shadow-[0_1px_0_var(--line)]" : "bg-transparent"
      )}
    >
      <div className="wrap flex h-[var(--head)] items-center justify-between gap-6">
        <Logo onDark={dark} plain={ground === "flame"} />

        <nav aria-label="Main" className="hidden items-center gap-1 xl:flex">
          {MENUS.map((m) => (
            <button
              key={m.key}
              type="button"
              data-menu={m.key}
              aria-expanded={open === m.key}
              aria-controls={`menu-${m.key}`}
              onPointerEnter={(e) => e.pointerType === "mouse" && show(m.key)}
              onClick={(e) => setOpen(open === m.key && e.detail === 0 ? null : m.key)}
              className="group flex h-11 items-center gap-1.5 rounded-md px-3.5 text-[0.9688rem] font-[500] tracking-[-0.01em]"
            >
              <span className={cn("nav-word", (open === m.key || isHere(m.href)) && "is-on")}>{m.label}</span>
              <svg viewBox="0 0 10 6" className={cn("w-2.5 transition-transform duration-300", open === m.key && "rotate-180")} fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
                <path d="m1 1 4 4 4-4" />
              </svg>
            </button>
          ))}
          {LINKS.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isHere(l.href) ? "page" : undefined}
              onPointerEnter={(e) => e.pointerType === "mouse" && hideSoon()}
              className="flex h-11 items-center rounded-md px-3.5 text-[0.9688rem] font-[500] tracking-[-0.01em]"
            >
              <span className={cn("nav-word", isHere(l.href) && "is-on")}>{l.label}</span>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <ButtonLink href="/contact" small look={dark ? "white" : ground === "flame" ? "ink" : "flame"} className="hidden sm:inline-flex">
            Discuss your project
          </ButtonLink>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => sheet.current?.showModal()}
            className="-mr-2.5 grid size-11 place-items-center xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
              <path d="M3 8h18M9 16h12" />
            </svg>
          </button>
        </div>
      </div>

      {/* Large-screen panels. Their pages are only fetched ahead while the panel is open. */}
      {MENUS.map((m) => (
        <div
          key={m.key}
          id={`menu-${m.key}`}
          inert={open !== m.key}
          onPointerEnter={() => clearTimeout(timer.current)}
          className={cn(
            "absolute inset-x-0 top-full hidden overflow-hidden rounded-b-[var(--round)] bg-paper text-ink shadow-[0_50px_70px_-40px_rgb(60_25_8/0.5)] transition-[clip-path,visibility] duration-[480ms] ease-[var(--ease)] xl:block",
            open === m.key ? "visible [clip-path:inset(0_0_-4rem_0)]" : "invisible [clip-path:inset(0_0_100%_0)]"
          )}
        >
          <div className="wrap pb-11 pt-6">
            {m.key === "services" ? (
              <div className="grid grid-cols-12 gap-x-12">
                <ul className="col-span-6">
                  {nav.services.map((s, i) => (
                    <li key={s.href}>
                      <Link prefetch={open === m.key ? null : false}
                        href={s.href}
                        onPointerEnter={() => setPreview(i)}
                        onFocus={() => setPreview(i)}
                        className={cn("block py-1.5 font-display text-[2.375rem] font-[500] leading-[1.08] tracking-[-0.04em] transition-[color,transform] duration-300", preview === i ? "translate-x-2 text-rust" : "text-ink")}
                      >
                        {s.label}
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="col-span-6 border-l border-line pl-12">
                  <div key={preview} className="swap min-h-[13.5rem]">
                    <p className="t-lead max-w-[40ch]">{nav.services[preview]?.line}</p>
                    <ul className="t-small mt-5 grid grid-cols-2 gap-x-6 gap-y-1.5 text-body">
                      {nav.services[preview]?.items.map((i) => <li key={i}>{i}</li>)}
                    </ul>
                  </div>
                </div>
                <div className="t-small col-span-12 mt-7 flex flex-wrap items-center gap-x-7 gap-y-2 border-t border-line pt-5">
                  {nav.search.map((s) => (
                    <Link prefetch={open === m.key ? null : false} key={s.href} href={s.href} className="text-body hover:text-rust">{s.label}</Link>
                  ))}
                  <Link prefetch={open === m.key ? null : false} href="/services" className="wire ml-auto">All services</Link>
                </div>
              </div>
            ) : m.key === "solutions" ? (
              <div className="grid grid-cols-12 gap-x-12">
                <p className="t-lead col-span-3 pt-3 text-body">Start with the problem you have.</p>
                <ul className="col-span-9">
                  {nav.solutions.map((s) => (
                    <li key={s.href} className="border-b border-line last:border-0">
                      <Link prefetch={open === m.key ? null : false} href={s.href} onClick={() => setOpen(null)} className="group grid grid-cols-9 items-baseline gap-6 py-3.5">
                        <span className="col-span-6 font-display text-[1.625rem] font-[500] leading-snug tracking-[-0.03em] transition-colors group-hover:text-rust">{s.line}</span>
                        <span className="t-small col-span-3 text-body">{s.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="t-small col-span-9 col-start-4 mt-4"><Link prefetch={open === m.key ? null : false} href="/solutions" className="wire">All solutions</Link></div>
              </div>
            ) : (
              <div className="grid grid-cols-12 items-end gap-x-12">
                <ul className="col-span-9 grid grid-cols-6 gap-3">
                  {nav.platforms.map((p) => (
                    <li key={p.href}>
                      <Link prefetch={open === m.key ? null : false} href={p.href} className="group block">
                        <span className="grid h-36 place-items-center rounded-[1.5rem] bg-white px-5 transition-colors duration-300 group-hover:bg-flame-soft">
                          <Image src={p.logo} alt="" width={120} height={60} className="max-h-14 w-auto max-w-full object-contain" />
                        </span>
                        <span className="t-small mt-2.5 block font-[540] group-hover:text-rust">{p.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
                <div className="col-span-3">
                  <p className="t-small text-body">Also connected: Google, Meta, payment providers and couriers.</p>
                  <Link prefetch={open === m.key ? null : false} href="/platforms" className="wire t-small mt-4 inline-block">See what can sync</Link>
                </div>
              </div>
            )}
          </div>
        </div>
      ))}

      {/* Small-screen menu: a native modal dialog, so focus and Escape are handled by the browser */}
      <dialog
        ref={sheet}
        aria-label="Site menu"
        className="sheet on-dark m-0 h-dvh max-h-none w-screen max-w-none flex-col bg-ink text-white open:flex"
        onClick={(e) => {
          if ((e.target as HTMLElement).closest("a")) sheet.current?.close();
        }}
      >
        <div className="wrap flex h-[var(--head)] shrink-0 items-center justify-between">
          <AlphaMark className="h-[1.9rem] w-auto text-flame" />
          <button type="button" autoFocus onClick={() => sheet.current?.close()} aria-label="Close menu" className="-mr-2.5 grid size-11 place-items-center">
            <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="m5 5 14 14M19 5 5 19" /></svg>
          </button>
        </div>
        <nav aria-label="Mobile" className="wrap flex-1 overflow-y-auto overscroll-contain pb-8 pt-3">
          {MENUS.map((m) => (
            <details key={m.key} name="sheet" className="ask !border-ink-line">
              <summary className="!py-4 hover:!text-glow">
                <span className="font-display text-[2.125rem] font-[500] leading-none tracking-[-0.04em]">{m.label}</span>
                <span className="cross" aria-hidden />
              </summary>
              <ul className="space-y-0.5 pb-5">
                {(m.key === "services" ? [...nav.services, ...nav.search] : nav[m.key]).map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="block py-2.5 text-[1.0625rem] text-body-dark">{item.label}</Link>
                  </li>
                ))}
                <li><Link href={m.href} className="block py-2.5 text-[1.0625rem] font-[540] text-white">All {m.label.toLowerCase()}</Link></li>
              </ul>
            </details>
          ))}
          {LINKS.map((l) => (
            <Link key={l.href} href={l.href} className="block border-t border-ink-line py-4 font-display text-[2.125rem] font-[500] leading-none tracking-[-0.04em] last:border-b">{l.label}</Link>
          ))}
        </nav>
        <div className="wrap shrink-0 border-t border-ink-line py-5">
          <ButtonLink href="/contact" className="w-full">Discuss your project</ButtonLink>
          <a href={`mailto:${email}`} className="mt-4 block text-center text-body-dark">{email}</a>
        </div>
      </dialog>
    </header>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import { siteConfig } from "@/lib/site";
import { cn } from "@/lib/utils";
import type { NavChild, NavItem, NavMenu } from "@/lib/content";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { RichInline } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";

/** Everything the header shows is passed in, so the site's content is not sent to the browser. */
export type HeaderProps = {
  nav: NavItem[];
  contact: { label: string; href: string };
  consultation: string;
  viewAllServices: string;
  email: string;
};

const isActive = (pathname: string, href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

/**
 * The bar is clear over a page's opening picture. On the way down it steps out of the way; on
 * the way up it returns, solid. Each item opens one typographic sheet across the window.
 */
export function Header({ nav, contact, consultation, viewAllServices, email }: HeaderProps) {
  const [scrolled, setScrolled] = React.useState(false);
  const [away, setAway] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [open, setOpen] = React.useState<string | null>(null);
  // Pictures in a sheet are only fetched once a sheet has been opened.
  const [seen, setSeen] = React.useState(false);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const root = React.useRef<HTMLElement>(null);
  const closeMobile = React.useCallback(() => setMobileOpen(false), []);
  const pathname = usePathname();

  React.useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      const top = document.getElementById("site-topbar")?.offsetHeight ?? 0;
      setScrolled(y > top + 8);
      if (Math.abs(y - last) < 6) return;
      setAway(y > last && y > 480);
      last = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    setOpen(null);
    setAway(false);
  }, [pathname]);

  const later = (fn: () => void, ms: number) => {
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(fn, ms);
  };
  const show = (id: string | null, wait = 0) => {
    if (timer.current) clearTimeout(timer.current);
    const run = () => {
      setOpen(id);
      if (id) setSeen(true);
    };
    if (wait) later(run, wait);
    else run();
  };

  return (
    <header
      ref={root}
      className="site-header"
      data-scrolled={scrolled ? "" : undefined}
      data-away={away && !open ? "" : undefined}
      data-open={open ? "" : undefined}
      onMouseLeave={() => show(null, 160)}
      onMouseEnter={() => timer.current && clearTimeout(timer.current)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(null);
      }}
      onFocus={() => setAway(false)}
      onKeyDown={(e) => {
        if (e.key !== "Escape" || !open) return;
        root.current?.querySelector<HTMLElement>(`[aria-controls="sheet-${nav.findIndex((n) => n.href === open)}"]`)?.focus();
        setOpen(null);
      }}
    >
      <div className="site-header-bar">
        <Logo ground="auto" priority />
        <nav aria-label="Primary" className="ml-auto hidden h-full items-stretch xl:flex">
          {nav.map((item, i) => {
            const sheet = Boolean(item.columns || item.menu);
            const on = open === item.href;
            return (
              <div key={item.href} className="flex items-center" onMouseEnter={() => show(sheet ? item.href : null, open ? 90 : 60)}>
                <Link href={item.href} className="nav-link" data-on={on || (!open && isActive(pathname, item.href)) ? "" : undefined}>
                  {item.label}
                </Link>
                {sheet ? (
                  // Opens the sheet on touch screens and from the keyboard; a mouse only has to point.
                  <button
                    type="button"
                    aria-label={`${item.label} menu`}
                    aria-expanded={on}
                    aria-controls={`sheet-${i}`}
                    onPointerDown={(e) => {
                      e.preventDefault();
                      if (e.pointerType !== "mouse") show(on ? null : item.href);
                    }}
                    // A screen reader presses the button without a pointer or a key.
                    onClick={(e) => {
                      if (e.detail === 0) show(on ? null : item.href);
                    }}
                    onKeyDown={(e) => {
                      if (e.key !== "Enter" && e.key !== " ") return;
                      e.preventDefault();
                      show(on ? null : item.href);
                    }}
                    className="nav-more"
                  >
                    <i aria-hidden />
                  </button>
                ) : null}
                {sheet ? (
                  <div id={`sheet-${i}`} className="sheet on-dark" data-open={on ? "" : undefined}>
                    <div className="sheet-body">
                      {item.columns ? (
                        <ServicesSheet item={item} viewAll={viewAllServices} />
                      ) : item.menu ? (
                        <MenuSheet menu={item.menu} showImages={seen} />
                      ) : null}
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </nav>
        <div className="flex items-center gap-2 max-xl:ml-auto xl:ml-8">
          <Button asChild variant="header" className="hidden sm:inline-flex">
            <Link href={contact.href}>{consultation}</Link>
          </Button>
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            aria-haspopup="dialog"
            aria-expanded={mobileOpen}
            className="menu-button xl:hidden"
          >
            <i aria-hidden />
            <i aria-hidden />
          </button>
        </div>
      </div>
      <MobileNav
        open={mobileOpen}
        onClose={closeMobile}
        pathname={pathname}
        nav={nav}
        contact={contact}
        consultation={consultation}
        email={email}
      />
    </header>
  );
}

/** Every service at once, under its area: three columns of type, nothing to click through. */
function ServicesSheet({ item, viewAll }: { item: NavItem; viewAll: string }) {
  return (
    <>
      <div className="grid gap-x-12 lg:grid-cols-3">
        {item.columns?.map((col, i) => (
          <div key={col.heading ?? i} className="sheet-col" style={{ "--i": i } as React.CSSProperties}>
            <Link href={col.href ?? item.href} className="sheet-area">
              {col.heading}
            </Link>
            <ul className={cn("mt-6", col.items.length > 7 && "columns-2 gap-x-8")}>
              {col.items.map((child) => (
                <li key={child.href} className="break-inside-avoid">
                  <Link href={child.href} className="sheet-link">
                    {child.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Link href={item.href} className="sheet-all">
        {viewAll}
      </Link>
    </>
  );
}

/** A menu link; "#" links that a page listens for are plain anchors. */
function MenuLink({ child, className, children }: { child: NavChild; className?: string; children: React.ReactNode }) {
  const Tag = child.native ? "a" : Link;
  return (
    <Tag href={child.href} className={className}>
      {children}
    </Tag>
  );
}

/** Case studies, articles or company pages: names set large, with what each one is beside it. */
function MenuSheet({ menu, showImages }: { menu: NavMenu; showImages: boolean }) {
  return (
    <div className="grid gap-x-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.6fr)]">
      <div className="sheet-col flex flex-col items-start">
        {menu.title ? <p className="voice-serif text-[2.75rem] text-white">{menu.title}</p> : null}
        {menu.description ? (
          <p className="mt-4 line-clamp-4 max-w-xs text-[0.9375rem] leading-relaxed text-ink-soft">
            <RichInline text={menu.description} light />
          </p>
        ) : null}
        {menu.cta ? (
          <Link href={menu.cta.href} className="sheet-all mt-auto">
            {menu.cta.label}
          </Link>
        ) : null}
        {/* A menu without words of its own gives the direct way to reach the team instead. */}
        {!menu.title && !menu.cta ? (
          <>
            <p className="text-[0.9375rem] text-ink-soft">{siteConfig.officeHours}</p>
            <a href={`mailto:${siteConfig.email}`} className="sheet-all mt-auto">
              {siteConfig.email}
            </a>
          </>
        ) : null}
      </div>
      <ul className="sheet-col" style={{ "--i": 1 } as React.CSSProperties}>
        {menu.items.map((child) => (
          <li key={child.href + child.label}>
            <MenuLink child={child} className="sheet-row">
              <span className="sheet-name">{child.label}</span>
              <span className="sheet-note">
                {child.tag ? <span className="block text-white">{child.tag}</span> : null}
                {child.description ? (
                  <span className="line-clamp-2">
                    <RichInline text={child.description} light links={false} />
                  </span>
                ) : null}
              </span>
              {/* Article covers only; see the note on pictures in menus in the project's guides. */}
              {child.fit && child.image ? (
                <span className="slab relative block w-36 overflow-hidden bg-petrol-700" style={{ "--ar": 1.777 } as React.CSSProperties}>
                  {showImages ? <Image src={child.image} alt="" fill sizes="144px" className="object-cover" /> : null}
                </span>
              ) : null}
            </MenuLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

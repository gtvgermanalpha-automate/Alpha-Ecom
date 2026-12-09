"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav, type IconKey, type NavChild, type NavItem, type NavMenu } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Container } from "@/components/shared/container";
import { LogoMark } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    // The announcement bar above scrolls away first; the bar frosts once it is stuck to the top.
    const onScroll = () =>
      setScrolled(window.scrollY > (document.getElementById("site-topbar")?.offsetHeight ?? 0) + 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    // In the page flow, so pages without a banner start below it. The home hero and the
    // inner-page banners pull themselves up underneath (see `.under-header`).
    <header className="site-header sticky top-0 z-50 w-full" data-scrolled={scrolled ? "" : undefined}>
      {/* Clear and borderless at the top of the page, so the bar reads as part of the banner.
          Once the page scrolls it frosts over: a blur of whatever passes behind. */}
      <div
        className={cn(
          "site-header-bar relative transition-[background-color,box-shadow,backdrop-filter] duration-300",
          scrolled
            ? "bg-white/70 shadow-[0_10px_30px_-22px_rgba(11,11,46,0.55)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        )}
      >
        <Container className="flex h-16 items-center justify-between gap-4">
          <LogoMark priority />

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {mainNav.map((item) =>
              item.columns || item.menu ? (
                <NavDropdown key={item.href} item={item} pathname={pathname} />
              ) : (
                <NavLink key={item.href} href={item.href} active={isActive(pathname, item.href)}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
            className="grid size-11 place-items-center rounded-lg text-[color:var(--header-fg)] transition-colors hover:bg-[color-mix(in_srgb,var(--header-fg)_12%,transparent)] xl:hidden"
          >
            <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </button>
        </Container>
      </div>

      <MobileNav open={mobileOpen} onClose={() => setMobileOpen(false)} pathname={pathname} />
    </header>
  );
}

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname.startsWith(href);
}

function NavLink({ href, active, children }: { href: string; active?: boolean; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      className={cn(
        "nav-link relative px-4 py-2 text-base font-medium text-[color:var(--header-fg)] transition-colors duration-300",
        active && "is-active"
      )}
    >
      {children}
    </Link>
  );
}

function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  // Photos in a menu are only fetched once it has been opened.
  const [seen, setSeen] = React.useState(false);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
    setSeen(true);
  };
  const closeSoon = () => {
    closeTimer.current = setTimeout(() => setOpen(false), 110);
  };

  return (
    // Not `relative`: the panel positions itself against the header bar, so it can span the page.
    <div
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          "nav-link relative flex items-center gap-1.5 px-4 py-2 text-base font-medium text-[color:var(--header-fg)] transition-colors duration-300",
          (isActive(pathname, item.href) || open) && "is-active"
        )}
      >
        {item.label}
        <ChevronDown className={cn("size-3.5 transition-transform duration-200", open && "rotate-180")} aria-hidden />
      </Link>

      {/* Full-width cream panel under the bar */}
      <div
        className={cn(
          "absolute inset-x-2 top-full z-50 origin-top pt-2 transition-[opacity,transform,visibility] ease-out",
          open ? "visible translate-y-0 opacity-100 duration-200" : "invisible -translate-y-1 opacity-0 duration-150"
        )}
      >
        <div
          role="menu"
          className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-3xl bg-luster-50 text-navy shadow-[0_30px_60px_-30px_rgba(11,11,46,0.45)] ring-1 ring-luster-100"
        >
          {item.columns ? (
            <AreasMenu item={item} />
          ) : item.menu ? (
            <MenuPanel menu={item.menu} showImages={seen} />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Solid accent chip that marks a card's heading. */
function AccentChip({ icon, className }: { icon?: IconKey; className?: string }) {
  return (
    <span
      className={cn(
        "grid size-10 shrink-0 place-items-center rounded-xl bg-habanero text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_6px_14px_-6px_rgba(249,133,19,0.75)]",
        className
      )}
    >
      {icon ? <Icon name={icon} className="size-5" /> : <ArrowRight className="size-5" aria-hidden />}
    </span>
  );
}

/** Accent rings tucked into the corner of a card heading. */
function Rings() {
  return (
    <svg
      aria-hidden
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      className="pointer-events-none absolute -right-8 -top-12 -z-10 size-40 text-habanero/30"
    >
      <circle cx="60" cy="60" r="20" />
      <circle cx="60" cy="60" r="34" />
      <circle cx="60" cy="60" r="48" />
      <circle cx="60" cy="60" r="59" />
    </svg>
  );
}

/** One outlined card per group: an accent heading, then the group's links. */
function AreasMenu({ item }: { item: NavItem }) {
  const columns = item.columns ?? [];
  const total = columns.reduce((n, col) => n + col.items.length, 0);

  return (
    <>
      <Container className={cn("grid gap-4 py-6", columns.length > 2 ? "lg:grid-cols-3" : "lg:grid-cols-2")}>
        {columns.map((col, ci) => (
          <div
            key={col.heading ?? ci}
            className="flex min-w-0 flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-luster-100 transition-shadow duration-200 hover:shadow-[0_18px_36px_-24px_rgba(11,11,46,0.4)]"
          >
            {col.heading ? (
              <Link
                href={col.href ?? item.href}
                role="menuitem"
                className="group/head relative isolate flex items-start gap-3.5 overflow-hidden border-b border-habanero-100 bg-gradient-to-br from-habanero-50 via-habanero-50 to-habanero-100/70 px-4 py-4"
              >
                <span aria-hidden className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-habanero via-[#ffb15c] to-habanero" />
                <Rings />
                <AccentChip icon={col.icon} />
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold leading-snug text-navy">{col.heading}</span>
                  {col.description ? (
                    <span className="mt-0.5 line-clamp-2 text-sm leading-snug text-navy/65">{col.description}</span>
                  ) : null}
                </span>
                <ArrowRight
                  className="mt-1 size-4 shrink-0 text-habanero-600 transition-transform duration-200 group-hover/head:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            ) : null}
            <ul className="grid gap-0.5 p-2">
              {col.items.map((child) => (
                <li key={child.label} className="min-w-0">
                  <Link
                    href={child.href}
                    role="menuitem"
                    className="group flex items-center gap-3 rounded-xl px-2.5 py-2 transition-colors duration-150 hover:bg-habanero-50 focus-visible:bg-habanero-50"
                  >
                    {child.logo ? (
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white p-1.5 ring-1 ring-luster-100 transition-[--tw-ring-color] duration-150 group-hover:ring-habanero/50">
                        <Image src={child.logo} alt="" width={40} height={40} className="size-full object-contain" />
                      </span>
                    ) : child.icon ? (
                      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-habanero-50 text-habanero-600 ring-1 ring-habanero-100">
                        <Icon name={child.icon} className="size-5" />
                      </span>
                    ) : null}
                    <span className="min-w-0 flex-1">
                      <span className="block font-medium leading-snug text-navy">{child.label}</span>
                      {child.description ? (
                        <span className="block truncate text-sm text-navy/60">{child.description}</span>
                      ) : null}
                    </span>
                    <ArrowRight
                      className="size-4 shrink-0 -translate-x-1 text-habanero-600 opacity-0 transition-[opacity,transform] duration-150 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                      aria-hidden
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Container>
      <div className="border-t border-luster-100">
        <Container className="flex items-center justify-between gap-4 py-3.5">
          <span className="text-sm text-navy/60">
            {total} services across {columns.length} areas
          </span>
          <Link
            href={item.href}
            role="menuitem"
            className="group inline-flex items-center gap-2.5 rounded-xl bg-habanero py-2 pl-4 pr-2.5 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-colors duration-150 hover:bg-habanero-600"
          >
            View all
            <span className="grid size-5 place-items-center rounded-full bg-white text-habanero-600 transition-transform duration-200 group-hover:translate-x-0.5">
              <ArrowRight className="size-3" aria-hidden />
            </span>
          </Link>
        </Container>
      </div>
    </>
  );
}

const MENU_GRID: Record<number, string> = {
  1: "",
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** A menu link; "#" links that a page listens for are plain anchors. */
function MenuLink({ child, className, children }: { child: NavChild; className?: string; children: React.ReactNode }) {
  return child.native ? (
    <a href={child.href} role="menuitem" className={className}>
      {children}
    </a>
  ) : (
    <Link href={child.href} role="menuitem" className={className}>
      {children}
    </Link>
  );
}

/** Hover menu of a single-page item: headline and accent button, then a photo card per link. */
function MenuPanel({ menu, showImages }: { menu: NavMenu; showImages: boolean }) {
  const intro = Boolean(menu.title || menu.cta);
  return (
    <Container className={cn("grid gap-6 py-6 lg:gap-8", intro && "lg:grid-cols-[minmax(0,15rem)_minmax(0,1fr)]")}>
      {intro ? (
        <div className="flex flex-col justify-center">
          {menu.title ? (
            <p className="font-display text-2xl font-semibold leading-tight tracking-tight text-navy">{menu.title}</p>
          ) : null}
          {menu.description ? (
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-navy/65">{menu.description}</p>
          ) : null}
          {menu.cta ? (
            <Link
              href={menu.cta.href}
              role="menuitem"
              className="group mt-5 inline-flex w-fit items-center gap-2.5 rounded-xl bg-habanero py-2.5 pl-4 pr-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.3)] transition-colors duration-150 hover:bg-habanero-600"
            >
              {menu.cta.label}
              <span className="grid size-5 place-items-center rounded-full bg-white text-habanero-600 transition-transform duration-200 group-hover:translate-x-0.5">
                <ArrowRight className="size-3" aria-hidden />
              </span>
            </Link>
          ) : null}
        </div>
      ) : null}

      <ul className={cn("grid gap-3", MENU_GRID[Math.min(menu.items.length, 4)])}>
        {menu.items.map((child) => (
          <li key={child.href + child.label} className="min-w-0">
            <MediaCard child={child} showImage={showImages} />
          </li>
        ))}
      </ul>
    </Container>
  );
}

/** A full photo with an accent wash; a label on top, the title along the bottom. */
function MediaCard({ child, showImage }: { child: NavChild; showImage: boolean }) {
  return (
    <MenuLink
      child={child}
      // As tall as the reference's menu cards; shorter on a low window so the menu still fits.
      className="group relative isolate flex h-[clamp(13rem,44vh,22rem)] flex-col justify-between overflow-hidden rounded-2xl bg-navy-800 p-3.5 ring-1 ring-luster-100 transition-shadow duration-200 hover:shadow-[0_18px_36px_-22px_rgba(11,11,46,0.55)]"
    >
      {showImage && child.image ? (
        <Image
          src={child.image}
          alt=""
          fill
          sizes="24rem"
          className="-z-20 object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
      ) : null}
      <span
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-t from-habanero-700 from-5% via-habanero/40 via-40% to-transparent to-70%"
      />
      <span className="flex items-start justify-between gap-3">
        {child.tag ? (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-navy shadow-sm">
            {child.logo ? (
              <Image src={child.logo} alt="" width={20} height={20} className="-ml-1 size-5 object-contain" />
            ) : null}
            {child.tag}
          </span>
        ) : (
          <span />
        )}
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-navy-900/85 py-1 pl-2.5 pr-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors duration-150 group-hover:bg-navy-900">
          Read more
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </span>
      <span className="block [text-shadow:0_1px_3px_rgba(60,25,0,0.55)]">
        <span className="line-clamp-2 text-lg font-semibold leading-snug text-white">{child.label}</span>
        {child.description ? (
          <span className="mt-1 line-clamp-2 text-sm leading-snug text-white/90">{child.description}</span>
        ) : null}
      </span>
    </MenuLink>
  );
}

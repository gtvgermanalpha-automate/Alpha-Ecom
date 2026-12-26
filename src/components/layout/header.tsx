"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { buttonLabels, mainNav, type NavChild, type NavItem, type NavMenu } from "@/lib/content";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";
import { CardArt } from "@/components/visuals/card-art";
import { RichInline } from "@/components/shared/rich-text";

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
            ? "bg-background/70 shadow-[0_10px_30px_-22px_rgba(11,11,46,0.55)] backdrop-blur-xl backdrop-saturate-150"
            : "bg-transparent"
        )}
      >
        <Container size="wide" className="flex h-16 items-center justify-between gap-4">
          <Logo ground="auto" priority />

          {/* -mr-4: the last item's own padding, so its text ends on the same line as the page's right edge */}
          <nav aria-label="Primary" className="-mr-4 hidden items-center gap-1 xl:flex">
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

      {/* Full-width white panel under the bar */}
      <div
        className={cn(
          "absolute inset-x-2 top-full z-50 origin-top pt-2 transition-[opacity,transform,visibility] ease-out",
          open ? "visible translate-y-0 opacity-100 duration-200" : "invisible -translate-y-1 opacity-0 duration-150"
        )}
      >
        <div
          role="menu"
          className="max-h-[calc(100dvh-5.5rem)] overflow-y-auto rounded-3xl bg-white text-navy shadow-[0_30px_60px_-30px_rgba(11,11,46,0.45)] ring-1 ring-luster-100"
        >
          {item.columns ? (
            <AreasMenu item={item} showImages={seen} />
          ) : item.menu ? (
            <MenuPanel menu={item.menu} showImages={seen} />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/** Navy button that closes a menu's left column. */
function MenuCta({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link
      href={href}
      role="menuitem"
      className="group inline-flex w-fit items-center gap-2.5 rounded-xl bg-accent-fill py-2.5 pl-4 pr-3 text-sm font-semibold text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.18)] transition-colors duration-150 hover:bg-navy-900"
    >
      {children}
      <span className="grid size-5 place-items-center rounded-full bg-white text-petrol-800 transition-transform duration-200 group-hover:translate-x-0.5">
        <ArrowRight className="size-3" aria-hidden />
      </span>
    </Link>
  );
}

/**
 * The services menu: the areas listed on the left, the services of the area being
 * pointed at as cards on the right.
 */
function AreasMenu({ item, showImages }: { item: NavItem; showImages: boolean }) {
  const columns = item.columns ?? [];
  const [active, setActive] = React.useState(0);
  const timer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const show = (index: number, wait = 0) => {
    if (timer.current) clearTimeout(timer.current);
    if (wait) timer.current = setTimeout(() => setActive(index), wait);
    else setActive(index);
  };
  React.useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    []
  );

  return (
    <Container size="wide" className="py-6">
      {/* Each area's cards follow its row in the page, so Tab goes row > its cards > next row.
          On screen the rows stack in the first column and the cards fill the second. */}
      <div
        className="grid gap-x-8 lg:grid-cols-[minmax(0,18.5rem)_minmax(0,1fr)]"
        style={{ gridTemplateRows: `repeat(${columns.length + 1}, auto) 1fr` }}
      >
        <p className="col-start-1 row-start-1 pb-4 font-display text-2xl font-semibold leading-tight tracking-tight text-navy">
          {item.label}
        </p>

        {columns.map((col, i) => {
          const on = i === active;
          // Up to four cards stand in one row; more make two rows of half-height cards.
          // A shorter second row is stretched to the same width as the first.
          const count = col.items.length;
          const many = count > 4;
          const perRow = many ? Math.ceil(count / 2) : count;
          const below = many ? count - perRow : 0;
          const tracks = many ? perRow * below : perRow;
          return (
            <React.Fragment key={col.heading ?? i}>
              <Link
                href={col.href ?? item.href}
                role="menuitem"
                aria-expanded={on}
                onMouseEnter={() => show(i, 90)}
                onMouseLeave={() => show(active)}
                onFocus={() => show(i)}
                style={{ gridRowStart: i + 2 }}
                className={cn(
                  "group/area col-start-1 mb-2 flex items-center justify-between gap-3 rounded-xl px-4 py-3 font-semibold leading-snug ring-1 transition-[background-color,color,box-shadow,--tw-ring-color] duration-150",
                  on
                    ? "bg-accent-fill text-white shadow-[0_14px_28px_-20px_rgba(4,29,39,0.7)] ring-[#0a5e67]"
                    : "bg-white text-navy ring-luster-100 hover:ring-navy/35"
                )}
              >
                {col.heading}
                <ArrowRight
                  className={cn(
                    "size-4 shrink-0 transition-[color,transform] duration-150",
                    on ? "translate-x-0.5 text-white" : "text-navy/45"
                  )}
                  aria-hidden
                />
              </Link>

              <ul
                hidden={!on}
                aria-label={col.heading}
                style={{
                  gridRow: "1 / -1",
                  gridTemplateColumns: `repeat(${tracks}, minmax(0, 1fr))`,
                }}
                className={cn("col-start-2 gap-3 self-start motion-safe:animate-[menu-cards_0.22s_ease-out]", on && "grid")}
              >
                {col.items.map((child, n) => (
                  <li
                    key={child.href}
                    className="min-w-0"
                    style={many ? { gridColumn: `span ${n < perRow ? below : perRow}` } : undefined}
                  >
                    <MediaCard child={child} index={n} showImage={showImages} compact={many} />
                  </li>
                ))}
              </ul>
            </React.Fragment>
          );
        })}

        <div className="col-start-1 self-end pt-3.5" style={{ gridRowStart: columns.length + 2 }}>
          <MenuCta href={item.href}>{buttonLabels.viewAllServices}</MenuCta>
        </div>
      </div>
    </Container>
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

/** Hover menu of a single-page item: headline and accent button, then a card per link. */
function MenuPanel({ menu, showImages }: { menu: NavMenu; showImages: boolean }) {
  const intro = Boolean(menu.title || menu.cta);
  return (
    <Container
      size="wide"
      className={cn("grid gap-6 py-6 lg:gap-8", intro && "lg:grid-cols-[minmax(0,18.5rem)_minmax(0,1fr)]")}
    >
      {intro ? (
        <div className="flex flex-col justify-center">
          {menu.title ? (
            <p className="font-display text-2xl font-semibold leading-tight tracking-tight text-navy">{menu.title}</p>
          ) : null}
          {menu.description ? (
            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-navy/65">
              <RichInline text={menu.description} />
            </p>
          ) : null}
          {menu.cta ? (
            <div className="mt-5">
              <MenuCta href={menu.cta.href}>{menu.cta.label}</MenuCta>
            </div>
          ) : null}
        </div>
      ) : null}

      <ul className={cn("grid gap-3", MENU_GRID[Math.min(menu.items.length, 4)])}>
        {menu.items.map((child, n) => (
          <li key={child.href + child.label} className="min-w-0">
            <MediaCard child={child} index={n} showImage={showImages} />
          </li>
        ))}
      </ul>
    </Container>
  );
}

/**
 * A menu card: the site gradient (or the item's photo, when it has one) under a dark
 * wash; a label on top, the title along the bottom.
 */
function MediaCard({
  child,
  index,
  showImage,
  compact = false,
}: {
  child: NavChild;
  /** Place in its row: picks the gradient artwork, so neighbouring cards differ. */
  index: number;
  showImage: boolean;
  /** Half height: two rows of these stand as tall as one row of full cards. */
  compact?: boolean;
}) {
  // Article covers: the picture fills a 16:9 frame (the shape of the designed covers,
  // so those show whole) with the title on a strip below.
  if (child.fit && showImage && child.image) {
    return (
      <MenuLink
        child={child}
        className="group relative isolate flex h-full flex-col overflow-hidden rounded-2xl bg-petrol-900 ring-1 ring-luster-100 transition-shadow duration-200 hover:shadow-[0_18px_36px_-22px_rgba(11,11,46,0.55)]"
      >
        <span className="relative isolate block aspect-video shrink-0 overflow-hidden bg-accent-fill">
          <Image
            src={child.image}
            alt=""
            fill
            sizes="24rem"
            className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
          />
          <span className="absolute inset-x-0 top-0 flex items-start justify-between gap-3 p-3">
            {child.tag ? (
              <span className="inline-flex w-fit items-center rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-midnight shadow-sm">
                {child.tag}
              </span>
            ) : (
              <span />
            )}
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-petrol-900/85 py-1 pl-2.5 pr-2 text-xs font-semibold text-white backdrop-blur-sm transition-colors duration-150 group-hover:bg-petrol-900">
              Read more
              <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
            </span>
          </span>
        </span>
        <span className="block px-3.5 py-3">
          <span className="line-clamp-2 text-base font-semibold leading-snug text-white">{child.label}</span>
        </span>
      </MenuLink>
    );
  }
  return (
    <MenuLink
      child={child}
      // As tall as the reference's menu cards; shorter on a low window so the menu still fits.
      className={cn(
        "group relative isolate flex flex-col justify-between overflow-hidden rounded-2xl bg-petrol-800 p-3.5 ring-1 ring-luster-100 transition-shadow duration-200 hover:shadow-[0_18px_36px_-22px_rgba(11,11,46,0.55)]",
        compact ? "h-[calc((clamp(13rem,44vh,22rem)-0.75rem)/2)]" : "h-[clamp(13rem,44vh,22rem)]"
      )}
    >
      {child.image ? (
        <>
          {showImage ? (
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
            className="absolute inset-0 -z-10 bg-[linear-gradient(0deg,rgba(4,29,39,0.95)_5%,rgba(6,40,54,0.5)_40%,transparent_70%),linear-gradient(60deg,rgba(6,40,54,0.35)_0%,transparent_55%,rgba(28,222,225,0.18)_100%)]"
          />
        </>
      ) : (
        <CardArt
          variant={index}
          wash="bottom"
          className="transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
      )}
      <span className="flex items-start justify-between gap-3">
        {child.tag ? (
          <span className="inline-flex w-fit items-center gap-1.5 rounded-lg bg-white/95 px-2.5 py-1 text-xs font-semibold text-midnight shadow-sm">
            {child.logo ? (
              <Image src={child.logo} alt="" width={20} height={20} className="-ml-1 size-5 object-contain" />
            ) : null}
            {child.tag}
          </span>
        ) : (
          <span />
        )}
        <span
          className={cn(
            "inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-petrol-900/85 py-1 text-xs font-semibold text-white backdrop-blur-sm transition-colors duration-150 group-hover:bg-petrol-900",
            compact ? "px-1.5" : "pl-2.5 pr-2"
          )}
        >
          {compact ? <span className="sr-only">Read more</span> : "Read more"}
          <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden />
        </span>
      </span>
      <span className="block [text-shadow:0_1px_3px_rgba(4,29,39,0.6)]">
        <span className="line-clamp-2 text-lg font-semibold leading-snug text-white">{child.label}</span>
        {child.description && !compact ? (
          <span className="mt-1 line-clamp-2 text-sm leading-snug text-white/90">
            <RichInline text={child.description} light links={false} />
          </span>
        ) : null}
      </span>
    </MenuLink>
  );
}

"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav, sectionCopy, type NavItem } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Container } from "@/components/shared/container";
import { Logo } from "@/components/layout/logo";
import { MobileNav } from "@/components/layout/mobile-nav";

export function Header() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const pathname = usePathname();

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Announcement bar */}
      <div className="bg-navy-900 text-white">
        <Container className="flex min-h-10 flex-wrap items-center justify-center gap-x-2.5 gap-y-1 py-2 text-center text-[0.8125rem]">
          <span className="size-2 rounded-sm bg-habanero" aria-hidden />
          {/* The full line needs room; phones show just the link */}
          <span className="hidden text-white/85 md:inline">{sectionCopy.cta.description}</span>
          <Link
            href="/contact"
            className="font-semibold text-white underline decoration-white/40 underline-offset-4 transition-colors hover:decoration-white"
          >
            Book a consultation
          </Link>
        </Container>
      </div>

      {/* Main bar */}
      <div
        className={cn(
          "on-dark relative bg-navy-600 text-white transition-shadow duration-300",
          scrolled && "shadow-[0_10px_30px_-18px_rgba(11,11,46,0.7)]"
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-300",
            "h-14"
          )}
        >
          <Logo priority inverted />

          <nav aria-label="Primary" className="hidden items-center gap-1 xl:flex">
            {mainNav.map((item) =>
              item.columns ? (
                <NavDropdown key={item.label} item={item} pathname={pathname} />
              ) : (
                <NavLink key={item.label} href={item.href} active={isActive(pathname, item.href)}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/contact"
              className="group hidden h-10 items-center gap-2.5 rounded-xl bg-white pl-4 pr-2.5 text-base font-normal text-navy transition-[background-color,transform] duration-200 ease-out hover:bg-luster-50 active:scale-[0.97] sm:inline-flex"
            >
              Get a Free Quote
              <span className="arrow-badge size-5 bg-habanero text-white">
                <ArrowRight className="size-3" />
              </span>
            </Link>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-lg text-white transition-colors hover:bg-white/10 xl:hidden"
            >
              <svg viewBox="0 0 24 24" className="size-6" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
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
        "nav-link relative px-4 py-2 text-base font-normal text-white transition-opacity duration-200",
        active && "is-active"
      )}
    >
      {children}
    </Link>
  );
}

function NavDropdown({ item, pathname }: { item: NavItem; pathname: string }) {
  const [open, setOpen] = React.useState(false);
  const closeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  const openNow = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(true);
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
          "nav-link relative flex items-center gap-1.5 px-4 py-2 text-base font-normal text-white transition-opacity duration-200",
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
          className="rounded-3xl bg-luster-50 text-navy shadow-[0_30px_60px_-30px_rgba(11,11,46,0.45)] ring-1 ring-luster-100"
        >
          <Container className="grid gap-x-10 gap-y-8 py-9 lg:grid-cols-12">
            {item.columns?.map((col, ci) => {
              const wide = col.items.length > 4;
              return (
                <div key={ci} className={cn("min-w-0", wide ? "lg:col-span-7" : "lg:col-span-5")}>
                  {col.heading ? (
                    <p className="mb-4 text-sm text-navy/55">{col.heading}</p>
                  ) : null}
                  <ul className={cn("grid gap-x-8 gap-y-1", wide && "sm:grid-cols-2")}>
                    {col.items.map((child) => (
                      <li key={child.label} className="min-w-0">
                        <Link
                          href={child.href}
                          role="menuitem"
                          className="group -mx-3 flex items-center gap-3.5 rounded-xl px-3 py-2.5 transition-colors duration-150 hover:bg-white focus-visible:bg-white"
                        >
                          {child.logo ? (
                            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white p-1.5 ring-1 ring-luster-100">
                              <Image src={child.logo} alt="" width={40} height={40} className="size-full object-contain" />
                            </span>
                          ) : child.icon ? (
                            <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-white text-habanero-600 ring-1 ring-luster-100">
                              <Icon name={child.icon} className="size-5" />
                            </span>
                          ) : null}
                          <span className="min-w-0">
                            <span className="block font-medium leading-snug text-navy">{child.label}</span>
                            {child.description ? (
                              <span className="block truncate text-sm text-navy/60">{child.description}</span>
                            ) : null}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </Container>
          <div className="border-t border-luster-100">
            <Container className="flex items-center justify-between py-4">
              <span className="text-sm text-navy/60">{item.label}</span>
              <Link
                href={item.href}
                role="menuitem"
                className="group inline-flex items-center gap-2 text-sm font-medium text-navy"
              >
                View all
                <span className="arrow-badge size-5 bg-habanero text-white">
                  <ArrowRight className="size-3" />
                </span>
              </Link>
            </Container>
          </div>
        </div>
      </div>
    </div>
  );
}

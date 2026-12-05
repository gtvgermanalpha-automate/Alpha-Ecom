"use client";

import * as React from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown } from "lucide-react";

import { cn } from "@/lib/utils";
import { mainNav, type NavItem } from "@/lib/content";
import { Icon } from "@/lib/icons";
import { Button } from "@/components/ui/button";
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
      {/* Main bar */}
      <div
        className={cn(
          "border-b bg-white transition-[box-shadow,border-color,background-color] duration-300",
          scrolled ? "border-aster-200 bg-white/90 shadow-soft backdrop-blur-md" : "border-aster-100"
        )}
      >
        <Container
          className={cn(
            "flex items-center justify-between gap-4 transition-all duration-300",
            scrolled ? "h-16" : "h-[4.5rem]"
          )}
        >
          <Logo priority />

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
            <Button asChild className="hidden sm:inline-flex">
              <Link href="/contact">
                Get a Free Quote
                <span className="arrow-badge bg-white/20">
                  <ArrowRight className="size-3.5" />
                </span>
              </Link>
            </Button>
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              className="grid size-11 place-items-center rounded-lg text-navy transition-colors hover:bg-aster-100 xl:hidden"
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
        "nav-link relative px-3.5 py-2 text-[0.9rem] font-semibold text-navy transition-colors duration-200",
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

  const hasLogos = item.columns?.some((c) => c.items.some((i) => i.logo));

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={closeSoon}
      onFocus={openNow}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) setOpen(false);
      }}
    >
      <Link
        href={item.href}
        aria-haspopup="true"
        aria-expanded={open}
        className={cn(
          "nav-link relative flex items-center gap-1 px-3.5 py-2 text-[0.9rem] font-semibold text-navy transition-colors duration-200",
          (isActive(pathname, item.href) || open) && "is-active"
        )}
      >
        {item.label}
        <ChevronDown className={cn("size-4 transition-transform duration-200", open && "rotate-180")} aria-hidden />
      </Link>

      <div
        className={cn(
          "absolute left-1/2 top-full z-50 origin-top -translate-x-1/2 pt-3 transition-[opacity,transform,visibility] ease-out",
          open ? "visible scale-100 opacity-100 duration-200" : "invisible scale-[0.98] opacity-0 duration-150"
        )}
      >
        <div
          className={cn(
            "grid gap-x-2 gap-y-1 rounded-xl border border-aster-200 bg-white p-3 shadow-card sm:grid-cols-2",
            hasLogos ? "w-[min(94vw,44rem)]" : "w-[min(92vw,40rem)]"
          )}
          role="menu"
        >
          {item.columns?.map((col, ci) => (
            <div key={ci} className="flex flex-col gap-1">
              {col.heading ? (
                <p className="px-3 pb-2 pt-2 text-[0.7rem] font-semibold uppercase tracking-[0.16em] text-aster-700">
                  {col.heading}
                </p>
              ) : null}
              {col.items.map((child) => (
                <Link
                  key={child.label}
                  href={child.href}
                  role="menuitem"
                  className="group flex items-start gap-3 rounded-lg p-3 transition-colors duration-150 hover:bg-aster-50 focus-visible:bg-aster-50"
                >
                  {child.logo ? (
                    <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg bg-white p-1.5 ring-1 ring-border">
                      <Image src={child.logo} alt="" width={40} height={40} className="size-full object-contain" />
                    </span>
                  ) : child.icon ? (
                    <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-lg bg-aster-100 text-aster-700 transition-colors group-hover:bg-aster group-hover:text-navy">
                      <Icon name={child.icon} className="size-5" />
                    </span>
                  ) : null}
                  <span className="flex flex-col">
                    <span className="text-sm font-semibold text-navy">{child.label}</span>
                    {child.description ? (
                      <span className="text-xs leading-snug text-muted-foreground">{child.description}</span>
                    ) : null}
                  </span>
                </Link>
              ))}
            </div>
          ))}
          <Link
            href={item.href}
            role="menuitem"
            className="group mt-1 flex items-center justify-between rounded-lg bg-aster-50 px-4 py-3 text-sm font-semibold text-navy transition-colors duration-150 hover:bg-aster-100 sm:col-span-2"
          >
            View all {item.label.toLowerCase()}
            <span className="arrow-badge bg-navy text-white">
              <ArrowRight className="size-3.5" />
            </span>
          </Link>
        </div>
      </div>
    </div>
  );
}

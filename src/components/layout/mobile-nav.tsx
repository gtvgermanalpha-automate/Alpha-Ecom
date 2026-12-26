"use client";

import * as React from "react";
import Link from "next/link";

import type { NavItem } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Logo } from "@/components/layout/logo";

/**
 * The menu on phones and tablets: one full screen of large type, in the browser's own modal
 * dialog. Focus moves into it and stays there, Escape closes it, and focus returns to the button.
 */
export function MobileNav({
  open,
  onClose,
  pathname,
  nav,
  contact,
  consultation,
  email,
}: {
  open: boolean;
  onClose: () => void;
  pathname: string;
  nav: NavItem[];
  contact: { label: string; href: string };
  consultation: string;
  email: string;
}) {
  const dialog = React.useRef<HTMLDialogElement>(null);

  React.useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    if (open && !el.open) el.showModal();
    if (!open && el.open) el.close();
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  React.useEffect(() => {
    onClose();
  }, [pathname, onClose]);

  const current = (href: string) => (pathname === href ? ("page" as const) : undefined);

  return (
    <dialog ref={dialog} aria-label="Site menu" onClose={onClose} data-lenis-prevent className="mobile-menu on-dark xl:hidden">
      <div className="flex min-h-full flex-col">
        <div className="flex h-[var(--header-h)] shrink-0 items-center justify-between px-5 sm:px-8">
          <Logo ground="dark" />
          <button type="button" onClick={onClose} aria-label="Close menu" className="menu-button is-close">
            <i aria-hidden />
            <i aria-hidden />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-5 pt-6 sm:px-8">
          <Accordion type="single" collapsible>
            {nav.map((item, i) =>
              item.columns ? (
                <AccordionItem key={item.href} value={item.href} className="menu-row" style={{ "--i": i } as React.CSSProperties}>
                  <AccordionTrigger heading={false} className="menu-big">{item.label}</AccordionTrigger>
                  <AccordionContent className="max-w-none pb-8 pr-0">
                    {item.columns.map((col, n) => (
                      <div key={col.heading ?? n} className="mt-5 first:mt-1">
                        <Link href={col.href ?? item.href} onClick={onClose} className="voice-serif inline-block py-1 text-[2rem] text-white">
                          {col.heading}
                        </Link>
                        <ul className="mt-1 grid sm:grid-cols-2 sm:gap-x-8">
                          {col.items.map((child) => (
                            <li key={child.href}>
                              <Link href={child.href} onClick={onClose} className="flex min-h-11 items-center text-[1.0625rem] text-ink-soft">
                                {child.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </AccordionContent>
                </AccordionItem>
              ) : (
                <div key={item.href} className="menu-row" style={{ "--i": i } as React.CSSProperties}>
                  <Link href={item.href} onClick={onClose} aria-current={current(item.href)} className="menu-big">
                    {item.label}
                  </Link>
                </div>
              )
            )}
            {/* Contact has no item in the desktop bar (it sits in the Our Story menu); here it does. */}
            <div className="menu-row" style={{ "--i": nav.length } as React.CSSProperties}>
              <Link href="/contact" onClick={onClose} aria-current={current("/contact")} className="menu-big">
                {contact.label}
              </Link>
            </div>
          </Accordion>
        </nav>
        <div className="space-y-5 px-5 pb-8 pt-10 sm:px-8">
          <Button asChild size="xl" variant="cyan" className="w-full">
            <Link href={contact.href} onClick={onClose}>
              {consultation}
            </Link>
          </Button>
          <a href={`mailto:${email}`} className="inline-block text-ink-soft underline decoration-line-strong underline-offset-4">
            {email}
          </a>
        </div>
      </div>
    </dialog>
  );
}

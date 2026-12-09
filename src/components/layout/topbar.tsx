"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { X } from "lucide-react";

import { siteConfig } from "@/lib/site";
import { Container } from "@/components/shared/container";
import { SYMBOL } from "@/components/layout/logo";

const KEY = "alpha-topbar-closed";
const EVENT = "alpha-topbar";

function subscribe(onChange: () => void) {
  window.addEventListener(EVENT, onChange);
  return () => window.removeEventListener(EVENT, onChange);
}

function isClosed() {
  try {
    return window.sessionStorage.getItem(KEY) === "1";
  } catch {
    return false;
  }
}

/**
 * Announcement bar above the header: one line and a link, edited under Site settings.
 * It scrolls away with the page (the header below it is what sticks). Closing it
 * hides it for the rest of the visit; an empty text hides it for everyone.
 */
export function TopBar() {
  const { text, linkLabel, linkHref } = siteConfig.topBar;
  const closed = React.useSyncExternalStore(subscribe, isClosed, () => false);

  if (!text.trim() || closed) return null;

  const close = () => {
    try {
      window.sessionStorage.setItem(KEY, "1");
    } catch {
      // Storage blocked: the bar simply comes back on the next page.
    }
    window.dispatchEvent(new Event(EVENT));
  };

  return (
    <div id="site-topbar" className="on-dark relative bg-navy-900 text-white">
      <Container className="relative flex min-h-10 items-center justify-center py-2 text-center text-xs leading-snug sm:text-[0.8125rem]">
        {/* Plain running text, so on a phone it wraps to two short lines instead of stacking */}
        <p className="text-balance px-9">
          <Image
            src={SYMBOL}
            alt=""
            width={18}
            height={18}
            unoptimized
            className="mr-2.5 hidden size-[1.125rem] align-[-0.25em] sm:inline-block"
          />
          <span className="text-white/85">{text}</span>{" "}
          {linkLabel.trim() && linkHref.trim() ? (
            <Link
              href={linkHref}
              className="ml-1 whitespace-nowrap font-semibold text-white underline decoration-white/45 underline-offset-4 transition-colors hover:decoration-habanero"
            >
              {linkLabel}
            </Link>
          ) : null}
        </p>
        <button
          type="button"
          onClick={close}
          aria-label="Close announcement"
          className="absolute right-2 top-1/2 grid size-8 -translate-y-1/2 place-items-center rounded-md text-white/70 transition-colors hover:bg-white/10 hover:text-white sm:right-4"
        >
          <X className="size-4" aria-hidden />
        </button>
      </Container>
      {/* A hairline of the accent colour closes the bar */}
      <span
        aria-hidden
        className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-habanero/70 to-transparent"
      />
    </div>
  );
}

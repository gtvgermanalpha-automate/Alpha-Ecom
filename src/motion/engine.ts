import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";

import { scenes } from "@/motion/scenes";

/*
  The motion engine. Markup asks for an effect with data attributes, so sections stay plain
  server components:

    data-m="lines"   a headline's lines rise out of their masks
    data-m="ink"     a statement's words darken as they are read
    data-m="cut"     a picture opens along the logo's edge while it eases back
    data-m="drift"   a picture moves against the scroll inside its frame (data-by="8", percent)
    data-m="slide"   moves sideways with the scroll (data-by="-12", percent of its width)
    data-m="rise"    a block comes up once (data-delay in seconds)
    data-magnet      a main button leans toward the pointer
    data-tag="Open"  a tag follows the pointer over a picture that opens something
    data-scene="…"   a longer scroll sequence, see scenes.ts

  Nothing is hidden before this runs, and anything already on screen when it does is left alone.
*/

gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true });

/** tan(30°): how far the logo's edge leans over its height. */
export const LEAN = 0.5774;

let lenis: Lenis | null = null;

function smooth() {
  if (lenis || !window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 64rem)").matches) return;
  lenis = new Lenis({ lerp: 0.115, wheelMultiplier: 1, anchors: { offset: -72 } });
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);
}

const all = (selector: string) => gsap.utils.toArray<HTMLElement>(selector);
/** Below the window: safe to prepare without a flash. */
const ahead = (el: Element) => el.getBoundingClientRect().top > window.innerHeight * 0.92;

function text() {
  all('[data-m="lines"]').filter(ahead).forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "line",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 148,
          duration: 1.2,
          ease: "expo.out",
          stagger: 0.1,
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        }),
    });
  });

  all('[data-m="ink"]').forEach((el) => {
    SplitText.create(el, {
      type: "words",
      autoSplit: true,
      onSplit: (self) =>
        gsap.fromTo(
          self.words,
          { opacity: 0.14 },
          { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: el, start: "top 82%", end: "bottom 52%", scrub: 0.4 } }
        ),
    });
  });
}

function pictures() {
  all('[data-m="cut"]').filter(ahead).forEach((el) => {
    const w = el.offsetWidth;
    const k = el.offsetHeight * LEAN;
    const inner = el.querySelector(":scope > *");
    gsap
      .timeline({ scrollTrigger: { trigger: el, start: "top 84%", once: true } })
      .fromTo(
        el,
        { clipPath: `polygon(${-k}px 0px, 0px 0px, ${-k}px 100%, ${-2 * k}px 100%)` },
        {
          clipPath: `polygon(${-k}px 0px, ${w + k}px 0px, ${w}px 100%, ${-2 * k}px 100%)`,
          duration: 1.35,
          ease: "expo.inOut",
          clearProps: "clipPath",
        }
      )
      .from(inner, { scale: 1.22, duration: 1.9, ease: "expo.out", clearProps: "transform" }, 0.25);
  });

  all('[data-m="drift"]').forEach((el) => {
    const by = Number(el.dataset.by ?? 7);
    // Taller than its frame by the distance it travels, so no edge ever shows.
    gsap.set(el, { scale: 1 + Math.abs(by) / 50 });
    gsap.fromTo(
      el,
      { yPercent: -by },
      { yPercent: by, ease: "none", scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: true } }
    );
  });

  all('[data-m="slide"]').forEach((el) => {
    gsap.fromTo(
      el,
      { xPercent: 0 },
      { xPercent: Number(el.dataset.by ?? -10), ease: "none", scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: 0.5 } }
    );
  });

  all('[data-m="rise"]').filter(ahead).forEach((el) => {
    gsap.from(el, {
      y: 48,
      autoAlpha: 0,
      duration: 1,
      delay: Number(el.dataset.delay ?? 0),
      ease: "expo.out",
      clearProps: "transform,opacity,visibility",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
    });
  });
}

/** Pointer play: only with a real mouse. Returns its own clean-up. */
function pointer(): () => void {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return () => {};
  const abort = new AbortController();
  const { signal } = abort;

  all("[data-magnet]").forEach((el) => {
    const x = gsap.quickTo(el, "x", { duration: 0.5, ease: "power3" });
    const y = gsap.quickTo(el, "y", { duration: 0.5, ease: "power3" });
    el.addEventListener(
      "pointermove",
      (e) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.22);
        y((e.clientY - r.top - r.height / 2) * 0.3);
      },
      { signal }
    );
    el.addEventListener("pointerleave", () => (x(0), y(0)), { signal });
  });

  const tag = document.createElement("div");
  tag.className = "follow-tag";
  tag.setAttribute("aria-hidden", "true");
  document.body.append(tag);
  gsap.set(tag, { xPercent: -50, yPercent: -50, scaleX: 0, transformOrigin: "0% 100%" });
  const tx = gsap.quickTo(tag, "x", { duration: 0.35, ease: "power3" });
  const ty = gsap.quickTo(tag, "y", { duration: 0.35, ease: "power3" });
  let shown = "";
  const show = (label: string, e: PointerEvent) => {
    if (label === shown) return;
    if (label && !shown) gsap.set(tag, { x: e.clientX, y: e.clientY });
    shown = label;
    if (label) tag.textContent = label;
    gsap.to(tag, { scaleX: label ? 1 : 0, duration: label ? 0.45 : 0.25, ease: label ? "expo.out" : "power2.in", overwrite: "auto" });
  };
  window.addEventListener(
    "pointermove",
    (e) => {
      tx(e.clientX);
      ty(e.clientY);
      show((e.target as Element | null)?.closest?.<HTMLElement>("[data-tag]")?.dataset.tag ?? "", e);
    },
    { signal, passive: true }
  );
  document.documentElement.addEventListener("pointerleave", (e) => show("", e), { signal });

  return () => {
    abort.abort();
    tag.remove();
  };
}

/** Sets the current page in motion; the returned function takes everything back. */
export function mount(): () => void {
  smooth();
  // A page change must not inherit the last page's momentum.
  lenis?.stop();
  lenis?.start();
  lenis?.resize();

  let offScenes = () => {};
  const ctx = gsap.context(() => {
    offScenes = scenes();
    text();
    pictures();
  });
  const offPointer = pointer();
  ScrollTrigger.refresh();
  return () => {
    offPointer();
    offScenes();
    ctx.revert();
  };
}

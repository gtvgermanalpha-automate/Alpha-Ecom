"use client";

import * as React from "react";

import type { Engine } from "./engine";

/**
 * Holds the hero's scene and brings it to life. The drawing, the links and the mark arrive
 * finished from the server; the moving version is fetched once the page is idle, and not at
 * all for visitors who prefer less motion or save data.
 */
export function EcosystemStage({ satellites, children }: { satellites: number[]; children: React.ReactNode }) {
  const stage = React.useRef<HTMLDivElement>(null);
  const canvas = React.useRef<HTMLCanvasElement>(null);
  const engine = React.useRef<Engine | null>(null);
  const [mode, setMode] = React.useState<"still" | "playing" | "paused">("still");
  const counts = satellites.join();

  React.useEffect(() => {
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;

    let gone = false;
    let asked = false;
    let cancelIdle = () => {};

    const stop = () => {
      engine.current?.destroy();
      engine.current = null;
      setMode("still");
    };

    const begin = async () => {
      const { start } = await import("./engine");
      if (gone || calm.matches || engine.current || !stage.current || !canvas.current) return;
      engine.current = start({
        stage: stage.current,
        canvas: canvas.current,
        hubs: Array.from(stage.current.querySelectorAll<HTMLElement>("[data-hub]")),
        satellites: counts.split(",").map(Number),
        onTooSlow: stop,
      });
      if (engine.current) setMode("playing");
    };

    const whenIdle = () => {
      if (asked || calm.matches) return;
      asked = true;
      const go = () => void begin().catch(() => {}); // a failed download leaves the still
      if ("requestIdleCallback" in window) {
        const id = window.requestIdleCallback(go, { timeout: 1500 });
        cancelIdle = () => window.cancelIdleCallback(id);
      } else {
        const id = setTimeout(go, 400);
        cancelIdle = () => clearTimeout(id);
      }
    };

    const onPreference = () => {
      if (calm.matches) {
        cancelIdle();
        asked = false;
        stop();
      } else whenIdle();
    };

    if (document.readyState === "complete") whenIdle();
    else window.addEventListener("load", whenIdle, { once: true });
    calm.addEventListener("change", onPreference);
    return () => {
      gone = true;
      cancelIdle();
      window.removeEventListener("load", whenIdle);
      calm.removeEventListener("change", onPreference);
      engine.current?.destroy();
      engine.current = null;
    };
  }, [counts]);

  // The hub being pointed at, or else the one holding the keyboard focus.
  const light = (target: EventTarget | null) => {
    const hub = target instanceof Element ? target.closest<HTMLElement>("[data-hub]") : null;
    engine.current?.setActive(hub ? Number(hub.dataset.hub) : -1);
  };
  const focused = () => {
    const el = document.activeElement;
    return el && stage.current?.contains(el) && el.matches(":focus-visible") ? el : null;
  };

  const toggle = () => {
    const playing = mode !== "playing";
    engine.current?.setPlaying(playing);
    setMode(playing ? "playing" : "paused");
  };

  return (
    <>
      <div
        ref={stage}
        className="eco-stage"
        data-live={mode === "still" ? undefined : ""}
        onPointerOver={(e) => {
          if (e.pointerType === "mouse") light(e.target);
        }}
        onPointerLeave={() => light(focused())}
        onFocus={() => light(focused())}
        onBlur={() => light(null)}
      >
        <canvas ref={canvas} className="eco-canvas" aria-hidden />
        {children}
      </div>
      {mode === "still" ? null : (
        <button
          type="button"
          onClick={toggle}
          aria-label={mode === "playing" ? "Pause the animation" : "Play the animation"}
          className="eco-toggle"
        >
          <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden>
            <path d={mode === "playing" ? "M4 2.5h2.75v11H4zM9.25 2.5H12v11H9.25z" : "M4.5 2.2v11.6L13.6 8z"} />
          </svg>
        </button>
      )}
    </>
  );
}

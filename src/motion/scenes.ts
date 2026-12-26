import gsap from "gsap";

import { direct } from "@/components/film/store";

/*
  Longer scroll sequences. Each stands in a tall box whose stage is `position: sticky` (see
  home.css), so nothing is taken out of the page. A scene only writes how far it has come:

    data-scene="progress"  --p on the box, 0 to 1 over its travel
    data-scene="reel"      --p on every [data-frame] after the first, one after another
    data-scene="track"     moves the [data-track] inside sideways by its overflow, --p on the box
*/

const travel = (box: HTMLElement) => ({ trigger: box, start: "top top", end: "bottom bottom", scrub: 0.35, invalidateOnRefresh: true });
const wide = "(min-width: 64rem)";

/** Returns what GSAP cannot take back by itself. */
export function scenes(): () => void {
  const undo: (() => void)[] = [];
  gsap.utils.toArray<HTMLElement>('[data-scene="progress"]').forEach((box) => {
    gsap.fromTo(box, { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: travel(box) });
  });

  gsap.utils.toArray<HTMLElement>('[data-scene="reel"]').forEach((box) => {
    const frames = gsap.utils.toArray<HTMLElement>("[data-frame]", box);
    if (frames.length < 2) return;
    const steps = frames.length - 1;
    // Only the frame on screen and the one being cut in are drawn, and only their films run.
    let live = "";
    const wake = (p: number) => {
      const x = p * (steps + 0.12);
      const from = Math.min(Math.floor(x + 0.08), steps);
      const key = `${from}`;
      if (key === live) return;
      live = key;
      frames.forEach((frame, i) => frame.toggleAttribute("data-idle", i !== from && i !== from + 1));
      direct();
    };
    const line = gsap.timeline({
      defaults: { ease: "power1.inOut", duration: 0.62 },
      scrollTrigger: { ...travel(box), onUpdate: (st) => wake(st.progress), onRefresh: (st) => wake(st.progress) },
    });
    // Each frame rests a moment before the next is cut in over it.
    frames.slice(1).forEach((frame, i) => {
      line.fromTo(frame, { "--p": 0 }, { "--p": 1 }, i + 0.3);
      line.fromTo(frames[i], { "--q": 0 }, { "--q": 1 }, i + 0.3);
    });
    line.set({}, {}, steps + 0.12);

    // A link inside a frame that is not up yet brings its frame up when it gets the focus.
    const onFocus = (e: FocusEvent) => {
      const i = frames.findIndex((f) => f.contains(e.target as Node));
      const st = line.scrollTrigger;
      if (i < 0 || !st || !(e.target as Element).matches(":focus-visible")) return;
      window.scrollTo({ top: st.start + ((st.end - st.start) * Math.min(i + 0.05, steps)) / (steps + 0.12), behavior: "instant" });
    };
    box.addEventListener("focusin", onFocus);
    undo.push(() => {
      box.removeEventListener("focusin", onFocus);
      frames.forEach((frame) => frame.removeAttribute("data-idle"));
    });
  });

  gsap.matchMedia().add(wide, () => {
    gsap.utils.toArray<HTMLElement>('[data-scene="track"]').forEach((box) => {
      const track = box.querySelector<HTMLElement>("[data-track]");
      if (!track) return;
      const run = () => -(track.scrollWidth - window.innerWidth);
      gsap.fromTo(track, { x: 0 }, { x: run, ease: "none", scrollTrigger: travel(box) });
      gsap.fromTo(box, { "--p": 0 }, { "--p": 1, ease: "none", scrollTrigger: travel(box) });
    });
  });

  return () => undo.forEach((fn) => fn());
}

import Image from "next/image";

import type { CategoryKey } from "@/lib/content";

/** A grey bar standing in for text, so the pictures never state anything as fact. */
const Bar = ({ w, dark }: { w: string; dark?: boolean }) => (
  <span className={`block h-2 rounded-full ${dark ? "bg-petrol-800/45" : "bg-petrol-800/12"}`} style={{ width: w }} />
);

/** Search results: "your business" climbs from the third place to the first. */
function SearchScene() {
  return (
    <div className="scene-card w-full max-w-[23rem] p-4 sm:p-5">
      <div className="flex h-10 items-center gap-2.5 rounded-full border border-[#b4c7ca] px-4">
        <span className="size-3 rounded-full border-2 border-[#0a7c84]" />
        <span className="text-sm text-[#49626d]">What your customers search for</span>
      </div>
      <div className="relative mt-4 h-[11.25rem]">
        <div className="scene-climb absolute inset-x-0 top-0 z-10 h-[3.5rem] rounded-lg bg-petrol-800 px-4 py-3 text-white">
          <span className="block text-sm font-semibold leading-none">Your business</span>
          <span className="mt-2.5 block h-2 w-3/5 rounded-full bg-habanero" />
        </div>
        {[0, 1].map((i) => (
          <div
            key={i}
            className="scene-drop absolute inset-x-0 h-[3.5rem] space-y-2.5 rounded-lg border border-[#dde6e7] px-4 py-3.5"
            style={{ top: `${(i + 1) * 3.875}rem` }}
          >
            <Bar w={i ? "38%" : "46%"} dark />
            <Bar w={i ? "70%" : "82%"} />
          </div>
        ))}
      </div>
    </div>
  );
}

/** A page being put together, joined to the automations behind it. */
function BuildScene() {
  return (
    <div className="w-full max-w-[25rem]">
      <div className="scene-card overflow-hidden">
        <div className="flex h-8 items-center gap-1.5 border-b border-[#dde6e7] px-3.5">
          {[0, 1, 2].map((i) => (
            <span key={i} className="size-2 rounded-full bg-petrol-800/15" />
          ))}
        </div>
        <div className="grid grid-cols-3 gap-2.5 p-3.5">
          <div className="scene-part col-span-2 space-y-2.5 rounded-md bg-petrol-800 p-4" style={{ "--d": "0ms" } as React.CSSProperties}>
            <span className="block h-2.5 w-4/5 rounded-full bg-white/85" />
            <span className="block h-2.5 w-1/2 rounded-full bg-white/85" />
            <span className="!mt-5 block h-6 w-20 rounded bg-habanero" />
          </div>
          <div className="scene-part rounded-md bg-[linear-gradient(160deg,#0a7c84,#1cdee1)]" style={{ "--d": "90ms" } as React.CSSProperties} />
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="scene-part space-y-2 rounded-md border border-[#dde6e7] p-3"
              style={{ "--d": `${180 + i * 80}ms` } as React.CSSProperties}
            >
              <Bar w="70%" dark />
              <Bar w="100%" />
            </div>
          ))}
        </div>
      </div>
      <div className="mt-3 flex items-center text-[0.8125rem] font-medium text-white">
        {["New enquiry", "AI agent", "Your team"].map((step, i) => (
          <span key={step} className="flex flex-1 items-center last:flex-none">
            <span className="whitespace-nowrap rounded-lg bg-petrol-900/90 px-3 py-2 ring-1 ring-white/20">{step}</span>
            {i < 2 ? <span className="scene-wire mx-1.5 h-px flex-1 bg-white/40" /> : null}
          </span>
        ))}
      </div>
    </div>
  );
}

/** Orders from every shop arriving in one list. */
function StoreScene({ logos }: { logos: { name: string; logo: string }[] }) {
  return (
    <div className="scene-card w-full max-w-[23rem] p-4 sm:p-5">
      <p className="text-sm font-semibold text-petrol-800">Every shop in one place</p>
      <ul className="mt-3.5 space-y-2">
        {logos.slice(0, 4).map((shop, i) => (
          <li
            key={shop.name}
            className="scene-part flex h-12 items-center gap-3 rounded-lg border border-[#dde6e7] px-3"
            style={{ "--d": `${i * 90}ms` } as React.CSSProperties}
          >
            <Image src={shop.logo} alt="" width={48} height={48} className="size-7 object-contain" />
            <span className="text-sm font-medium text-petrol-800">{shop.name}</span>
            <span className="ml-auto flex items-center gap-2">
              <span className="block h-2 w-12 rounded-full bg-petrol-800/12" />
              <span className="size-2 rounded-full bg-[#0a7c84]" />
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * The small picture that stands on an area's clip and says what the area does. Decorative: it
 * holds no figures, and the text beside it carries the meaning.
 */
export function AreaScene({ area, logos }: { area: CategoryKey; logos: { name: string; logo: string }[] }) {
  if (area === "marketing") return <SearchScene />;
  if (area === "software") return <BuildScene />;
  return <StoreScene logos={logos} />;
}

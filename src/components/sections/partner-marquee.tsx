import Image from "next/image";

import { Marquee } from "@/components/shared/marquee";
import { Icon, iconMap, type IconName } from "@/lib/icons";
import { logoBar, sectionCopy, type LogoBarItem } from "@/lib/content";

/** One tool in a bar: its own logo (or a stand-in icon) with its name beside it. */
function BarItem({ item }: { item: LogoBarItem }) {
  const logo = item.logo?.trim();
  const icon = item.icon && item.icon in iconMap ? (item.icon as IconName) : "sparkles";
  return (
    <span className="flex h-12 shrink-0 items-center gap-3">
      {logo ? (
        // Vector logos are served as they are; a bitmap is requested large enough for dense screens.
        <Image src={logo} alt="" width={96} height={96} className="size-7 object-contain" />
      ) : (
        <span className="grid size-7 place-items-center text-accent-ink">
          <Icon name={icon} className="size-5" aria-hidden />
        </span>
      )}
      <span className="whitespace-nowrap text-[1.05rem] tracking-[-0.02em] text-ink">{item.name}</span>
    </span>
  );
}

/** The tools we work with, drifting in one line across the whole window. */
export function PartnerMarquee() {
  if (!logoBar.length) return null;
  // A short list is repeated until the bar is wider than a large screen, so the loop never shows a gap.
  const passes = Math.max(1, Math.ceil(16 / logoBar.length));
  const run = Array.from({ length: passes }, () => logoBar).flat();

  return (
    <div role="group" aria-label={sectionCopy.marqueeLine} className="mt-[clamp(3.5rem,8vw,8rem)] border-y border-line py-5">
      <Marquee duration={Math.max(48, run.length * 4.2)} itemClassName="gap-16 pr-16" className="pr-[clamp(1.25rem,2.6vw,3rem)]">
        {run.map((item, i) => (
          <BarItem key={`${item.slug ?? item.name}-${i}`} item={item} />
        ))}
      </Marquee>
    </div>
  );
}

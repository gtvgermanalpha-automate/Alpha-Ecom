import Image from "next/image";

import { Container } from "@/components/shared/container";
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
        <Image src={logo} alt="" width={96} height={96} className="size-9 object-contain" />
      ) : (
        <span className="grid size-9 place-items-center rounded-lg bg-luster-50 text-[#0a5e67] ring-1 ring-luster-100">
          <Icon name={icon} className="size-5" aria-hidden />
        </span>
      )}
      <span className="whitespace-nowrap text-[1.05rem] font-semibold tracking-tight text-navy">{item.name}</span>
    </span>
  );
}

/**
 * Moving bar directly under the hero: the tools we work with, drifting slowly
 * from right to left in a single line.
 */
export function PartnerMarquee() {
  if (!logoBar.length) return null;
  // A short list is repeated until the bar is wider than a large screen, so the loop never shows a gap.
  const passes = Math.max(1, Math.ceil(12 / logoBar.length));
  const run = Array.from({ length: passes }, () => logoBar).flat();

  return (
    <section className="border-b border-luster-100 bg-white py-9" aria-label={sectionCopy.marqueeLine}>
      <Container>
        <Marquee duration={Math.max(36, run.length * 3.4)} itemClassName="gap-14 pr-14">
          {run.map((item, i) => (
            <BarItem key={`${item.slug ?? item.name}-${i}`} item={item} />
          ))}
        </Marquee>
      </Container>
    </section>
  );
}

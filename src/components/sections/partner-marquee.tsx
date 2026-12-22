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

/** A bar repeats its entries until it is wider than a large screen, so the loop never shows a gap. */
function fill(items: LogoBarItem[]) {
  const passes = Math.max(1, Math.ceil(12 / Math.max(items.length, 1)));
  return Array.from({ length: passes }, () => items).flat();
}

/**
 * Two moving bars directly under the hero, drifting in opposite directions:
 * the tools we work with. The top bar holds the search and AI tools; the
 * bottom one holds social, web and automation tools.
 */
export function PartnerMarquee() {
  const top = logoBar.filter((item) => item.row !== "Bottom");
  const bottom = logoBar.filter((item) => item.row === "Bottom");
  const rows = [top, bottom].filter((row) => row.length > 0);
  if (!rows.length) return null;

  return (
    <section className="border-b border-luster-100 bg-white py-8" aria-label={sectionCopy.marqueeLine}>
      <Container className="space-y-5">
        {rows.map((row, r) => {
          const run = fill(row);
          return (
            <Marquee key={r} reverse={r % 2 === 1} duration={Math.max(36, run.length * 3.4)} itemClassName="gap-14 pr-14">
              {run.map((item, i) => (
                <BarItem key={`${item.slug ?? item.name}-${i}`} item={item} />
              ))}
            </Marquee>
          );
        })}
      </Container>
    </section>
  );
}

import { Container } from "@/components/shared/container";
import { EqualLogo } from "@/components/shared/equal-logo";
import { Marquee } from "@/components/shared/marquee";
import { Icon, iconMap, type IconName } from "@/lib/icons";
import { logoBar, sectionCopy, type LogoBarItem } from "@/lib/content";

/** One entry of a bar: its logo when it has one, otherwise an icon tile beside its name. */
function BarItem({ item, labelled }: { item: LogoBarItem; labelled: boolean }) {
  const logo = item.logo?.trim();
  if (logo) {
    return (
      <span className="grid h-12 shrink-0 place-items-center">
        <EqualLogo src={logo} alt={labelled ? `${item.name} logo` : ""} area={2300} maxWidth={124} maxHeight={40} />
      </span>
    );
  }
  const icon = item.icon && item.icon in iconMap ? (item.icon as IconName) : "sparkles";
  return (
    <span className="flex h-12 shrink-0 items-center gap-3">
      <span className="grid size-10 place-items-center rounded-xl bg-luster-50 text-[#0a5e67] ring-1 ring-luster-100">
        <Icon name={icon} className="size-5" aria-hidden />
      </span>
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
 * the services we offer and the tools we work with. The top bar is digital
 * marketing; the bottom one is web and software, with the selling platforms
 * at its end.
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
            <Marquee key={r} reverse={r % 2 === 1} duration={Math.max(36, run.length * 3.4)} itemClassName="gap-12 pr-12">
              {run.map((item, i) => (
                <BarItem key={`${item.slug ?? item.name}-${i}`} item={item} labelled={i < row.length} />
              ))}
            </Marquee>
          );
        })}
      </Container>
    </section>
  );
}

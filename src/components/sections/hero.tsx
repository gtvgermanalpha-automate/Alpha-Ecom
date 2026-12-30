import Link from "next/link";

import { categories, hero } from "@/lib/content";
import { Opening } from "@/components/home/opening";
import { RichInline } from "@/components/shared/rich-text";
import { Button } from "@/components/ui/button";

/** Home banner: the opening film with the statement set across its foot. */
export function Hero() {
  const { headline, intro, primaryCta, secondaryCta, websitesVideo } = hero;
  return (
    <Opening
      headline={headline}
      chapters={categories.map(({ name, href }) => ({ name, href }))}
      second={websitesVideo || undefined}
    >
      {intro?.trim() ? (
        <p className="lead max-w-[34rem] text-white/85">
          <RichInline text={intro} light />
        </p>
      ) : null}
      <div className="flex flex-wrap items-center gap-3">
        <Button asChild variant="cyan" size="xl">
          <Link href={primaryCta.href} data-magnet>
            {primaryCta.label}
          </Link>
        </Button>
        {secondaryCta?.label ? (
          <Button asChild variant="outline-white" size="xl">
            <Link href={secondaryCta.href}>{secondaryCta.label}</Link>
          </Button>
        ) : null}
      </div>
    </Opening>
  );
}

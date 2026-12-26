import Image from "next/image";

import { cn } from "@/lib/utils";
import { awards } from "@/lib/content";
import { Container } from "@/components/shared/container";

/** Partnerships and ratings, read out as one roll of names. Edited under "Awards" in the CMS. */
export function Awards({ dark = false }: { dark?: boolean }) {
  if (!awards.length) return null;
  return (
    <section
      aria-label="Partnerships and recognition"
      className={cn("py-[clamp(4.5rem,9vw,9rem)]", dark ? "on-dark bg-petrol-900" : "bg-background")}
    >
      <Container size="wide">
        <ul className="roll">
          {awards.map((a) => (
            <li key={a.slug ?? a.title}>
              <span className="roll-name">{a.title}</span>
              {a.subtitle || a.logo ? (
                <span className="roll-note">
                  {a.subtitle}
                  {/* Logos are drawn for a light ground, so on midnight each brings its own. */}
                  {a.logo ? (
                    <Image
                      src={a.logo}
                      alt=""
                      width={120}
                      height={60}
                      className={cn("h-9 w-auto object-contain", dark ? "roll-logo" : "mix-blend-darken")}
                    />
                  ) : null}
                </span>
              ) : null}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

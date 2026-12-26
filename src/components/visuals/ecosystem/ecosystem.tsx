import Image from "next/image";
import Link from "next/link";

import type { Category } from "@/lib/content";
import { VIEW, camera, hubPoints, restState } from "./scene";
import { EcosystemStage } from "./stage";
import { EcosystemStill } from "./still";

/** Services shown around a hub; more than this and they stop reading as single points. */
const MAX_AROUND = 6;

const percent = (v: number) => `${((v / VIEW) * 100).toFixed(2)}%`;

/**
 * The three service areas as one connected system around the company mark. The areas are real
 * links; pointing at one (or reaching it by keyboard) lights its currents and names its services.
 */
export function Ecosystem({ areas }: { areas: Category[] }) {
  const points = hubPoints(camera(restState()));
  const shown = areas.slice(0, points.length).map((area) => ({
    key: area.key,
    name: area.name,
    href: area.href,
    services: area.services.slice(0, MAX_AROUND).map((s) => s.name),
  }));
  const satellites = shown.map((area) => area.services.length);

  return (
    <EcosystemStage satellites={satellites}>
      <EcosystemStill satellites={satellites} className="eco-still" />

      <span className="eco-core" aria-hidden>
        <Image src="/alpha-logo-on-dark.png" alt="" width={1920} height={1063} sizes="96px" loading="eager" />
      </span>

      <nav aria-label="Service areas">
        <ul>
          {shown.map((area, i) => (
            <li
              key={area.key}
              data-hub={i}
              // The front hub has its name below it, the two at the back above, clear of the currents.
              data-name={points[i].y > VIEW / 2 ? "below" : "above"}
              className="eco-hub"
              style={{ left: percent(points[i].x), top: percent(points[i].y) }}
            >
              <div>
                <Link href={area.href} aria-describedby={area.services.length ? `eco-${area.key}` : undefined}>
                  {area.name}
                </Link>
                {area.services.length ? <p id={`eco-${area.key}`}>{area.services.join(", ")}</p> : null}
              </div>
            </li>
          ))}
        </ul>
      </nav>
    </EcosystemStage>
  );
}

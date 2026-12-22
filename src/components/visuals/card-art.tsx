import { cn } from "@/lib/utils";
import { RibbonArt } from "@/components/visuals/ribbon-art";

// Where the wash is darkest, so the text laid over the artwork stays readable.
const WASH = {
  /** Text down the left side (a card's name beside the artwork). */
  left: "bg-[linear-gradient(60deg,rgba(6,40,54,0.92)_0%,rgba(6,40,54,0.6)_42%,rgba(28,222,225,0.12)_100%)]",
  /** Text along the bottom (menu cards, the results band). */
  bottom:
    "bg-[linear-gradient(0deg,rgba(4,29,39,0.94)_4%,rgba(6,40,54,0.62)_40%,rgba(6,40,54,0.18)_74%,rgba(28,222,225,0.06)_100%)]",
} as const;

/**
 * The top of a card: the site's petrol-to-cyan gradient with ribbon bands, used in
 * place of a photo. Fills its parent, which must be `relative` and clip its overflow.
 * `variant` picks one of six band arrangements, so neighbouring cards differ.
 */
export function CardArt({
  variant = 0,
  wash = "left",
  className,
}: {
  variant?: number;
  wash?: keyof typeof WASH;
  /** For the artwork itself, e.g. a hover zoom. */
  className?: string;
}) {
  return (
    <>
      <span aria-hidden className="absolute inset-0 -z-20 block bg-habanero">
        <RibbonArt variant={variant} soft className={className} />
      </span>
      <span aria-hidden className={cn("pointer-events-none absolute inset-0 -z-10", WASH[wash])} />
    </>
  );
}

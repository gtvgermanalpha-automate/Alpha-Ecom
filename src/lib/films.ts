/** The site's own edited films, in /public/videos/film. Shots: Mixkit Free License, and Pexels License for opening-websites, code-review and coding-team. */
const film = (name: string) => ({ src: `/videos/film/${name}.mp4`, poster: `/videos/film/${name}.jpg` });

export type FilmSource = { src: string; poster: string };

export const FILMS = {
  /** The home page's opening: the marketing clip. The websites clip after it is chosen in the dashboard. */
  opening: film("opening-marketing"),
  campaign: film("campaign"),
  photographer: film("photographer"),
  productShoot: film("product-shoot"),
  /** A developer explaining code on a wide screen. */
  codeReview: film("code-review"),
  /** The same team from further back, four people round the screen. */
  codingTeam: film("coding-team"),
  designDesk: film("design-desk"),
  /** A line graph on an analytics screen. */
  analytics: film("analytics"),
  browsing: film("browsing"),
  tabletDesign: film("tablet-design"),
  interior: film("interior"),
  rail: film("rail"),
  /** A phone on a ring light, recording a skincare video. */
  creator: film("creator"),
  dusk: film("dusk"),
} as const;

/**
 * Films shown with a case study on its large presentations, and the photo each one stands in for.
 * They picture the trade, not the client's own premises, so they carry no caption that says
 * otherwise. As soon as another photo is chosen in the dashboard, that photo is shown instead.
 */
const PROJECT_FILMS: Record<string, [film: FilmSource, insteadOf: string]> = {
  "manchester-accounting-firm-website-seo": [
    FILMS.designDesk,
    "/uploads/laptop-showing-a-modern-accounting-firm-website-design-1-ovh2k4.png",
  ],
  // Saved with the accounting firm's picture for now, so its own film stands in for it.
  "aesthetic-clinic-social-media": [
    FILMS.creator,
    "/uploads/laptop-showing-a-modern-accounting-firm-website-design-1-ovh2k4.png",
  ],
};
export function projectFilm({ slug, image }: { slug: string; image?: string }): FilmSource | undefined {
  const [film, insteadOf] = PROJECT_FILMS[slug] ?? [];
  return !image?.trim() || image.trim() === insteadOf ? film : undefined;
}

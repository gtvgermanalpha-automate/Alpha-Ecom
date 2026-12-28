/** The site's own edited films, in /public/videos/film. All shots: Mixkit Free License. */
const film = (name: string) => ({ src: `/videos/film/${name}.mp4`, poster: `/videos/film/${name}.jpg` });

export type FilmSource = { src: string; poster: string };

export const FILMS = {
  /** The home page's opening: three chapters, cut to the three services. */
  opening: film("opening-film"),
  campaign: film("campaign"),
  photographer: film("photographer"),
  productShoot: film("product-shoot"),
  /** Two people planning a website on a wall of wireframes. */
  wireframes: film("wireframes"),
  developer: film("developer"),
  designDesk: film("design-desk"),
  /** A line graph on an analytics screen. */
  analytics: film("analytics"),
  browsing: film("browsing"),
  shopping: film("shopping"),
  photoReview: film("photo-review"),
  tabletDesign: film("tablet-design"),
  interior: film("interior"),
  rail: film("rail"),
  /** A phone on a ring light, recording a skincare video. */
  creator: film("creator"),
  dusk: film("dusk"),
} as const;

/** Where each chapter of the opening film starts, in seconds, and where the film ends. */
export const OPENING_CHAPTERS = [0, 4, 7.917, 11.958];

/**
 * Films shown with a case study on its large presentations, and the photo each one stands in for.
 * They picture the trade, not the client's own premises, so they carry no caption that says
 * otherwise. As soon as another photo is chosen in the dashboard, that photo is shown instead.
 */
const PROJECT_FILMS: Record<string, [film: FilmSource, insteadOf: string]> = {
  "maker-and-moss": [FILMS.tabletDesign, "/images/case-handmade.jpg"],
  "glow-collective": [FILMS.creator, "/images/case-beauty.jpg"],
  "northwind-home": [FILMS.interior, "/images/case-home.jpg"],
  "vintage-loft": [FILMS.rail, "/images/case-vintage.jpg"],
  "manchester-accounting-firm-website-seo": [
    FILMS.designDesk,
    "/uploads/laptop-showing-a-modern-accounting-firm-website-design-1-ovh2k4.png",
  ],
};
export function projectFilm({ slug, image }: { slug: string; image?: string }): FilmSource | undefined {
  const [film, insteadOf] = PROJECT_FILMS[slug] ?? [];
  return !image?.trim() || image.trim() === insteadOf ? film : undefined;
}

/** The site's own edited films, in /public/videos/film. All shots: Mixkit Free License. */
const film = (name: string) => ({ src: `/videos/film/${name}.mp4`, poster: `/videos/film/${name}.jpg` });

export type FilmSource = { src: string; poster: string };

export const FILMS = {
  /** The home page's opening: three chapters, cut to the three services. */
  opening: film("opening"),
  campaign: film("campaign"),
  photographer: film("photographer"),
  productShoot: film("product-shoot"),
  code: film("code"),
  designDesk: film("design-desk"),
  keys: film("keys"),
  glasses: film("glasses"),
  stitch: film("stitch"),
  wheel: film("wheel"),
  clay: film("clay"),
  interior: film("interior"),
  rail: film("rail"),
  serum: film("serum"),
  dusk: film("dusk"),
} as const;

/** Where each chapter of the opening film starts, in seconds, and where the film ends. */
export const OPENING_CHAPTERS = [0, 5.708, 10.708, 15.833];

/**
 * Films shown with a case study on its large presentations, and the photo each one stands in for.
 * They picture the trade, not the client's own premises, so they carry no caption that says
 * otherwise. As soon as another photo is chosen in the dashboard, that photo is shown instead.
 */
const PROJECT_FILMS: Record<string, [film: FilmSource, insteadOf: string]> = {
  "maker-and-moss": [FILMS.clay, "/images/case-handmade.jpg"],
  "glow-collective": [FILMS.serum, "/images/case-beauty.jpg"],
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

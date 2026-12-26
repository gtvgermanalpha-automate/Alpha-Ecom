import type { MetadataRoute } from "next";

import { siteConfig } from "@/lib/site";
import { plainInline } from "@/lib/inline-text";

/** Web app manifest: name, brand colours and icons for install prompts and Android chrome. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: siteConfig.name,
    short_name: siteConfig.shortName || siteConfig.name,
    description: plainInline(siteConfig.description),
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#041d27",
    icons: [
      { src: "/icon.png", sizes: "256x256", type: "image/png" },
      { src: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
  };
}

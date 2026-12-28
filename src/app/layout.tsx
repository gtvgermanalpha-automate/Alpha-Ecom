import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { seo } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { shareMeta } from "@/lib/og";

// Self-hosted (latin) fonts, both under the SIL Open Font License, trimmed to what the site uses:
// Mona Sans in weights 400 to 700 and widths 100 to 114%, Libre Caslon Condensed in regular.
// The site speaks in two voices: a wide, quiet sans and a tall condensed Caslon that answers it.
const mona = localFont({
  src: "./fonts/mona-sans-latin.woff2",
  variable: "--font-mona",
  display: "swap",
  weight: "400 700",
  declarations: [{ prop: "font-stretch", value: "100% 114%" }],
  // Its own stand-ins, one per width: see "Mona Stand-in" in globals.css.
  adjustFontFallback: false,
  fallback: ["Mona Stand-in", "system-ui", "arial", "sans-serif"],
});
const caslon = localFont({
  src: "./fonts/libre-caslon-condensed-latin.woff2",
  variable: "--font-caslon",
  display: "swap",
  weight: "400",
  adjustFontFallback: "Times New Roman",
  fallback: ["Georgia", "serif"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: seo.home.title,
    template: `%s | ${siteConfig.name}`,
  },
  description: seo.home.description,
  applicationName: siteConfig.name,
  keywords: seo.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  alternates: { canonical: "/" },
  ...shareMeta("/"),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  // The announcement bar's midnight, so the browser chrome blends with the top of the page.
  themeColor: "#04262b",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${mona.variable} ${caslon.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-dvh bg-background antialiased">{children}</body>
    </html>
  );
}

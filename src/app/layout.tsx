import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

import "./globals.css";
import { cn } from "@/lib/utils";
import { seo } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { shareMeta } from "@/lib/og";

// Self-hosted variable fonts (Funnel Display and Funnel Sans, SIL Open Font License): no request to another server.
const funnelDisplay = localFont({ src: "./fonts/funnel-display-latin.woff2", variable: "--font-head", display: "swap", weight: "300 800", adjustFontFallback: "Arial" });
const funnelSans = localFont({ src: "./fonts/funnel-sans-latin.woff2", variable: "--font-text", display: "swap", weight: "300 800", adjustFontFallback: "Arial" });

// Only for real code and file contents in the demonstrations, so it is not preloaded.
const geistMono = localFont({
  src: "./fonts/geist-mono-latin.woff2",
  variable: "--font-geist-mono",
  display: "swap",
  weight: "100 900",
  preload: false,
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
  ...shareMeta("/"),
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
};

export const viewport: Viewport = {
  themeColor: "#14161a",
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
      className={cn(funnelDisplay.variable, funnelSans.variable, geistMono.variable)}
      suppressHydrationWarning
    >
      <body className="min-h-dvh">{children}</body>
    </html>
  );
}

import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { home } from "@/lib/content";
import { siteConfig } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-static";

const file = (...at: string[]) => readFile(path.join(process.cwd(), ...at));

/** Default social-share image, used when no custom image is set in the dashboard: the opening of the site. */
export async function GET() {
  const [font, still] = await Promise.all([file("src", "app", "og-default", "funnel-display-500.ttf"), file("public", "films", "gates.jpg")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#e4ebf1", color: "#18212b", fontFamily: "Funnel Display" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${still.toString("base64")}`} alt="" width={1200} height={675} style={{ position: "absolute", left: 0, top: -20 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(180deg, rgba(228,235,241,.97) 0%, rgba(228,235,241,.7) 44%, rgba(228,235,241,0) 70%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "52px 60px" }}>
          <div style={{ display: "flex", alignItems: "center" }}>
            <svg width="49" height="50" viewBox="0 9 88 90">
              <path fill="#18212b" fillRule="evenodd" d="M44 10a44 44 0 0 1 26 8.5V10h18v88H70v-8.5A44 44 0 1 1 44 10Zm0 18a26 26 0 1 0 0 52 26 26 0 0 0 0-52Z" />
              <rect x="31" y="41" width="26" height="26" rx="3.5" fill="#ff7a00" />
            </svg>
            <div style={{ fontSize: 38, marginLeft: 17, letterSpacing: -1 }}>{siteConfig.name}</div>
          </div>
          <div style={{ display: "flex", fontSize: 88, lineHeight: 0.98, letterSpacing: -3.8, maxWidth: 900, marginTop: 34 }}>{home.title}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Funnel Display", data: font, weight: 500 }] }
  );
}

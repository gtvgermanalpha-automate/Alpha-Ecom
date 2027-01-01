import { readFile } from "node:fs/promises";
import path from "node:path";

import { ImageResponse } from "next/og";

import { home } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-static";

const file = (...at: string[]) => readFile(path.join(process.cwd(), ...at));

/** Default social-share image, used when no custom image is set in the dashboard: the opening of the site. */
export async function GET() {
  const [font, still] = await Promise.all([file("src", "app", "og-default", "funnel-display-500.ttf"), file("public", "films", "gates.jpg")]);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", position: "relative", background: "#14161a", color: "white", fontFamily: "Funnel Display" }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/jpeg;base64,${still.toString("base64")}`} alt="" width={1200} height={675} style={{ position: "absolute", left: 0, top: -20 }} />
        <div style={{ position: "absolute", left: 0, top: 0, width: 1200, height: 630, display: "flex", backgroundImage: "linear-gradient(180deg, rgba(20,22,26,.92) 0%, rgba(20,22,26,.6) 42%, rgba(20,22,26,0) 66%)" }} />
        <div style={{ position: "relative", display: "flex", flexDirection: "column", padding: "52px 60px" }}>
          <div style={{ display: "flex", alignItems: "flex-end" }}>
            <svg width="140" height="50" viewBox="0 0 599 214" fill="none" stroke="#ff7a00" strokeWidth="23.5">
              <ellipse cx="64" cy="104" rx="52" ry="49" /><path d="M114.5 104v58M154.5 1v161" /><ellipse cx="256" cy="104" rx="54.5" ry="49" />
              <path d="M201.3 104v110M357.5 1v161M357.5 106c0-31 17-51 41.5-51s42.2 20 42.2 51v56" /><ellipse cx="535" cy="104" rx="52" ry="49" /><path d="M586.5 104v58" />
            </svg>
            <div style={{ fontSize: 30, marginLeft: 14, marginBottom: 3, letterSpacing: -0.6 }}>E-Commerce</div>
          </div>
          <div style={{ display: "flex", fontSize: 88, lineHeight: 0.98, letterSpacing: -3.8, maxWidth: 900, marginTop: 34 }}>{home.title}</div>
        </div>
      </div>
    ),
    { width: 1200, height: 630, fonts: [{ name: "Funnel Display", data: font, weight: 500 }] }
  );
}

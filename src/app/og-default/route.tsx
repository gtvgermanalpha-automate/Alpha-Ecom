import { ImageResponse } from "next/og";

import { home } from "@/lib/content";

export const runtime = "nodejs";
export const dynamic = "force-static";

/** Default social-share image, used when no custom image is set in the dashboard. */
export function GET() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#0a1236", padding: 72, color: "white" }}>
        <div style={{ display: "flex", alignItems: "flex-end" }}>
          <svg width="196" height="70" viewBox="0 0 599 214" fill="none" stroke="#ff7a00" strokeWidth="23.5">
            <ellipse cx="64" cy="104" rx="52" ry="49" /><path d="M114.5 104v58M154.5 1v161" /><ellipse cx="256" cy="104" rx="54.5" ry="49" />
            <path d="M201.3 104v110M357.5 1v161M357.5 106c0-31 17-51 41.5-51s42.2 20 42.2 51v56" /><ellipse cx="535" cy="104" rx="52" ry="49" /><path d="M586.5 104v58" />
          </svg>
          <div style={{ fontSize: 40, marginLeft: 18, marginBottom: 8 }}>E-Commerce</div>
        </div>
        <div style={{ display: "flex", fontSize: 96, lineHeight: 1, letterSpacing: -4, maxWidth: 940 }}>{home.title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: 30, color: "#b0bcdf" }}>
          <div>Storefronts, marketplaces and automation</div>
          <svg width="300" height="60" viewBox="0 0 300 60" fill="none"><path d="M4 30H110L136 8H190L216 30H296" stroke="#8fabff" strokeWidth="5" /><circle cx="163" cy="8" r="8" fill="#ff7a00" /></svg>
        </div>
      </div>
    ),
    { width: 1200, height: 630 }
  );
}

import { ImageResponse } from "next/og";

export const runtime = "nodejs";
export const dynamic = "force-static";
const size = { width: 1200, height: 630 };

/** Default social-share image, used when no custom image is set in the CMS. */
export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "linear-gradient(60deg, #041d27 0%, #062836 45%, #0a5e67 100%)",
          padding: "72px",
          fontFamily: "sans-serif",
        }}
      >
        {/* Accent corner */}
        <div
          style={{
            position: "absolute",
            top: -120,
            right: -120,
            width: 360,
            height: 360,
            borderRadius: 9999,
            background: "#1cdee1",
            opacity: 0.35,
            display: "flex",
          }}
        />

        {/* Brand */}
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 18,
              background: "linear-gradient(60deg, #062836 0%, #0a5e67 55%, #1cdee1 100%)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "white",
              fontSize: 44,
              fontWeight: 800,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ color: "white", fontSize: 34, fontWeight: 800 }}>Alpha Digital Solutions</span>
            <span style={{ color: "#9ed8dc", fontSize: 20, letterSpacing: 4 }}>DIGITAL GROWTH PARTNER</span>
          </div>
        </div>

        {/* Headline */}
        <div style={{ display: "flex", flexDirection: "column", maxWidth: 900 }}>
          <span style={{ color: "white", fontSize: 60, fontWeight: 800, lineHeight: 1.12 }}>
            Digital marketing, websites and e-commerce, under one roof
          </span>
          <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 28, marginTop: 24 }}>
            Get found, win customers and scale online
          </span>
        </div>

        {/* Footer row */}
        <div style={{ display: "flex", gap: 16 }}>
          {["SEO", "AI Search", "Social Media", "Paid Ads", "Websites", "E-Commerce"].map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                border: "1px solid rgba(255,255,255,0.25)",
                borderRadius: 9999,
                padding: "10px 22px",
                color: "white",
                fontSize: 22,
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}

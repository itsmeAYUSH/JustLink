import { ImageResponse } from "next/og";
import { APP_NAME } from "@/lib/brand";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_TYPE = "image/png";

const CURL = "M47.5 26.5V39A16.5 16.5 0 0 1 14.5 39A8.75 8.75 0 0 1 32 39";

/** The 1200x630 share card: logo, a headline, a line of text and the brand colours. */
export function renderOg(title: string, text: string, emoji?: string) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 72,
          color: "#15142b",
          background:
            "radial-gradient(circle at 12% 0%, rgba(79,70,229,0.22), transparent 55%), radial-gradient(circle at 100% 10%, rgba(255,122,89,0.24), transparent 50%), radial-gradient(circle at 60% 110%, rgba(13,148,136,0.2), transparent 55%), #ffffff",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <path d={CURL} fill="none" stroke="#4f46e5" strokeWidth="11" strokeLinecap="round" />
            <circle cx="47.5" cy="10" r="7.75" fill="#ff7a59" />
          </svg>
          <div style={{ fontSize: 46, fontWeight: 800, letterSpacing: -2 }}>{APP_NAME.toLowerCase()}</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ display: "flex", fontSize: 84, fontWeight: 800, letterSpacing: -4, lineHeight: 1.05, maxWidth: 1040 }}>
            {emoji ? `${emoji} ${title}` : title}
          </div>
          <div style={{ fontSize: 32, color: "#5d5f75", maxWidth: 900, lineHeight: 1.35 }}>{text}</div>
        </div>
        <div style={{ display: "flex", gap: 12 }}>
          <div style={{ width: 120, height: 10, borderRadius: 9, background: "#4f46e5" }} />
          <div style={{ width: 80, height: 10, borderRadius: 9, background: "#0d9488" }} />
          <div style={{ width: 40, height: 10, borderRadius: 9, background: "#ff7a59" }} />
        </div>
      </div>
    ),
    OG_SIZE,
  );
}

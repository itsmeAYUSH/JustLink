import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#4f46e5" }}>
        <svg width="130" height="130" viewBox="0 0 64 64">
          <path d="M47.5 26.5V39A16.5 16.5 0 0 1 14.5 39A8.75 8.75 0 0 1 32 39" fill="none" stroke="#fff" strokeWidth="11" strokeLinecap="round" />
          <circle cx="47.5" cy="10" r="7.75" fill="#ff7a59" />
        </svg>
      </div>
    ),
    size,
  );
}

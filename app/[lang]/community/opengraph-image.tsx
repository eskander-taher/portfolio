import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Free resources for building with AI — Eskander Taher";

// The share card for the community pages and every resource under them. Latin only: the
// image renderer does not shape Arabic, so the resource title travels in og:title instead.
export default function OgImage() {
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
          background: "radial-gradient(circle at 80% 20%, #26360a 0%, #080a08 60%)",
          color: "#f2f5ee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#c8ff3d" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#c8ff3d" }} />
          Free · checklists · prompts · templates
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 800, letterSpacing: -5, lineHeight: 1 }}>Free resources</div>
          <div style={{ fontSize: 44, marginTop: 24, color: "#c8ff3d" }}>for people building with AI</div>
        </div>
        <div style={{ fontSize: 26, opacity: 0.6 }}>@eskander_taher · eskander-taher.dev/community</div>
      </div>
    ),
    size,
  );
}

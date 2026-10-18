import { ImageResponse } from "next/og";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Eskander Taher — Full-stack & AI Engineer";

// The share card: name, role, one lime line. Rendered at build time.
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
          background: "radial-gradient(circle at 80% 30%, #26360a 0%, #080a08 60%)",
          color: "#f2f5ee",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 26, color: "#c8ff3d" }}>
          <div style={{ width: 14, height: 14, borderRadius: 99, background: "#c8ff3d" }} />
          Available for new projects
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: -6, lineHeight: 1 }}>
            Eskander Taher
          </div>
          <div style={{ fontSize: 44, marginTop: 24, color: "#c8ff3d" }}>
            Full-stack & AI engineer — I build software that ships.
          </div>
        </div>
        <div style={{ fontSize: 24, opacity: 0.6 }}>
          Next.js · NestJS · TypeScript · AI agents · 20+ products live
        </div>
      </div>
    ),
    size,
  );
}

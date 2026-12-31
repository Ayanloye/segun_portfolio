import { ImageResponse } from "next/og";
import { profile } from "./content";

export const alt = "Segun Ayanloye, Software QA Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%", height: "100%", display: "flex", flexDirection: "column",
          justifyContent: "space-between", padding: 80, background: "#070b14", color: "#edf4ff",
        }}
      >
        <div style={{ fontSize: 34, color: "#6ba8ff" }}>{profile.role}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 112, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ fontSize: 38, color: "#a9b7cb", marginTop: 20 }}>
            Building quality software. Creating technology that matters.
          </div>
        </div>
      </div>
    ),
    size,
  );
}

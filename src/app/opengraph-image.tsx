import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Jack Reilly — Finance Risk Associate at Wells Fargo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background: "#faf9f6",
          color: "#171513",
          fontFamily: "Georgia, serif",
        }}
      >
        <div
          style={{
            fontSize: 22,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "#b08d57",
          }}
        >
          Charlotte, North Carolina
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div style={{ fontSize: 128, lineHeight: 1, letterSpacing: "-0.02em" }}>
            Jack Reilly.
          </div>
          <div style={{ fontSize: 36, color: "#6b6660", maxWidth: 900 }}>
            Finance Risk Associate at Wells Fargo · Mizzou alum.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            color: "#6b6660",
          }}
        >
          <span>Strategy · Planning · Governance</span>
          <span style={{ color: "#b08d57" }}>jackreilly.org</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

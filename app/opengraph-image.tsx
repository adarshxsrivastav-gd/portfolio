import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Adarsh Srivastav | Multidisciplinary Creative & Marketing Professional";
export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default async function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#080808",
          backgroundImage:
            "radial-gradient(circle at 12% 12%, rgba(255, 107, 0, 0.24) 0%, rgba(8, 8, 8, 0) 52%)",
          padding: "64px 80px",
          fontFamily: "sans-serif",
          boxSizing: "border-box",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              fontSize: 68,
              fontWeight: 800,
              color: "#F5F5F7",
              letterSpacing: "-0.02em",
              marginBottom: 16,
            }}
          >
            Adarsh Srivastav
          </div>
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: "#FF6B00",
              marginBottom: 14,
            }}
          >
            Multidisciplinary Creative &amp; Marketing Professional
          </div>
          <div
            style={{
              fontSize: 24,
              fontWeight: 400,
              color: "#A1A1AA",
            }}
          >
            Marketing Strategy · Creative Leadership · AI Innovation
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <div
            style={{
              fontSize: 22,
              fontWeight: 600,
              color: "#FF6B00",
              letterSpacing: "0.08em",
              textTransform: "uppercase",
              padding: "10px 24px",
              borderRadius: "9999px",
              backgroundColor: "rgba(255, 107, 0, 0.12)",
              border: "1px solid rgba(255, 107, 0, 0.35)",
            }}
          >
            adarshsrivastav.in
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

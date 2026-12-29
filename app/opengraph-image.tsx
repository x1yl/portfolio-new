import { ImageResponse } from "next/og";

export const alt = "Kevin Zheng · Mechatronics student and developer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          background: "#000000",
          color: "#ffffff",
          padding: "64px 72px",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: 3,
            textTransform: "uppercase",
            color: "#f0f0fa",
          }}
        >
          <span>Kevin Zheng</span>
          <span>Portfolio / 2026</span>
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            flex: 1,
            paddingTop: 24,
          }}
        >
          <div
            style={{
              fontSize: 96,
              fontWeight: 700,
              lineHeight: 0.95,
              letterSpacing: 3,
              textTransform: "uppercase",
              maxWidth: 960,
            }}
          >
            Mechatronics student &amp; developer.
          </div>
          <div
            style={{
              marginTop: 32,
              fontSize: 26,
              lineHeight: 1.5,
              color: "#f0f0fa",
              maxWidth: 820,
            }}
          >
            I build web tools and enjoy the overlap between mechanical
            engineering and software.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 16,
            letterSpacing: 2,
            textTransform: "uppercase",
            color: "#f0f0fa",
            borderTop: "1px solid #3a3a3f",
            paddingTop: 24,
          }}
        >
          <span>Brooklyn, New York</span>
          <span>kevinzheng.fyi</span>
        </div>
      </div>
    ),
    { ...size },
  );
}

import { ImageResponse } from "next/og";
import { SITE } from "@/lib/constants";

export const alt = `${SITE.name} — Card atleta personalizzata e player page`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#000000",
          position: "relative",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "600px",
            height: "600px",
            background:
              "radial-gradient(circle, rgba(0,229,255,0.15) 0%, transparent 70%)",
          }}
        />
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "24px",
          }}
        >
          <div
            style={{
              fontSize: 72,
              fontWeight: 900,
              color: "white",
              letterSpacing: "-0.05em",
              textTransform: "uppercase",
            }}
          >
            {SITE.name}
          </div>
          <div
            style={{
              fontSize: 32,
              color: "rgba(255,255,255,0.5)",
              letterSpacing: "0.1em",
              textTransform: "uppercase",
            }}
          >
            {SITE.tagline}
          </div>
          <div
            style={{
              marginTop: "16px",
              padding: "12px 32px",
              background: "white",
              color: "black",
              fontSize: 20,
              fontWeight: 700,
              borderRadius: "999px",
              textTransform: "uppercase",
              letterSpacing: "0.05em",
            }}
          >
            Card atleta + Player page
          </div>
        </div>
      </div>
    ),
    { ...size }
  );
}

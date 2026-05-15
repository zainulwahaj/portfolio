import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Syed Zain-ul-Wahaj — AI Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#0a0a0b",
          backgroundImage:
            "radial-gradient(circle at 20% 20%, rgba(139,92,246,0.35), transparent 50%), radial-gradient(circle at 80% 70%, rgba(34,211,238,0.30), transparent 50%)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          color: "#ededed",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontSize: 18,
            letterSpacing: 4,
            color: "#a8a8b3",
            textTransform: "uppercase",
          }}
        >
          <span
            style={{
              width: 10,
              height: 10,
              borderRadius: 10,
              background: "#8b5cf6",
            }}
          />
          ZAIN_
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 12,
          }}
        >
          <div style={{ fontSize: 112, lineHeight: 1, letterSpacing: -3 }}>
            Syed Zain-ul-Wahaj
          </div>
          <div style={{ fontSize: 36, color: "#a8a8b3", letterSpacing: -1 }}>
            AI Engineer · building production LLM systems &amp; the cloud they run on.
          </div>
        </div>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            fontSize: 18,
            letterSpacing: 4,
            color: "#6e6e7a",
            textTransform: "uppercase",
          }}
        >
          <span>github.com/zainulwahaj</span>
          <span>Islamabad, PK</span>
        </div>
      </div>
    ),
    size
  );
}

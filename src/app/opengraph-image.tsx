import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const alt = "WikiClaw — The OpenClaw Encyclopedia";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  // Read the transparent logo from the public folder at build/request time
  const logoBytes = await readFile(join(process.cwd(), "public", "logo-mark.png"));
  const logoBase64 = `data:image/png;base64,${logoBytes.toString("base64")}`;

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
          background:
            "radial-gradient(ellipse 1200px 700px at 50% 0%, #2a1828 0%, #15101e 30%, #0a0a12 65%, #050507 100%)",
          fontFamily: "Georgia, serif",
          position: "relative",
        }}
      >
        {/* Red glow behind logo */}
        <div
          style={{
            position: "absolute",
            top: 60,
            left: "50%",
            transform: "translateX(-50%)",
            width: 500,
            height: 500,
            background:
              "radial-gradient(ellipse, rgba(255, 68, 56, 0.35) 0%, rgba(255, 100, 60, 0.1) 30%, transparent 65%)",
            display: "flex",
          }}
        />

        {/* Mascot logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={logoBase64}
          alt="WikiClaw mascot"
          width={200}
          height={200}
          style={{ marginBottom: 28 }}
        />

        {/* Pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 20px",
            border: "1px solid #3a2a35",
            background: "rgba(28, 20, 36, 0.6)",
            borderRadius: 9999,
            color: "#ff9a85",
            fontSize: 18,
            fontWeight: 500,
            textTransform: "uppercase",
            letterSpacing: 2,
            marginBottom: 20,
          }}
        >
          Encyclopedia for OpenClaw
        </div>

        {/* Title */}
        <div
          style={{
            fontSize: 104,
            fontWeight: 700,
            color: "#ffffff",
            letterSpacing: -2,
            display: "flex",
            lineHeight: 1,
          }}
        >
          <span>Wiki</span>
          <span
            style={{
              background: "linear-gradient(135deg, #ff7849 0%, #ff4438 100%)",
              backgroundClip: "text",
              color: "transparent",
              display: "flex",
            }}
          >
            Claw
          </span>
        </div>

        {/* Description */}
        <div
          style={{
            marginTop: 20,
            fontSize: 24,
            color: "#a5a5b8",
            maxWidth: 900,
            textAlign: "center",
            display: "flex",
          }}
        >
          199 production-ready agents · 5,400+ skills · The free encyclopedia for OpenClaw
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}

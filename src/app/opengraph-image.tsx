import { ImageResponse } from "next/og";

export const alt = "GRUPO SHEBA-CHUQUI SAC — Ingeniería, electricidad y estructuras metálicas";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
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
          background: "#183B55",
          color: "#fff",
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.05) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, letterSpacing: 6, color: "#00D5D9", fontWeight: 700 }}>
          GRUPO SHEBA-CHUQUI SAC
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.1 }}>
            Ingeniería, electricidad y estructuras metálicas
          </div>
          <div style={{ marginTop: 24, fontSize: 30, color: "rgba(255,255,255,0.75)" }}>Chiclayo, Lambayeque · Perú</div>
        </div>
      </div>
    ),
    size,
  );
}

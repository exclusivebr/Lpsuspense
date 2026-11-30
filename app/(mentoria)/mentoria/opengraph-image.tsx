import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Mentoria Marcha no Tráfego — 60 dias de acompanhamento em grupo";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), "public/mentoria/logo.png"));
  const logoSrc = `data:image/png;base64,${logo.toString("base64")}`;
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
          background: "radial-gradient(circle at 85% 15%, rgba(0,141,255,0.35), transparent 45%), radial-gradient(circle at 10% 100%, rgba(0,220,232,0.22), transparent 45%), #05090D",
          color: "#F5F7FA",
          fontFamily: "sans-serif",
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={logoSrc} width={237} height={116} alt="" />
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#A6B1BB", marginBottom: 18 }}>MENTORIA EM GRUPO · 60 DIAS DE ACOMPANHAMENTO</div>
          <div style={{ fontSize: 74, fontWeight: 800, lineHeight: 1.05, display: "flex", flexWrap: "wrap" }}>
            <span>ELEVE O SEU NÍVEL NO&nbsp;</span>
            <span style={{ color: "#00DCE8" }}>TRÁFEGO PAGO.</span>
          </div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 24, color: "#F5F7FA" }}>
          {["60 dias de acompanhamento", "Networking vitalício", "Comunidade vitalícia"].map((t) => (
            <div key={t} style={{ display: "flex", padding: "12px 22px", borderRadius: 999, border: "1px solid rgba(0,220,232,0.45)", background: "rgba(0,220,232,0.08)" }}>
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}

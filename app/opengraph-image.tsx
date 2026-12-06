import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { highlights, profile } from "@/data/profile";

// Link-preview thumbnail shown when the site is shared (WhatsApp, LinkedIn, Facebook, X...).
export const alt = `${profile.name} - AI Systems Researcher`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OpengraphImage() {
  const photo = await readFile(join(process.cwd(), "public", profile.photo));
  const photoSrc = `data:image/png;base64,${photo.toString("base64")}`;
  const stats = highlights.slice(0, 3);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: "linear-gradient(120deg, #364fc7 0%, #1c6fb0 50%, #0b7285 100%)",
          color: "white",
          fontFamily: "sans-serif",
          padding: "64px 72px",
        }}
      >
        {/* soft decorative glows */}
        <div
          style={{
            position: "absolute",
            top: -140,
            right: -100,
            width: 420,
            height: 420,
            borderRadius: 9999,
            background: "rgba(255,255,255,0.12)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -180,
            left: 380,
            width: 380,
            height: 380,
            borderRadius: 9999,
            background: "rgba(255,192,120,0.22)",
          }}
        />

        <div style={{ display: "flex", flexDirection: "column", flex: 1, paddingRight: 48 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              alignSelf: "flex-start",
              gap: 10,
              padding: "8px 18px",
              borderRadius: 9999,
              background: "rgba(255,255,255,0.16)",
              fontSize: 20,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            <div style={{ width: 10, height: 10, borderRadius: 9999, background: "#63e6be" }} />
            Open to PhD & research collaborations
          </div>

          <div style={{ display: "flex", marginTop: 24, fontSize: 68, fontWeight: 800, letterSpacing: -2, lineHeight: 1 }}>
            {profile.name}
          </div>
          <div style={{ display: "flex", marginTop: 20, fontSize: 32, lineHeight: 1.3, color: "rgba(255,255,255,0.92)" }}>
            AI Systems Researcher
          </div>
          <div style={{ display: "flex", marginTop: 14, gap: 12 }}>
            {["RAG & LLMs", "Data Science", "Software Architecture"].map((tag) => (
              <div
                key={tag}
                style={{
                  display: "flex",
                  padding: "6px 16px",
                  borderRadius: 9999,
                  border: "2px solid rgba(255,255,255,0.45)",
                  fontSize: 22,
                }}
              >
                {tag}
              </div>
            ))}
          </div>

          <div style={{ display: "flex", marginTop: "auto", gap: 16 }}>
            {stats.map((stat) => (
              <div
                key={stat.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  padding: "14px 22px",
                  borderRadius: 18,
                  background: "rgba(255,255,255,0.14)",
                }}
              >
                <div style={{ display: "flex", fontSize: 38, fontWeight: 800 }}>{stat.value}</div>
                <div style={{ display: "flex", fontSize: 18, color: "rgba(255,255,255,0.85)" }}>{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
          <div
            style={{
              display: "flex",
              padding: 10,
              borderRadius: 32,
              background: "rgba(255,255,255,0.22)",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={photoSrc}
              width={300}
              height={378}
              alt=""
              style={{ borderRadius: 24, objectFit: "cover", objectPosition: "top" }}
            />
          </div>
          <div style={{ display: "flex", marginTop: 18, fontSize: 22, color: "rgba(255,255,255,0.9)" }}>
            {profile.location}
          </div>
        </div>
      </div>
    ),
    size,
  );
}

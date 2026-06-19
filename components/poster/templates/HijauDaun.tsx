import type { PosterContent } from "@/lib/poster-types";
import { W, H, tint } from "./shared";

export function HijauDaunPoster({ data }: { data: PosterContent }) {
  const { title, subtitle, points, date, time, location, organizer, cta, logo, accent } =
    data;

  return (
    <div
      style={{
        width: W,
        height: H,
        background: tint(accent, 92),
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#1a201a",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Organic leaf shapes */}
      <div
        style={{
          position: "absolute",
          top: -160,
          right: -120,
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: accent,
          opacity: 0.08,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 60,
          right: 40,
          width: 120,
          height: 120,
          borderRadius: "50%",
          background: accent,
          opacity: 0.14,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -180,
          left: -160,
          width: 440,
          height: 440,
          borderRadius: "50%",
          background: accent,
          opacity: 0.06,
        }}
      />

      <div
        style={{
          padding: "64px 56px",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "8px 16px",
              border: `1.5px solid ${accent}`,
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 700,
              letterSpacing: "0.14em",
              color: accent,
              background: tint(accent, 95),
            }}
          >
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: accent }} />
            AKSI DESA
          </div>
          {logo && (
            <img
              src={logo}
              alt="Logo"
              style={{
                height: 60,
                width: 60,
                borderRadius: "50%",
                objectFit: "cover",
                border: `2px solid ${accent}`,
              }}
            />
          )}
        </div>

        {/* Title */}
        <div style={{ marginTop: 72 }}>
          <h1
            style={{
              fontSize: title.length > 30 ? 64 : 76,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.03em",
              margin: 0,
              color: "#1a201a",
              textWrap: "balance" as const,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                marginTop: 24,
                fontSize: 20,
                lineHeight: 1.45,
                color: "#525a4f",
                fontWeight: 400,
                maxWidth: 620,
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Points list */}
        <div style={{ marginTop: 40, flex: 1 }}>
          {points.filter((p) => p.trim()).map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                padding: "10px 0",
                borderBottom: i < points.filter((p) => p.trim()).length - 1 ? `1px solid ${tint(accent, 70)}` : "none",
              }}
            >
              <span
                style={{
                  width: 24,
                  height: 24,
                  borderRadius: "50%",
                  background: accent,
                  color: "#fff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 12,
                  fontWeight: 700,
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {i + 1}
              </span>
              <span style={{ fontSize: 18, fontWeight: 500, lineHeight: 1.5, color: "#1a201a" }}>
                {p}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom card */}
        <div
          style={{
            background: "#fff",
            borderRadius: 24,
            padding: "26px 32px",
            boxShadow: `0 16px 40px ${accent}18`,
            border: `1px solid ${accent}22`,
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <Info label="Tanggal" value={date} accent={accent} />
            <Info label="Waktu" value={time} accent={accent} />
            <Info label="Lokasi" value={location} accent={accent} />
            <Info label="Penyelenggara" value={organizer} accent={accent} />
          </div>
          {cta && (
            <div
              style={{
                marginTop: 22,
                paddingTop: 18,
                borderTop: `1px solid ${tint(accent, 80)}`,
                display: "flex",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 8,
                  background: accent,
                  color: "#fff",
                  padding: "12px 28px",
                  borderRadius: 9999,
                  fontSize: 18,
                  fontWeight: 700,
                  letterSpacing: "0.02em",
                }}
              >
                {cta}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Info({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.14em",
          color: accent,
          marginBottom: 4,
        }}
      >
        {label.toUpperCase()}
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3, color: "#1a201a" }}>{value}</div>
    </div>
  );
}

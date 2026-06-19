import type { PosterContent } from "@/lib/poster-types";
import { W, H, shade, tint } from "./shared";

export function KuningCeriaPoster({ data }: { data: PosterContent }) {
  const { title, subtitle, points, date, time, location, organizer, cta, logo, accent } =
    data;

  const validPoints = points.filter((p) => p.trim());

  return (
    <div
      style={{
        width: W,
        height: H,
        background: `linear-gradient(180deg, ${tint(accent, 92)} 0%, #fff 60%)`,
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#1f2937",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Big sun shape */}
      <div
        style={{
          position: "absolute",
          top: -160,
          left: -100,
          width: 380,
          height: 380,
          borderRadius: "50%",
          background: accent,
          opacity: 0.25,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: -80,
          left: -20,
          width: 220,
          height: 220,
          borderRadius: "50%",
          background: accent,
          opacity: 0.4,
        }}
      />

      {/* Decorative dots scattered */}
      {[
        { top: 60, right: 80, size: 10 },
        { top: 140, right: 200, size: 6 },
        { top: 200, right: 60, size: 14 },
        { bottom: 280, left: 70, size: 8 },
        { bottom: 200, left: 200, size: 12 },
      ].map((d, i) => (
        <div
          key={i}
          style={{
            position: "absolute",
            ...d,
            width: d.size,
            height: d.size,
            borderRadius: "50%",
            background: accent,
            opacity: 0.6,
          }}
        />
      ))}

      <div
        style={{
          padding: "70px 56px",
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
              gap: 8,
              fontSize: 28,
            }}
          >
            <span>📚</span>
            <span
              style={{
                fontSize: 12,
                fontWeight: 800,
                letterSpacing: "0.14em",
                color: shade(accent, -30),
              }}
            >
              EDUKASI ANAK
            </span>
          </div>
          {logo && (
            <img
              src={logo}
              alt="Logo"
              style={{
                height: 60,
                width: 60,
                borderRadius: 14,
                background: "#fff",
                padding: 5,
                objectFit: "cover",
                boxShadow: "0 4px 14px rgba(0,0,0,0.08)",
              }}
            />
          )}
        </div>

        {/* Title */}
        <div style={{ marginTop: 80 }}>
          <h1
            style={{
              fontSize: title.length > 28 ? 70 : 84,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.035em",
              margin: 0,
              color: "#1f2937",
              textWrap: "balance" as const,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                marginTop: 22,
                fontSize: 19,
                lineHeight: 1.5,
                color: "#525252",
                fontWeight: 500,
                maxWidth: 620,
                margin: "22px 0 0",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Points list with star bullets */}
        <div style={{ marginTop: 36, flex: 1 }}>
          {validPoints.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                marginBottom: 14,
                fontSize: 18,
                fontWeight: 500,
                color: "#1f2937",
              }}
            >
              <span style={{ fontSize: 20, flexShrink: 0, marginTop: -2 }}>⭐</span>
              <span style={{ lineHeight: 1.5 }}>{p}</span>
            </div>
          ))}
        </div>

        {/* Bottom: bold info */}
        <div
          style={{
            background: "#1f2937",
            color: "#fff",
            borderRadius: 18,
            padding: "26px 32px",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 18 }}>
            <BlackInfo label="Tanggal" value={date} accent={accent} />
            <BlackInfo label="Waktu" value={time} accent={accent} />
            <BlackInfo label="Lokasi" value={location} accent={accent} />
            <BlackInfo label="Info" value={organizer} accent={accent} />
          </div>
          {cta && (
            <div
              style={{
                paddingTop: 16,
                borderTop: "1px solid rgba(255,255,255,0.15)",
                display: "flex",
                justifyContent: "center",
              }}
            >
              <span
                style={{
                  background: accent,
                  color: "#1f2937",
                  padding: "12px 30px",
                  borderRadius: 9999,
                  fontSize: 17,
                  fontWeight: 800,
                  letterSpacing: "0.04em",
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

function BlackInfo({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.16em",
          color: accent,
          marginBottom: 4,
        }}
      >
        {label.toUpperCase()}
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3, color: "#fff" }}>{value}</div>
    </div>
  );
}

import type { PosterContent } from "@/lib/poster-types";
import { W, H, shade, tint } from "./shared";

export function EarthTonePoster({ data }: { data: PosterContent }) {
  const { title, subtitle, points, date, time, location, organizer, cta, logo, accent } =
    data;

  const validPoints = points.filter((p) => p.trim());

  return (
    <div
      style={{
        width: W,
        height: H,
        background: "#fef3c7",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#451a03",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Vintage texture: soft top arc + bottom band */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: 120,
          background: `linear-gradient(180deg, ${tint(accent, 70)}, transparent)`,
          opacity: 0.5,
        }}
      />

      {/* Decorative side ornaments */}
      <div
        style={{
          position: "absolute",
          top: 80,
          left: 40,
          fontSize: 50,
          color: accent,
          opacity: 0.18,
        }}
      >
        ❋
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 200,
          right: 50,
          fontSize: 70,
          color: accent,
          opacity: 0.15,
        }}
      >
        ❋
      </div>

      <div
        style={{
          padding: "70px 60px",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header with double-line above + below eyebrow */}
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          {logo && (
            <img
              src={logo}
              alt="Logo"
              style={{
                height: 64,
                width: 64,
                borderRadius: "50%",
                objectFit: "cover",
                border: `3px solid ${accent}`,
                margin: "0 auto 16px",
              }}
            />
          )}
          <div
            style={{
              display: "inline-block",
              padding: "8px 22px",
              borderTop: `2px solid ${accent}`,
              borderBottom: `2px solid ${accent}`,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.22em",
              color: accent,
            }}
          >
            UNDANGAN UNTUK WARGA
          </div>
        </div>

        {/* Title — centered, classic */}
        <div style={{ textAlign: "center" }}>
          <h1
            style={{
              fontSize: title.length > 28 ? 64 : 76,
              fontWeight: 800,
              lineHeight: 1.0,
              letterSpacing: "-0.025em",
              margin: 0,
              color: shade(accent, -50),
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
                color: shade(accent, -20),
                fontWeight: 400,
                maxWidth: 600,
                margin: "22px auto 0",
                fontStyle: "italic",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Decorative divider */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: 12,
            marginTop: 32,
            color: accent,
            opacity: 0.6,
          }}
        >
          <span style={{ width: 60, height: 1, background: accent }} />
          <span style={{ fontSize: 20 }}>✦</span>
          <span style={{ width: 60, height: 1, background: accent }} />
        </div>

        {/* Points */}
        <div style={{ marginTop: 32, flex: 1 }}>
          {validPoints.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                padding: "10px 0",
                fontSize: 17,
                fontWeight: 500,
                lineHeight: 1.5,
                color: "#451a03",
              }}
            >
              <span style={{ color: accent, flexShrink: 0, fontSize: 20, marginTop: -2 }}>
                ❖
              </span>
              <span>{p}</span>
            </div>
          ))}
        </div>

        {/* Bottom info — vintage style */}
        <div
          style={{
            borderTop: `2px solid ${accent}`,
            borderBottom: `1px solid ${tint(accent, 70)}`,
            padding: "20px 0",
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 14,
          }}
        >
          <ClassicInfo label="Tanggal" value={date} accent={accent} />
          <ClassicInfo label="Waktu" value={time} accent={accent} />
          <ClassicInfo label="Lokasi" value={location} accent={accent} />
          <ClassicInfo label="Penyelenggara" value={organizer} accent={accent} />
        </div>

        {cta && (
          <div style={{ textAlign: "center", marginTop: 22 }}>
            <span
              style={{
                display: "inline-block",
                padding: "12px 30px",
                background: accent,
                color: "#fef3c7",
                borderRadius: 6,
                fontSize: 17,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              {cta}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function ClassicInfo({ label, value, accent }: { label: string; value: string; accent: string }) {
  return (
    <div>
      <div
        style={{
          fontSize: 10,
          fontWeight: 700,
          letterSpacing: "0.18em",
          color: accent,
          marginBottom: 4,
        }}
      >
        {label.toUpperCase()}
      </div>
      <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3, color: "#451a03" }}>
        {value}
      </div>
    </div>
  );
}

import type { PosterContent } from "@/lib/poster-types";
import { W, H, shade, tint } from "./shared";

export function BiruSehatPoster({ data }: { data: PosterContent }) {
  const { title, subtitle, points, date, time, location, organizer, cta, logo, accent } =
    data;

  const validPoints = points.filter((p) => p.trim());

  return (
    <div
      style={{
        width: W,
        height: H,
        background: "#ffffff",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0f172a",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top accent band with gradient */}
      <div
        style={{
          position: "relative",
          height: 220,
          background: `linear-gradient(135deg, ${accent}, ${shade(accent, -25)})`,
          padding: "48px 56px",
          color: "#fff",
        }}
      >
        {/* Decorative cross pattern */}
        <div
          style={{
            position: "absolute",
            top: 30,
            right: 30,
            width: 80,
            height: 80,
            opacity: 0.18,
          }}
        >
          <div
            style={{
              position: "absolute",
              left: 32,
              top: 0,
              width: 16,
              height: 80,
              background: "#fff",
              borderRadius: 4,
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 0,
              top: 32,
              width: 80,
              height: 16,
              background: "#fff",
              borderRadius: 4,
            }}
          />
        </div>

        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            background: "rgba(255,255,255,0.15)",
            border: "1.5px solid rgba(255,255,255,0.35)",
            borderRadius: 9999,
            fontSize: 12,
            fontWeight: 700,
            letterSpacing: "0.14em",
            backdropFilter: "blur(4px)",
          }}
        >
          PENYULUHAN KESEHATAN
        </div>

        {logo && (
          <img
            src={logo}
            alt="Logo"
            style={{
              position: "absolute",
              top: 40,
              right: 56,
              height: 64,
              width: 64,
              borderRadius: 12,
              background: "#fff",
              padding: 6,
              objectFit: "cover",
            }}
          />
        )}

        <h1
          style={{
            marginTop: 24,
            fontSize: title.length > 28 ? 56 : 64,
            fontWeight: 800,
            lineHeight: 1.0,
            letterSpacing: "-0.03em",
            textWrap: "balance" as const,
          }}
        >
          {title}
        </h1>
      </div>

      <div style={{ padding: "40px 56px", flex: 1, display: "flex", flexDirection: "column" }}>
        {subtitle && (
          <p
            style={{
              fontSize: 19,
              lineHeight: 1.5,
              color: "#475569",
              margin: 0,
              marginBottom: 28,
              maxWidth: 620,
            }}
          >
            {subtitle}
          </p>
        )}

        {/* Points */}
        <div style={{ flex: 1 }}>
          {validPoints.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                background: tint(accent, 96),
                padding: "14px 18px",
                borderRadius: 12,
                marginBottom: 10,
                borderLeft: `4px solid ${accent}`,
              }}
            >
              <span
                style={{
                  width: 22,
                  height: 22,
                  background: accent,
                  color: "#fff",
                  borderRadius: "50%",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: 11,
                  fontWeight: 800,
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {i + 1}
              </span>
              <span style={{ fontSize: 17, fontWeight: 500, lineHeight: 1.45, color: "#0f172a" }}>
                {p}
              </span>
            </div>
          ))}
        </div>

        {/* Bottom info grid */}
        <div
          style={{
            marginTop: 30,
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 18,
          }}
        >
          <Info icon="📅" label="Tanggal" value={date} accent={accent} />
          <Info icon="🕒" label="Waktu" value={time} accent={accent} />
          <Info icon="📍" label="Lokasi" value={location} accent={accent} />
          <Info icon="👥" label="Penyelenggara" value={organizer} accent={accent} />
        </div>

        {cta && (
          <div
            style={{
              marginTop: 24,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              padding: "16px 24px",
              background: accent,
              borderRadius: 12,
              color: "#fff",
            }}
          >
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.02em" }}>{cta}</span>
            <span style={{ fontSize: 13, fontWeight: 600, opacity: 0.85 }}>
              GRATIS · TERBUKA UMUM
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function Info({ icon, label, value, accent }: { icon: string; label: string; value: string; accent: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      <span style={{ fontSize: 24, flexShrink: 0 }}>{icon}</span>
      <div>
        <div
          style={{
            fontSize: 10,
            fontWeight: 700,
            letterSpacing: "0.14em",
            color: accent,
            marginBottom: 2,
          }}
        >
          {label.toUpperCase()}
        </div>
        <div style={{ fontSize: 15, fontWeight: 600, lineHeight: 1.3 }}>{value}</div>
      </div>
    </div>
  );
}

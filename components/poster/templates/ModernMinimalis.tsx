import type { PosterContent } from "@/lib/poster-types";
import { W, H } from "./shared";

export function ModernMinimalisPoster({ data }: { data: PosterContent }) {
  const { title, subtitle, points, date, time, location, organizer, cta, logo, accent } =
    data;

  const validPoints = points.filter((p) => p.trim());

  return (
    <div
      style={{
        width: W,
        height: H,
        background: "#fafafa",
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#0f172a",
        position: "relative",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <div
        style={{
          padding: "78px 64px 68px",
          height: "100%",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Header */}
        <div
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}
        >
          <div style={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.2em", color: accent }}>
            EVENT
          </div>
          {logo && (
            <img
              src={logo}
              alt="Logo"
              style={{
                height: 50,
                width: 50,
                borderRadius: 8,
                objectFit: "cover",
              }}
            />
          )}
        </div>

        {/* Tiny accent bar */}
        <div
          style={{
            marginTop: 30,
            height: 3,
            width: 56,
            background: accent,
          }}
        />

        {/* Title — large mono */}
        <h1
          style={{
            marginTop: 32,
            fontSize: title.length > 28 ? 78 : 92,
            fontWeight: 800,
            lineHeight: 0.95,
            letterSpacing: "-0.04em",
            margin: "32px 0 0",
            color: "#0f172a",
            textWrap: "balance" as const,
          }}
        >
          {title}
        </h1>

        {subtitle && (
          <p
            style={{
              marginTop: 28,
              fontSize: 20,
              lineHeight: 1.5,
              color: "#475569",
              fontWeight: 400,
              maxWidth: 600,
            }}
          >
            {subtitle}
          </p>
        )}

        {/* Points — bare dash list */}
        <div style={{ marginTop: 44, flex: 1 }}>
          {validPoints.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                padding: "10px 0",
                borderBottom: i < validPoints.length - 1 ? `1px solid #e2e8f0` : "none",
                fontSize: 17,
                fontWeight: 500,
                color: "#0f172a",
                lineHeight: 1.5,
              }}
            >
              <span
                style={{
                  fontFamily: "ui-monospace, 'JetBrains Mono', monospace",
                  fontSize: 13,
                  color: accent,
                  fontWeight: 700,
                  marginTop: 4,
                  flexShrink: 0,
                  width: 24,
                }}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{p}</span>
            </div>
          ))}
        </div>

        {/* Bottom: mono-style labels */}
        <div
          style={{
            marginTop: 36,
            borderTop: "2px solid #0f172a",
            paddingTop: 24,
            display: "grid",
            gridTemplateColumns: "auto 1fr",
            columnGap: 32,
            rowGap: 12,
          }}
        >
          <MonoLabel label="Tanggal" />
          <MonoValue value={date} />

          <MonoLabel label="Waktu" />
          <MonoValue value={time} />

          <MonoLabel label="Lokasi" />
          <MonoValue value={location} />

          <MonoLabel label="Info" />
          <MonoValue value={organizer} />
        </div>

        {cta && (
          <div
            style={{
              marginTop: 32,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <span style={{ fontSize: 13, color: "#64748b", letterSpacing: "0.04em" }}>
              {organizer}
            </span>
            <span
              style={{
                background: "#0f172a",
                color: "#fafafa",
                padding: "14px 26px",
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: "0.04em",
              }}
            >
              {cta} →
            </span>
          </div>
        )}
      </div>
    </div>
  );
}

function MonoLabel({ label }: { label: string }) {
  return (
    <div
      style={{
        fontFamily: "ui-monospace, 'JetBrains Mono', monospace",
        fontSize: 11,
        fontWeight: 700,
        letterSpacing: "0.18em",
        color: "#64748b",
        textTransform: "uppercase",
        paddingTop: 4,
      }}
    >
      {label}
    </div>
  );
}

function MonoValue({ value }: { value: string }) {
  return (
    <div style={{ fontSize: 17, fontWeight: 600, lineHeight: 1.3, color: "#0f172a" }}>{value}</div>
  );
}

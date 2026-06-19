import type { PosterContent } from "@/lib/poster-types";
import { W, H, shade, tint } from "./shared";

export function OrangeUmkmPoster({ data }: { data: PosterContent }) {
  const { title, subtitle, points, date, time, location, organizer, cta, logo, accent } =
    data;

  const validPoints = points.filter((p) => p.trim());

  return (
    <div
      style={{
        width: W,
        height: H,
        background: `linear-gradient(135deg, ${accent} 0%, ${shade(accent, -25)} 100%)`,
        fontFamily: "Inter, system-ui, sans-serif",
        color: "#fff",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Sparkle pattern */}
      <div
        style={{
          position: "absolute",
          inset: 60,
          opacity: 0.08,
          backgroundImage:
            "radial-gradient(circle at 20% 20%, #fff 2px, transparent 3px), radial-gradient(circle at 80% 30%, #fff 2px, transparent 3px), radial-gradient(circle at 30% 70%, #fff 2px, transparent 3px), radial-gradient(circle at 70% 80%, #fff 2px, transparent 3px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Decorative shape */}
      <div
        style={{
          position: "absolute",
          top: -100,
          right: -100,
          width: 320,
          height: 320,
          borderRadius: "50%",
          background: "#fff",
          opacity: 0.06,
        }}
      />

      <div
        style={{
          padding: "60px 56px",
          height: "100%",
          position: "relative",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top: badge + logo */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 20px",
              background: "rgba(255,255,255,0.18)",
              border: "1.5px solid rgba(255,255,255,0.4)",
              borderRadius: 9999,
              fontSize: 12,
              fontWeight: 800,
              letterSpacing: "0.16em",
              backdropFilter: "blur(4px)",
            }}
          >
            <span>🎉</span> BAZAR UMKM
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
                padding: 6,
                objectFit: "cover",
              }}
            />
          )}
        </div>

        {/* Title — large italic */}
        <div style={{ marginTop: 56 }}>
          <div
            style={{
              fontSize: 20,
              fontWeight: 600,
              opacity: 0.85,
              marginBottom: 8,
              letterSpacing: "0.03em",
            }}
          >
            Hadir di
          </div>
          <h1
            style={{
              fontSize: title.length > 28 ? 76 : 90,
              fontWeight: 800,
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              margin: 0,
              fontStyle: "italic",
              textWrap: "balance" as const,
            }}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              style={{
                marginTop: 24,
                fontSize: 19,
                lineHeight: 1.5,
                opacity: 0.95,
                fontWeight: 400,
                maxWidth: 620,
                margin: "24px 0 0",
              }}
            >
              {subtitle}
            </p>
          )}
        </div>

        {/* Points */}
        <div
          style={{
            marginTop: 36,
            background: "rgba(255,255,255,0.1)",
            border: "1px solid rgba(255,255,255,0.2)",
            borderRadius: 18,
            padding: "22px 26px",
            backdropFilter: "blur(8px)",
            flex: 1,
          }}
        >
          <div
            style={{
              fontSize: 11,
              fontWeight: 700,
              letterSpacing: "0.18em",
              marginBottom: 14,
              opacity: 0.85,
            }}
          >
            HIGHLIGHTS
          </div>
          {validPoints.map((p, i) => (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 12,
                padding: "8px 0",
                fontSize: 17,
                fontWeight: 500,
                lineHeight: 1.45,
              }}
            >
              <span style={{ color: "#fff", flexShrink: 0, marginTop: -2, fontSize: 22 }}>•</span>
              <span>{p}</span>
            </div>
          ))}
        </div>

        {/* White info card */}
        <div
          style={{
            marginTop: 24,
            background: "#fff",
            color: "#1f2937",
            borderRadius: 18,
            padding: "24px 28px",
          }}
        >
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14 }}>
            <WhiteInfo icon="📅" value={date} accent={accent} />
            <WhiteInfo icon="🕒" value={time} accent={accent} />
            <WhiteInfo icon="📍" value={location} accent={accent} />
            <WhiteInfo icon="📞" value={organizer} accent={accent} />
          </div>
          {cta && (
            <div
              style={{
                marginTop: 18,
                paddingTop: 16,
                borderTop: `1px solid ${tint(accent, 80)}`,
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span style={{ fontSize: 13, color: "#6b7280" }}>Open for everyone</span>
              <span
                style={{
                  background: accent,
                  color: "#fff",
                  padding: "10px 22px",
                  borderRadius: 9999,
                  fontSize: 16,
                  fontWeight: 800,
                  letterSpacing: "0.03em",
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

function WhiteInfo({ icon, value, accent }: { icon: string; value: string; accent: string }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
      <span
        style={{
          width: 34,
          height: 34,
          borderRadius: 10,
          background: tint(accent, 88),
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 16,
          flexShrink: 0,
        }}
      >
        {icon}
      </span>
      <span style={{ fontSize: 14, fontWeight: 600, lineHeight: 1.3 }}>{value}</span>
    </div>
  );
}

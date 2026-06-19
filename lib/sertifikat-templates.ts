import type {
  ElementKey,
  ElementStyle,
  SertifikatTemplateId,
} from "./sertifikat-types";

/**
 * Template default style for an element. User-edited values in
 * `setup.elements` override these.
 */
export type TemplateDefaults = Record<ElementKey, ElementStyle>;

const base = (overrides: Partial<ElementStyle> = {}): ElementStyle => ({
  x: 50,
  y: 50,
  fontSize: 14,
  fontFamily: "poppins",
  fontWeight: "regular",
  color: "#1a1f1a",
  align: "center",
  italic: false,
  visible: true,
  ...overrides,
});

// ─── Klasik — serif, ornate ──────────────────────────────────────
const KLASIK: TemplateDefaults = {
  logo: base({ x: 50, y: 8, visible: true }),
  organization: base({ x: 50, y: 14, fontSize: 11, fontWeight: "bold", color: "#736452", italic: false }),
  heading: base({ x: 50, y: 22, fontSize: 48, fontFamily: "playfair", fontWeight: "bold", color: "#7c5a1e" }),
  subheading: base({ x: 50, y: 30, fontSize: 13, fontWeight: "bold", color: "#736452" }),
  intro: base({ x: 50, y: 38, fontSize: 14, fontFamily: "playfair", italic: true, color: "#4a4537" }),
  nama: base({ x: 50, y: 48, fontSize: 44, fontFamily: "playfair", fontWeight: "bold", color: "#1a1f1a" }),
  narasi: base({ x: 50, y: 60, fontSize: 11, color: "#4a4537" }),
  eventName: base({ x: 50, y: 68, fontSize: 14, fontWeight: "bold", color: "#7c5a1e" }),
  eventDate: base({ x: 50, y: 72, fontSize: 10, color: "#736452" }),
  eventLocation: base({ x: 50, y: 76, fontSize: 10, color: "#736452" }),
  penutup: base({ x: 50, y: 80, fontSize: 10, italic: true, color: "#736452" }),
  issuingInfo: base({ x: 16, y: 88, align: "left", fontSize: 10, color: "#4a4537" }),
  sig1Name: base({ x: 70, y: 88, fontSize: 12, fontWeight: "bold", color: "#1a1f1a" }),
  sig1Role: base({ x: 70, y: 91.5, fontSize: 9, color: "#736452" }),
  sig2Name: base({ x: 70, y: 88, fontSize: 12, fontWeight: "bold", color: "#1a1f1a", visible: false }),
  sig2Role: base({ x: 70, y: 91.5, fontSize: 9, color: "#736452", visible: false }),
};

// ─── Modern — sans, accent band ──────────────────────────────────
const MODERN: TemplateDefaults = {
  logo: base({ x: 88, y: 6, visible: true }),
  organization: base({ x: 8, y: 6, fontSize: 10, fontWeight: "bold", align: "left", color: "#1a1f1a" }),
  heading: base({ x: 50, y: 22, fontSize: 32, fontWeight: "bold", color: "#2d5016", italic: false }),
  subheading: base({ x: 50, y: 28, fontSize: 11, color: "#6b6b5f" }),
  intro: base({ x: 50, y: 38, fontSize: 13, color: "#6b6b5f" }),
  nama: base({ x: 50, y: 50, fontSize: 46, fontFamily: "playfair", fontWeight: "bold", color: "#1a1f1a" }),
  narasi: base({ x: 50, y: 62, fontSize: 12, color: "#4a4a40" }),
  eventName: base({ x: 50, y: 70, fontSize: 15, fontWeight: "bold", color: "#1a1f1a" }),
  eventDate: base({ x: 50, y: 74, fontSize: 11, color: "#6b6b5f" }),
  eventLocation: base({ x: 50, y: 78, fontSize: 11, color: "#6b6b5f" }),
  penutup: base({ x: 50, y: 82, fontSize: 10, italic: true, color: "#6b6b5f" }),
  issuingInfo: base({ x: 12, y: 92, align: "left", fontSize: 10, color: "#4a4a40" }),
  sig1Name: base({ x: 76, y: 90, fontSize: 12, fontWeight: "bold", color: "#1a1f1a" }),
  sig1Role: base({ x: 76, y: 93.5, fontSize: 9, color: "#6b6b5f" }),
  sig2Name: base({ x: 76, y: 90, fontSize: 12, fontWeight: "bold", color: "#1a1f1a", visible: false }),
  sig2Role: base({ x: 76, y: 93.5, fontSize: 9, color: "#6b6b5f", visible: false }),
};

// ─── Elegan — typography-driven, minimal ────────────────────────
const ELEGAN: TemplateDefaults = {
  logo: base({ x: 90, y: 8, visible: true }),
  organization: base({ x: 10, y: 8, fontSize: 10, fontWeight: "bold", align: "left", color: "#475569" }),
  heading: base({ x: 10, y: 20, fontSize: 11, fontWeight: "bold", align: "left", color: "#1e293b" }),
  subheading: base({ x: 10, y: 23.5, fontSize: 9, align: "left", italic: true, color: "#64748b" }),
  intro: base({ x: 10, y: 38, fontSize: 11, align: "left", color: "#64748b" }),
  nama: base({ x: 10, y: 48, fontSize: 48, fontFamily: "playfair", fontWeight: "bold", align: "left", color: "#0f172a" }),
  narasi: base({ x: 10, y: 64, fontSize: 11, align: "left", color: "#475569" }),
  eventName: base({ x: 10, y: 74, fontSize: 14, fontWeight: "bold", align: "left", color: "#0f172a" }),
  eventDate: base({ x: 10, y: 78, fontSize: 10, align: "left", color: "#64748b" }),
  eventLocation: base({ x: 10, y: 81, fontSize: 10, align: "left", color: "#64748b" }),
  penutup: base({ x: 10, y: 85, fontSize: 10, italic: true, align: "left", color: "#64748b" }),
  issuingInfo: base({ x: 10, y: 92, fontSize: 10, align: "left", color: "#475569" }),
  sig1Name: base({ x: 78, y: 90, fontSize: 12, fontWeight: "bold", color: "#0f172a" }),
  sig1Role: base({ x: 78, y: 93.5, fontSize: 9, color: "#64748b" }),
  sig2Name: base({ x: 78, y: 90, fontSize: 12, fontWeight: "bold", color: "#0f172a", visible: false }),
  sig2Role: base({ x: 78, y: 93.5, fontSize: 9, color: "#64748b", visible: false }),
};

// ─── Ceria — vivid, bright ───────────────────────────────────────
const CERIA: TemplateDefaults = {
  logo: base({ x: 50, y: 9, visible: true }),
  organization: base({ x: 50, y: 15, fontSize: 10, fontWeight: "bold", color: "#fff" }),
  heading: base({ x: 50, y: 24, fontSize: 36, fontWeight: "bold", color: "#fff", fontFamily: "great-vibes" }),
  subheading: base({ x: 50, y: 31, fontSize: 12, fontWeight: "bold", color: "#fff" }),
  intro: base({ x: 50, y: 40, fontSize: 13, color: "#1e3a8a" }),
  nama: base({ x: 50, y: 50, fontSize: 48, fontFamily: "playfair", fontWeight: "bold", color: "#1e3a8a" }),
  narasi: base({ x: 50, y: 62, fontSize: 11, color: "#1e3a8a" }),
  eventName: base({ x: 50, y: 70, fontSize: 14, fontWeight: "bold", color: "#1d4ed8" }),
  eventDate: base({ x: 50, y: 74, fontSize: 10, color: "#3b82f6" }),
  eventLocation: base({ x: 50, y: 77.5, fontSize: 10, color: "#3b82f6" }),
  penutup: base({ x: 50, y: 81, fontSize: 10, italic: true, color: "#3b82f6" }),
  issuingInfo: base({ x: 14, y: 91, fontSize: 10, align: "left", color: "#1e3a8a" }),
  sig1Name: base({ x: 74, y: 89, fontSize: 12, fontWeight: "bold", color: "#1e3a8a" }),
  sig1Role: base({ x: 74, y: 92.5, fontSize: 9, color: "#3b82f6" }),
  sig2Name: base({ x: 74, y: 89, fontSize: 12, fontWeight: "bold", color: "#1e3a8a", visible: false }),
  sig2Role: base({ x: 74, y: 92.5, fontSize: 9, color: "#3b82f6", visible: false }),
};

// ─── Registry ────────────────────────────────────────────────────
export const TEMPLATE_DEFAULTS: Record<
  Exclude<SertifikatTemplateId, "custom">,
  TemplateDefaults
> = {
  klasik: KLASIK,
  modern: MODERN,
  elegan: ELEGAN,
  ceria: CERIA,
};

/**
 * For custom backgrounds, fall back to Modern defaults but everything in
 * dark-on-light color since user provides their own bg image.
 */
export function getTemplateDefaults(id: SertifikatTemplateId): TemplateDefaults {
  if (id === "custom") return MODERN;
  return TEMPLATE_DEFAULTS[id];
}

/**
 * Merge per-element user overrides with template defaults.
 */
export function getEffectiveStyle(
  templateId: SertifikatTemplateId,
  key: ElementKey,
  overrides: Partial<Record<ElementKey, ElementStyle>>
): ElementStyle {
  return overrides[key] ?? getTemplateDefaults(templateId)[key];
}

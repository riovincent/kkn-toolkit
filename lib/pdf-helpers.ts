// Shared pdf-lib helpers for sertifikat & proker renderers.
import type { PDFDocument, PDFImage } from "pdf-lib";
import { rgb } from "pdf-lib";

export function hexToRgb(hex: string): ReturnType<typeof rgb> {
  const m = hex.replace("#", "").trim();
  const v =
    m.length === 3
      ? m
          .split("")
          .map((c) => c + c)
          .join("")
      : m;
  const r = parseInt(v.slice(0, 2), 16) / 255;
  const g = parseInt(v.slice(2, 4), 16) / 255;
  const b = parseInt(v.slice(4, 6), 16) / 255;
  return rgb(
    isNaN(r) ? 0 : r,
    isNaN(g) ? 0 : g,
    isNaN(b) ? 0 : b
  );
}

// Sanitize text for Helvetica/Times standard fonts (WinAnsi).
export function sanitize(s: string): string {
  return s
    .replace(/ /g, " ")
    .replace(/[‐-―]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[…]/g, "...")
    .replace(/[•·]/g, "*")
    .replace(/[^\x00-\xFF]/g, "?");
}

export async function embedImage(
  doc: PDFDocument,
  dataUrl: string
): Promise<PDFImage | null> {
  if (!dataUrl) return null;
  try {
    if (dataUrl.startsWith("data:image/png")) {
      return await doc.embedPng(dataUrl);
    }
    if (
      dataUrl.startsWith("data:image/jpeg") ||
      dataUrl.startsWith("data:image/jpg")
    ) {
      return await doc.embedJpg(dataUrl);
    }
    // Fallback: try PNG (pdf-lib tolerates some other PNG-ish data)
    return await doc.embedPng(dataUrl);
  } catch (err) {
    console.warn("Gagal embed image:", err);
    return null;
  }
}

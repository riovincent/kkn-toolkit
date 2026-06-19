"use client";

import { useEffect, useState } from "react";

const FONTS_URL =
  "https://fonts.googleapis.com/css2?family=Poppins:wght@400;700&family=Playfair+Display:wght@400;700&family=Great+Vibes&display=swap";

const LINK_ID = "sertifikat-google-fonts";

/**
 * Loads Poppins, Playfair Display, and Great Vibes from Google Fonts
 * by appending a <link> to <head> on mount. Returns when all fonts
 * are ready (per document.fonts API), so exporters can capture safely.
 */
export function useCertFonts() {
  const [ready, setReady] = useState<boolean>(false);

  useEffect(() => {
    // Add stylesheet once
    if (!document.getElementById(LINK_ID)) {
      const link = document.createElement("link");
      link.id = LINK_ID;
      link.rel = "stylesheet";
      link.href = FONTS_URL;
      document.head.appendChild(link);
    }

    let cancelled = false;

    const checkReady = async () => {
      try {
        // Trigger load for our 3 families by name (FontFace API).
        const loaders = [
          (document as Document).fonts.load('400 16px "Poppins"'),
          (document as Document).fonts.load('700 16px "Poppins"'),
          (document as Document).fonts.load('400 16px "Playfair Display"'),
          (document as Document).fonts.load('700 16px "Playfair Display"'),
          (document as Document).fonts.load('400 16px "Great Vibes"'),
        ];
        await Promise.all(loaders);
        await (document as Document).fonts.ready;
      } catch {
        // ignore — we still mark ready to avoid blocking
      }
      if (!cancelled) setReady(true);
    };

    checkReady();
    return () => {
      cancelled = true;
    };
  }, []);

  return ready;
}

/**
 * Lightweight version for use inside the export pipeline — returns a
 * Promise that resolves when fonts are loaded.
 */
export async function ensureCertFontsLoaded(): Promise<void> {
  if (typeof document === "undefined") return;
  if (!document.getElementById(LINK_ID)) {
    const link = document.createElement("link");
    link.id = LINK_ID;
    link.rel = "stylesheet";
    link.href = FONTS_URL;
    document.head.appendChild(link);
  }
  try {
    await Promise.all([
      document.fonts.load('400 16px "Poppins"'),
      document.fonts.load('700 16px "Poppins"'),
      document.fonts.load('400 16px "Playfair Display"'),
      document.fonts.load('700 16px "Playfair Display"'),
      document.fonts.load('400 16px "Great Vibes"'),
    ]);
    await document.fonts.ready;
  } catch {
    // ignore
  }
}

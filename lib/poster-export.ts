// Browser-only utilities — both functions assume `node` is rendered in the DOM.
// Poster output: A4 portrait, 794 x 1123 CSS px @ 96dpi → scale 3 = 2382 x 3369 PNG.

const POSTER_W = 794;
const POSTER_H = 1123;
const EXPORT_SCALE = 3;

export async function renderPosterToCanvas(node: HTMLElement): Promise<HTMLCanvasElement> {
  const { default: html2canvas } = await import("html2canvas");
  const canvas = await html2canvas(node, {
    backgroundColor: null,
    scale: EXPORT_SCALE,
    useCORS: true,
    logging: false,
    width: POSTER_W,
    height: POSTER_H,
    windowWidth: POSTER_W,
    windowHeight: POSTER_H,
  });
  return canvas;
}

export async function canvasToBlob(
  canvas: HTMLCanvasElement,
  type = "image/png",
  quality?: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (!blob) reject(new Error("Gagal membuat blob"));
        else resolve(blob);
      },
      type,
      quality
    );
  });
}

export async function exportPosterPng(node: HTMLElement): Promise<Blob> {
  const canvas = await renderPosterToCanvas(node);
  return canvasToBlob(canvas, "image/png");
}

export async function exportPosterPdf(node: HTMLElement): Promise<Uint8Array> {
  const canvas = await renderPosterToCanvas(node);
  const pngDataUrl = canvas.toDataURL("image/png");

  const { PDFDocument } = await import("pdf-lib");
  const doc = await PDFDocument.create();

  // A4 portrait at PDF points (1/72 inch): 595.28 x 841.89
  const A4 = { w: 595.28, h: 841.89 };
  const page = doc.addPage([A4.w, A4.h]);
  const png = await doc.embedPng(pngDataUrl);

  // Poster is A4 portrait already (794:1123 ≈ 595:841), so fill the page exactly.
  page.drawImage(png, { x: 0, y: 0, width: A4.w, height: A4.h });

  return doc.save();
}

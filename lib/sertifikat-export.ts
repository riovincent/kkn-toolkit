import {
  CERT_H,
  CERT_W,
  EXPORT_SCALE,
  type OutputFormat,
  type Participant,
  type SertifikatSetup,
} from "./sertifikat-types";

// ─── Filename utilities ──────────────────────────────────────────
const safeFileName = (s: string): string => {
  const cleaned = s
    .trim()
    .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
    .replace(/\s+/g, "_")
    .replace(/_+/g, "_")
    .replace(/^[._]+|[._]+$/g, "");
  return cleaned.slice(0, 80) || "Peserta";
};

const certFilename = (p: Participant, ext: "pdf" | "png"): string =>
  `Sertifikat_${safeFileName(p.nama)}.${ext}`;

// ─── Progress ────────────────────────────────────────────────────
export type BulkProgress = {
  done: number;
  total: number;
  current: string;
  phase: "rendering" | "zipping" | "done";
};

export type ExportResult = {
  blob: Blob;
  filename: string;
};

// ─── DOM render renderer ─────────────────────────────────────────
/**
 * Render a single certificate to PNG bytes by mounting the React
 * CertificateCanvas off-screen, capturing via html2canvas, and tearing down.
 *
 * The mounting is orchestrated by the caller (renderCertificateToCanvas
 * expects the node to already be in DOM).
 */
async function captureNode(node: HTMLElement): Promise<HTMLCanvasElement> {
  const { default: html2canvas } = await import("html2canvas");
  return html2canvas(node, {
    backgroundColor: "#ffffff",
    scale: EXPORT_SCALE,
    useCORS: true,
    logging: false,
    width: CERT_W,
    height: CERT_H,
    windowWidth: CERT_W,
    windowHeight: CERT_H,
  });
}

async function canvasToPngBlob(canvas: HTMLCanvasElement): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (b) => (b ? resolve(b) : reject(new Error("Gagal canvas → blob"))),
      "image/png"
    );
  });
}

async function canvasToPngDataUrl(canvas: HTMLCanvasElement): Promise<string> {
  return canvas.toDataURL("image/png");
}

// ─── Off-screen renderer (orchestrates mount/render/capture per participant) ──
type Renderer = {
  setParticipant: (p: Participant) => Promise<void>;
  capture: () => Promise<HTMLCanvasElement>;
  cleanup: () => void;
};

async function createRenderer(setup: SertifikatSetup): Promise<Renderer> {
  const { createRoot } = await import("react-dom/client");
  const React = await import("react");
  const { CertificateCanvas } = await import(
    "@/components/sertifikat/CertificateCanvas"
  );
  const { ensureCertFontsLoaded } = await import(
    "@/components/sertifikat/useCertFonts"
  );

  await ensureCertFontsLoaded();

  // Host container — kept in DOM but rendered off-screen so it doesn't disturb layout.
  const host = document.createElement("div");
  host.style.position = "fixed";
  host.style.left = "-99999px";
  host.style.top = "0";
  host.style.zIndex = "-1";
  host.style.pointerEvents = "none";
  document.body.appendChild(host);

  const root = createRoot(host);
  let currentParticipant: Participant | null = null;

  const renderParticipant = (p: Participant) =>
    new Promise<void>((resolve) => {
      currentParticipant = p;
      root.render(
        React.createElement(CertificateCanvas, {
          setup,
          participant: p,
          scale: 1,
          readOnly: true,
        })
      );
      // Wait for double-rAF + microtask drain so DOM reflects new state
      requestAnimationFrame(() =>
        requestAnimationFrame(() => setTimeout(resolve, 0))
      );
    });

  return {
    setParticipant: renderParticipant,
    capture: async () => {
      // host's first child = CertificateCanvas root
      const node = host.firstElementChild as HTMLElement | null;
      if (!node) throw new Error("Render failed — node not found");
      return captureNode(node);
    },
    cleanup: () => {
      try {
        root.unmount();
      } catch {}
      host.remove();
    },
  };
}

// ─── Public API ──────────────────────────────────────────────────

/**
 * Render the first participant (or a provided one) as PNG — used for preview thumbnails.
 */
export async function renderSampleCertificatePng(
  setup: SertifikatSetup,
  participant: Participant
): Promise<Blob> {
  const renderer = await createRenderer(setup);
  try {
    await renderer.setParticipant(participant);
    const canvas = await renderer.capture();
    return canvasToPngBlob(canvas);
  } finally {
    renderer.cleanup();
  }
}

/**
 * Main bulk export. Generates output for the chosen format with progress
 * callbacks. Uses chunked processing — yields to the event loop every
 * `CHUNK_SIZE` participants so the UI stays responsive.
 */
const CHUNK_SIZE = 5;

export async function generateBulkOutput(
  setup: SertifikatSetup,
  format: OutputFormat,
  onProgress: (p: BulkProgress) => void
): Promise<ExportResult> {
  const total = setup.participants.length;
  const renderer = await createRenderer(setup);

  try {
    if (format === "pdf-gabungan") {
      return await generateCombinedPdf(setup, renderer, onProgress);
    }
    return await generateZip(setup, format, renderer, onProgress);
  } finally {
    renderer.cleanup();
  }
}

async function generateCombinedPdf(
  setup: SertifikatSetup,
  renderer: Renderer,
  onProgress: (p: BulkProgress) => void
): Promise<ExportResult> {
  const { PDFDocument } = await import("pdf-lib");
  const total = setup.participants.length;

  const doc = await PDFDocument.create();
  // A4 landscape in PDF points
  const A4 = { w: 841.89, h: 595.28 };

  for (let i = 0; i < total; i++) {
    const p = setup.participants[i];
    onProgress({ done: i, total, current: p.nama, phase: "rendering" });
    await renderer.setParticipant(p);
    const canvas = await renderer.capture();
    const pngData = await canvasToPngDataUrl(canvas);
    const png = await doc.embedPng(pngData);
    const page = doc.addPage([A4.w, A4.h]);
    page.drawImage(png, { x: 0, y: 0, width: A4.w, height: A4.h });
    if ((i + 1) % CHUNK_SIZE === 0) await yieldFrame();
  }

  onProgress({ done: total, total, current: "", phase: "zipping" });
  const bytes = await doc.save();
  const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
  const filename = `Sertifikat_${slugForFilename(setup.acara.eventName || "Acara")}_Gabungan.pdf`;
  onProgress({ done: total, total, current: "", phase: "done" });
  return { blob, filename };
}

async function generateZip(
  setup: SertifikatSetup,
  format: "zip-pdf" | "zip-png",
  renderer: Renderer,
  onProgress: (p: BulkProgress) => void
): Promise<ExportResult> {
  const { default: JSZip } = await import("jszip");
  const total = setup.participants.length;

  const zip = new JSZip();
  const folder = zip.folder("sertifikat") ?? zip;
  const usedNames = new Set<string>();

  let PDFDocument: typeof import("pdf-lib").PDFDocument | null = null;
  if (format === "zip-pdf") {
    PDFDocument = (await import("pdf-lib")).PDFDocument;
  }
  const A4 = { w: 841.89, h: 595.28 };

  for (let i = 0; i < total; i++) {
    const p = setup.participants[i];
    onProgress({ done: i, total, current: p.nama, phase: "rendering" });
    await renderer.setParticipant(p);
    const canvas = await renderer.capture();

    let name: string;
    if (format === "zip-png") {
      const pngBlob = await canvasToPngBlob(canvas);
      name = uniqueName(usedNames, certFilename(p, "png"));
      folder.file(name, pngBlob);
    } else {
      const pngData = await canvasToPngDataUrl(canvas);
      const doc = await PDFDocument!.create();
      const png = await doc.embedPng(pngData);
      const page = doc.addPage([A4.w, A4.h]);
      page.drawImage(png, { x: 0, y: 0, width: A4.w, height: A4.h });
      const bytes = await doc.save();
      name = uniqueName(usedNames, certFilename(p, "pdf"));
      folder.file(name, bytes);
    }

    if ((i + 1) % CHUNK_SIZE === 0) await yieldFrame();
  }

  onProgress({ done: total, total, current: "", phase: "zipping" });
  const blob = await zip.generateAsync(
    { type: "blob", compression: "DEFLATE", compressionOptions: { level: 6 } },
    (meta) => {
      // forward zip building progress
      onProgress({
        done: total,
        total,
        current: `Mengemas ZIP... ${Math.round(meta.percent)}%`,
        phase: "zipping",
      });
    }
  );
  const filename = `Sertifikat_${slugForFilename(setup.acara.eventName || "Acara")}.zip`;
  onProgress({ done: total, total, current: "", phase: "done" });
  return { blob, filename };
}

// ─── Helpers ─────────────────────────────────────────────────────
function uniqueName(used: Set<string>, name: string): string {
  if (!used.has(name)) {
    used.add(name);
    return name;
  }
  const dot = name.lastIndexOf(".");
  const base = dot > 0 ? name.slice(0, dot) : name;
  const ext = dot > 0 ? name.slice(dot) : "";
  let n = 2;
  while (used.has(`${base}_${n}${ext}`)) n++;
  const next = `${base}_${n}${ext}`;
  used.add(next);
  return next;
}

function slugForFilename(s: string): string {
  return (
    s
      .trim()
      .replace(/[<>:"/\\|?*\x00-\x1F]/g, "")
      .replace(/\s+/g, "_")
      .replace(/_+/g, "_")
      .slice(0, 60) || "Acara"
  );
}

/** Yield to the event loop so the UI can paint progress updates. */
function yieldFrame(): Promise<void> {
  return new Promise((resolve) => {
    // Prefer requestIdleCallback when available; fallback to setTimeout.
    const ric = (window as unknown as {
      requestIdleCallback?: (cb: () => void) => void;
    }).requestIdleCallback;
    if (ric) ric(() => resolve());
    else setTimeout(() => resolve(), 0);
  });
}

import { PDFDocument, PDFFont, PDFPage, StandardFonts, rgb } from "pdf-lib";
import { BIDANG } from "./proker-bidang";
import { interpolate, type DesaContext } from "./desa-context";
import type { Proker } from "./proker-database";

// ─── PDF layout constants ────────────────────────────────────────
const A4 = { w: 595.28, h: 841.89 };
const MARGIN = { x: 50, y: 50 };
const CONTENT_W = A4.w - MARGIN.x * 2;

const COLOR = {
  primary: rgb(0.176, 0.314, 0.086),
  text: rgb(0.102, 0.122, 0.102),
  muted: rgb(0.42, 0.42, 0.37),
  border: rgb(0.88, 0.87, 0.82),
  bg: rgb(0.98, 0.98, 0.97),
  accent: rgb(0.29, 0.49, 0.165),
};

const sanitize = (s: string): string =>
  s
    .replace(/ /g, " ")
    .replace(/[‐-―]/g, "-")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[…]/g, "...")
    .replace(/[•·]/g, "*")
    .replace(/[^\x00-\xFF]/g, "?");

const measure = (font: PDFFont, text: string, size: number) =>
  font.widthOfTextAtSize(sanitize(text), size);

function wrap(text: string, font: PDFFont, size: number, maxWidth: number): string[] {
  const words = sanitize(text).split(/\s+/);
  const lines: string[] = [];
  let line = "";
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (font.widthOfTextAtSize(test, size) <= maxWidth) line = test;
    else {
      if (line) lines.push(line);
      if (font.widthOfTextAtSize(word, size) > maxWidth) {
        let chunk = "";
        for (const ch of word) {
          if (font.widthOfTextAtSize(chunk + ch, size) > maxWidth) {
            lines.push(chunk);
            chunk = ch;
          } else chunk += ch;
        }
        line = chunk;
      } else line = word;
    }
  }
  if (line) lines.push(line);
  return lines;
}

type Cursor = {
  doc: PDFDocument;
  page: PDFPage;
  y: number;
  font: PDFFont;
  fontBold: PDFFont;
};

const newPage = (c: Cursor): Cursor => {
  const page = c.doc.addPage([A4.w, A4.h]);
  return { ...c, page, y: A4.h - MARGIN.y };
};

const ensureSpace = (c: Cursor, needed: number): Cursor => {
  if (c.y - needed < MARGIN.y) return newPage(c);
  return c;
};

const drawText = (
  c: Cursor,
  text: string,
  opts: { size?: number; bold?: boolean; color?: ReturnType<typeof rgb>; x?: number }
): Cursor => {
  const size = opts.size ?? 11;
  const color = opts.color ?? COLOR.text;
  const x = opts.x ?? MARGIN.x;
  const font = opts.bold ? c.fontBold : c.font;
  c.page.drawText(sanitize(text), { x, y: c.y, size, font, color });
  return c;
};

const drawWrappedText = (
  c: Cursor,
  text: string,
  opts: {
    size?: number;
    bold?: boolean;
    color?: ReturnType<typeof rgb>;
    lineHeight?: number;
    indent?: number;
  } = {}
): Cursor => {
  const size = opts.size ?? 11;
  const lineHeight = opts.lineHeight ?? size * 1.5;
  const indent = opts.indent ?? 0;
  const font = opts.bold ? c.fontBold : c.font;
  const color = opts.color ?? COLOR.text;
  const maxW = CONTENT_W - indent;
  const lines = wrap(text, font, size, maxW);
  let cursor = c;
  for (const line of lines) {
    cursor = ensureSpace(cursor, lineHeight);
    cursor.page.drawText(line, {
      x: MARGIN.x + indent,
      y: cursor.y,
      size,
      font,
      color,
    });
    cursor = { ...cursor, y: cursor.y - lineHeight };
  }
  return cursor;
};

const drawDivider = (c: Cursor, gap = 14): Cursor => {
  const cur = ensureSpace(c, gap + 2);
  cur.page.drawLine({
    start: { x: MARGIN.x, y: cur.y },
    end: { x: A4.w - MARGIN.x, y: cur.y },
    thickness: 0.5,
    color: COLOR.border,
  });
  return { ...cur, y: cur.y - gap };
};

const space = (c: Cursor, h: number): Cursor => {
  const cur = ensureSpace(c, h);
  return { ...cur, y: cur.y - h };
};

// ─── Document sections ──────────────────────────────────────────
const drawCover = (c: Cursor, ctx: DesaContext, count: number): Cursor => {
  let cur = c;

  cur.page.drawRectangle({
    x: 0,
    y: A4.h - 6,
    width: A4.w,
    height: 6,
    color: COLOR.primary,
  });

  cur = { ...cur, y: A4.h - 140 };

  cur = drawText(cur, "LAPORAN PROGRAM KERJA", { size: 9, bold: true, color: COLOR.accent });
  cur = space(cur, 18);

  cur = drawText(cur, "Kuliah Kerja Nyata", {
    size: 36,
    bold: true,
    color: COLOR.text,
  });
  cur = space(cur, 42);

  if (ctx.university) {
    cur = drawText(cur, ctx.university, { size: 18, bold: true, color: COLOR.text });
    cur = space(cur, 24);
  }
  if (ctx.groupName) {
    cur = drawText(cur, ctx.groupName, { size: 14, color: COLOR.muted });
  }

  cur = { ...cur, y: A4.h / 2 - 80 };

  const meta: [string, string][] = [
    ["Desa", ctx.namaDesa || "-"],
  ];
  if (ctx.kecamatan) meta.push(["Kecamatan", ctx.kecamatan]);
  if (ctx.kabupaten) meta.push(["Kabupaten / Kota", ctx.kabupaten]);
  if (ctx.provinsi) meta.push(["Provinsi", ctx.provinsi]);
  if (ctx.period) meta.push(["Periode", ctx.period]);
  if (ctx.durasi) meta.push(["Durasi KKN", ctx.durasi]);
  if (ctx.jumlahMahasiswa) meta.push(["Jumlah mahasiswa", ctx.jumlahMahasiswa]);
  meta.push(["Total proker", `${count} program kerja`]);

  for (const [label, value] of meta) {
    cur.page.drawText(sanitize(label.toUpperCase()), {
      x: MARGIN.x,
      y: cur.y,
      size: 8,
      font: cur.fontBold,
      color: COLOR.muted,
    });
    cur.page.drawText(sanitize(value), {
      x: MARGIN.x + 130,
      y: cur.y,
      size: 12,
      font: cur.font,
      color: COLOR.text,
    });
    cur = { ...cur, y: cur.y - 26 };
  }

  if (ctx.masalah) {
    cur = space(cur, 14);
    cur.page.drawText("MASALAH UTAMA", {
      x: MARGIN.x,
      y: cur.y,
      size: 8,
      font: cur.fontBold,
      color: COLOR.muted,
    });
    cur = space(cur, 14);
    cur = drawWrappedText(cur, ctx.masalah, {
      size: 10,
      color: COLOR.muted,
      lineHeight: 14,
    });
  }

  cur.page.drawLine({
    start: { x: MARGIN.x, y: MARGIN.y + 30 },
    end: { x: A4.w - MARGIN.x, y: MARGIN.y + 30 },
    thickness: 0.5,
    color: COLOR.border,
  });
  cur.page.drawText("Dibuat dengan KKN Toolkit - kkn-toolkit.app", {
    x: MARGIN.x,
    y: MARGIN.y + 16,
    size: 8,
    font: cur.font,
    color: COLOR.muted,
  });

  return newPage(cur);
};

const drawTableOfContents = (c: Cursor, prokerList: Proker[]): Cursor => {
  let cur = c;
  cur = drawText(cur, "Daftar Program Kerja", { size: 22, bold: true });
  cur = space(cur, 8);
  cur = drawText(cur, `${prokerList.length} program kerja terpilih`, {
    size: 10,
    color: COLOR.muted,
  });
  cur = space(cur, 24);

  prokerList.forEach((p, i) => {
    cur = ensureSpace(cur, 26);
    const num = String(i + 1).padStart(2, "0");
    cur.page.drawText(num, {
      x: MARGIN.x,
      y: cur.y,
      size: 11,
      font: cur.fontBold,
      color: COLOR.accent,
    });
    cur.page.drawText(sanitize(p.title), {
      x: MARGIN.x + 32,
      y: cur.y,
      size: 11,
      font: cur.fontBold,
      color: COLOR.text,
    });
    cur = { ...cur, y: cur.y - 14 };
    const bidang = BIDANG.find((b) => b.id === p.bidang)?.name ?? p.bidang;
    cur.page.drawText(sanitize(`Bidang: ${bidang}`), {
      x: MARGIN.x + 32,
      y: cur.y,
      size: 9,
      font: cur.font,
      color: COLOR.muted,
    });
    cur = { ...cur, y: cur.y - 16 };
  });

  return newPage(cur);
};

const drawProkerDetail = (
  c: Cursor,
  idx: number,
  p: Proker,
  ctx: DesaContext,
  total: number
): Cursor => {
  let cur = c;

  cur = ensureSpace(cur, 60);
  if (total > 1) {
    cur.page.drawText(`PROKER ${String(idx + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`, {
      x: MARGIN.x,
      y: cur.y,
      size: 9,
      font: cur.fontBold,
      color: COLOR.accent,
    });
    cur = space(cur, 16);
  }
  cur = drawWrappedText(cur, p.title, { size: 20, bold: true, lineHeight: 24 });
  cur = drawWrappedText(cur, p.tagline, {
    size: 11,
    color: COLOR.muted,
    lineHeight: 14,
  });
  cur = space(cur, 8);
  cur = drawDivider(cur, 16);

  const bidang = BIDANG.find((b) => b.id === p.bidang)?.name ?? p.bidang;
  cur = drawMetaRow(cur, "Bidang", bidang);
  cur = drawMetaRow(cur, "Potensi terkait", p.potensi.join(", "));
  cur = drawMetaRow(cur, "Durasi", p.durationLabel);
  cur = drawMetaRow(cur, "Estimasi budget", `${p.budgetEstimate} (${p.budget})`);
  cur = drawMetaRow(cur, "Target peserta", p.target);

  cur = space(cur, 16);

  cur = drawSubsection(cur, "Deskripsi");
  cur = drawWrappedText(cur, interpolate(p.description, ctx), {
    size: 10.5,
    lineHeight: 15,
  });
  cur = space(cur, 12);

  cur = drawSubsection(cur, "Tujuan");
  cur = drawWrappedText(cur, interpolate(p.objective, ctx), {
    size: 10.5,
    lineHeight: 15,
  });
  cur = space(cur, 12);

  cur = drawSubsection(cur, "Kebutuhan & Persiapan");
  cur = drawBulletList(cur, p.requirements.map((r) => interpolate(r, ctx)));
  cur = space(cur, 12);

  cur = drawSubsection(cur, "Langkah Pelaksanaan");
  cur = drawNumberedList(cur, p.steps.map((s) => interpolate(s, ctx)));
  cur = space(cur, 12);

  cur = drawSubsection(cur, "Output");
  cur = drawBulletList(cur, p.outputs.map((o) => interpolate(o, ctx)));
  cur = space(cur, 12);

  cur = drawSubsection(cur, "Indikator Keberhasilan");
  cur = drawBulletList(cur, p.indicators.map((i) => interpolate(i, ctx)));

  cur = space(cur, 20);
  return newPage(cur);
};

const drawMetaRow = (c: Cursor, label: string, value: string): Cursor => {
  let cur = ensureSpace(c, 18);
  cur.page.drawText(sanitize(label.toUpperCase()), {
    x: MARGIN.x,
    y: cur.y,
    size: 8,
    font: cur.fontBold,
    color: COLOR.muted,
  });
  const lines = wrap(value, cur.font, 10.5, CONTENT_W - 140);
  lines.forEach((line, i) => {
    cur.page.drawText(line, {
      x: MARGIN.x + 140,
      y: cur.y,
      size: 10.5,
      font: cur.font,
      color: COLOR.text,
    });
    if (i < lines.length - 1) {
      cur = { ...cur, y: cur.y - 14 };
      cur = ensureSpace(cur, 14);
    }
  });
  return { ...cur, y: cur.y - 16 };
};

const drawSubsection = (c: Cursor, label: string): Cursor => {
  let cur = ensureSpace(c, 24);
  cur.page.drawText(sanitize(label), {
    x: MARGIN.x,
    y: cur.y,
    size: 11,
    font: cur.fontBold,
    color: COLOR.primary,
  });
  cur = { ...cur, y: cur.y - 8 };
  cur.page.drawLine({
    start: { x: MARGIN.x, y: cur.y },
    end: { x: MARGIN.x + 28, y: cur.y },
    thickness: 1.2,
    color: COLOR.primary,
  });
  return { ...cur, y: cur.y - 12 };
};

const drawBulletList = (c: Cursor, items: string[]): Cursor => {
  let cur = c;
  for (const item of items) {
    cur = ensureSpace(cur, 16);
    cur.page.drawText("*", {
      x: MARGIN.x,
      y: cur.y,
      size: 10.5,
      font: cur.fontBold,
      color: COLOR.primary,
    });
    cur = drawWrappedText(cur, item, {
      size: 10.5,
      lineHeight: 14,
      indent: 14,
    });
    cur = space(cur, 2);
  }
  return cur;
};

const drawNumberedList = (c: Cursor, items: string[]): Cursor => {
  let cur = c;
  items.forEach((item, i) => {
    const num = `${i + 1}.`;
    const numW = measure(cur.fontBold, num, 10.5) + 6;
    cur = ensureSpace(cur, 16);
    cur.page.drawText(num, {
      x: MARGIN.x,
      y: cur.y,
      size: 10.5,
      font: cur.fontBold,
      color: COLOR.accent,
    });
    cur = drawWrappedText(cur, item, {
      size: 10.5,
      lineHeight: 14,
      indent: numW,
    });
    cur = space(cur, 2);
  });
  return cur;
};

// ─── Public API ──────────────────────────────────────────────────

/**
 * Generate PDF berisi 1 atau lebih proker.
 * - Untuk 1 proker: cover langsung lanjut detail (skip daftar isi)
 * - Untuk N proker: cover + daftar isi + detail per proker
 */
export async function generateProkerPdf(
  ctx: DesaContext,
  prokerList: Proker[]
): Promise<Uint8Array> {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const fontBold = await doc.embedFont(StandardFonts.HelveticaBold);

  const firstPage = doc.addPage([A4.w, A4.h]);
  let cursor: Cursor = {
    doc,
    page: firstPage,
    y: A4.h - MARGIN.y,
    font,
    fontBold,
  };

  cursor = drawCover(cursor, ctx, prokerList.length);
  if (prokerList.length > 1) {
    cursor = drawTableOfContents(cursor, prokerList);
  }
  prokerList.forEach((p, i) => {
    cursor = drawProkerDetail(cursor, i, p, ctx, prokerList.length);
  });

  // Drop trailing empty page from final newPage()
  const pageCount = doc.getPageCount();
  if (cursor.y === A4.h - MARGIN.y && pageCount > 1) {
    doc.removePage(pageCount - 1);
  }

  return doc.save();
}

/**
 * Plain text representation of a proker — for clipboard / paste ke Word doc.
 */
export function formatProkerAsText(p: Proker, ctx: DesaContext): string {
  const bidang = BIDANG.find((b) => b.id === p.bidang)?.name ?? p.bidang;
  const lines: string[] = [];

  lines.push(p.title);
  lines.push(p.tagline);
  lines.push("");
  lines.push(`Bidang             : ${bidang}`);
  lines.push(`Potensi terkait    : ${p.potensi.join(", ")}`);
  lines.push(`Durasi             : ${p.durationLabel}`);
  lines.push(`Estimasi budget    : ${p.budgetEstimate}`);
  lines.push(`Target peserta     : ${p.target}`);
  lines.push("");

  lines.push("DESKRIPSI");
  lines.push(interpolate(p.description, ctx));
  lines.push("");

  lines.push("TUJUAN");
  lines.push(interpolate(p.objective, ctx));
  lines.push("");

  lines.push("KEBUTUHAN & PERSIAPAN");
  p.requirements.forEach((r) => lines.push(`- ${interpolate(r, ctx)}`));
  lines.push("");

  lines.push("LANGKAH PELAKSANAAN");
  p.steps.forEach((s, i) => lines.push(`${i + 1}. ${interpolate(s, ctx)}`));
  lines.push("");

  lines.push("OUTPUT");
  p.outputs.forEach((o) => lines.push(`- ${interpolate(o, ctx)}`));
  lines.push("");

  lines.push("INDIKATOR KEBERHASILAN");
  p.indicators.forEach((i) => lines.push(`- ${interpolate(i, ctx)}`));

  return lines.join("\n");
}

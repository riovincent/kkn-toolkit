import { z } from "zod";
import type { BidangId, PotensiTag } from "./proker-bidang";

export const desaContextSchema = z.object({
  // Identitas
  namaDesa: z.string().trim().min(1, "Nama desa wajib diisi"),
  kecamatan: z.string().trim(),
  kabupaten: z.string().trim(),
  provinsi: z.string().trim(),

  // Potensi & masalah
  potensi: z.array(z.string()),
  masalah: z.string().trim(),
  bidangFokus: z.array(z.string()),

  // KKN context
  jumlahMahasiswa: z.string().trim(),
  durasi: z.string().trim(),

  // Untuk cover PDF
  university: z.string().trim(),
  groupName: z.string().trim(),
  period: z.string().trim(),
});

// Schema validates string[] at runtime; consumers narrow via type assertions
// where they need PotensiTag/BidangId semantics.
export type DesaContext = z.infer<typeof desaContextSchema>;

export const DEFAULT_CONTEXT: DesaContext = {
  namaDesa: "",
  kecamatan: "",
  kabupaten: "",
  provinsi: "",
  potensi: [],
  masalah: "",
  bidangFokus: [],
  jumlahMahasiswa: "",
  durasi: "",
  university: "",
  groupName: "",
  period: "",
};

/**
 * Replace placeholder tokens in a string using the desa context.
 * Tokens supported: {NAMA_DESA}, {DESA}, {KECAMATAN}, {KABUPATEN}, {PROVINSI}
 */
export function interpolate(text: string, ctx: DesaContext): string {
  const desa = ctx.namaDesa || "desa";
  return text
    .replace(/\{NAMA_DESA\}/g, desa)
    .replace(/\{DESA\}/g, desa)
    .replace(/\{KECAMATAN\}/g, ctx.kecamatan || "kecamatan setempat")
    .replace(/\{KABUPATEN\}/g, ctx.kabupaten || "kabupaten setempat")
    .replace(/\{PROVINSI\}/g, ctx.provinsi || "provinsi setempat");
}

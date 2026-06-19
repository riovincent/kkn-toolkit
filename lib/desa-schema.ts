import { z } from "zod";

export const MAX_GALLERY = 6;

export const POTENSI_KATEGORI = [
  "UMKM",
  "Pariwisata",
  "Kuliner",
  "Pertanian",
  "Kerajinan",
  "Perikanan",
  "Peternakan",
  "Budaya",
  "Lainnya",
] as const;

export type PotensiKategori = (typeof POTENSI_KATEGORI)[number];

export const potensiSchema = z.object({
  nama: z.string().trim(),
  kategori: z.string().trim(),
  deskripsi: z.string().trim(),
});

export type PotensiItem = z.infer<typeof potensiSchema>;

export const desaSchema = z.object({
  // Step 1 — Identitas
  name: z.string().trim().min(1, "Nama desa wajib diisi"),
  subDistrict: z.string().trim(),
  district: z.string().trim(),
  province: z.string().trim(),
  postalCode: z.string().trim(),
  foundedYear: z.string().trim(),
  slogan: z.string().trim(),
  about: z.string().trim(),
  logo: z.string(),
  cover: z.string(),

  // Step 2 — Demografi
  population: z.string().trim(),
  male: z.string().trim(),
  female: z.string().trim(),
  households: z.string().trim(),
  area: z.string().trim(),
  borderNorth: z.string().trim(),
  borderSouth: z.string().trim(),
  borderEast: z.string().trim(),
  borderWest: z.string().trim(),

  // Step 3 — Potensi
  potensi: z.array(potensiSchema),

  // Step 4 — Pemerintahan
  headName: z.string().trim(),
  headPeriod: z.string().trim(),
  officeAddress: z.string().trim(),
  phone: z.string().trim(),
  email: z.string().trim(),
  instagram: z.string().trim(),
  facebook: z.string().trim(),

  // Step 5 — Galeri (max 6 foto)
  gallery: z.array(z.string()),
});

export type DesaData = z.infer<typeof desaSchema>;

export const DEFAULT_DESA: DesaData = {
  name: "",
  subDistrict: "",
  district: "",
  province: "",
  postalCode: "",
  foundedYear: "",
  slogan: "",
  about: "",
  logo: "",
  cover: "",
  population: "",
  male: "",
  female: "",
  households: "",
  area: "",
  borderNorth: "",
  borderSouth: "",
  borderEast: "",
  borderWest: "",
  potensi: [],
  headName: "",
  headPeriod: "",
  officeAddress: "",
  phone: "",
  email: "",
  instagram: "",
  facebook: "",
  gallery: [],
};

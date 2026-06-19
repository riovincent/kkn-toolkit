import { Award, FileText, Palette, Sparkles, type LucideIcon } from "lucide-react";

// ─── Constants ───────────────────────────────────────────────────
export const MAX_PARTICIPANTS = 500;
export const PARTICIPANTS_WARNING_THRESHOLD = 100;

// A4 landscape native (CSS pixels @ 72dpi)
export const CERT_W = 842;
export const CERT_H = 595;
// Output multiplier for PNG export (scale=4 → ~3368x2380, close to spec 3508x2480 at 300dpi)
export const EXPORT_SCALE = 4;

// ─── Template metadata ───────────────────────────────────────────
export type SertifikatTemplateId = "klasik" | "modern" | "elegan" | "ceria" | "custom";

export type SertifikatTemplate = {
  id: SertifikatTemplateId;
  name: string;
  tagline: string;
  defaultAccent: string;
  icon: LucideIcon;
  swatches: [string, string];
};

export const SERTIFIKAT_TEMPLATES: SertifikatTemplate[] = [
  {
    id: "klasik",
    name: "Klasik",
    tagline: "Border ornamen, formal, serif",
    defaultAccent: "#7c5a1e",
    icon: Award,
    swatches: ["#7c5a1e", "#fefce8"],
  },
  {
    id: "modern",
    name: "Modern",
    tagline: "Accent band, hierarki bersih",
    defaultAccent: "#2d5016",
    icon: FileText,
    swatches: ["#2d5016", "#ffffff"],
  },
  {
    id: "elegan",
    name: "Elegan",
    tagline: "Typography-driven, minim ornamen",
    defaultAccent: "#1e293b",
    icon: Sparkles,
    swatches: ["#1e293b", "#f8fafc"],
  },
  {
    id: "ceria",
    name: "Ceria",
    tagline: "Warna cerah, vivid, lively",
    defaultAccent: "#1d4ed8",
    icon: Palette,
    swatches: ["#1d4ed8", "#dbeafe"],
  },
];

export const getSertifikatTemplate = (id: SertifikatTemplateId) =>
  SERTIFIKAT_TEMPLATES.find((t) => t.id === id);

// ─── Element model ───────────────────────────────────────────────
export type ElementKey =
  | "heading"
  | "subheading"
  | "intro"
  | "nama"
  | "narasi"
  | "eventName"
  | "eventDate"
  | "eventLocation"
  | "penutup"
  | "issuingInfo"
  | "sig1Role"
  | "sig1Name"
  | "sig2Role"
  | "sig2Name"
  | "logo"
  | "organization";

export type FontFamily = "poppins" | "playfair" | "great-vibes";

export type FontWeight = "regular" | "bold";

export type TextAlign = "left" | "center" | "right";

export type ElementStyle = {
  /** Position as percentage of canvas (0–100). Top-left of element. */
  x: number;
  y: number;
  fontSize: number; // px in CSS preview (= pt in PDF since 1pt at 96dpi ≈ 1.33px; we use CSS px)
  fontFamily: FontFamily;
  fontWeight: FontWeight;
  color: string;
  align: TextAlign;
  italic?: boolean;
  visible: boolean;
};

export type Participant = {
  nama: string;
  keterangan: string;
  nomor: string;
};

export type Signatory = {
  name: string;
  role: string;
  signature: string; // base64 data URL (optional)
  stamp: string; // base64 data URL (optional)
};

export type AcaraInfo = {
  heading: string; // contoh: "SERTIFIKAT" / "CERTIFICATE OF APPRECIATION"
  subheading: string; // contoh: "Partisipasi"
  intro: string; // contoh: "Diberikan kepada"
  eventName: string;
  eventDate: string;
  eventLocation: string;
  narrative: string; // dengan {keterangan} placeholder
  penutup: string; // teks penutup
  issuingPlace: string;
  issuingDate: string;
};

// ─── Output format ───────────────────────────────────────────────
export type OutputFormat =
  | "pdf-gabungan"
  | "zip-pdf"
  | "zip-png";

export const OUTPUT_FORMATS: { id: OutputFormat; name: string; description: string }[] = [
  {
    id: "pdf-gabungan",
    name: "PDF Gabungan",
    description: "1 file PDF multi-page, semua sertifikat berurutan",
  },
  {
    id: "zip-pdf",
    name: "ZIP berisi PDF",
    description: "1 file PDF per peserta, dibungkus dalam ZIP",
  },
  {
    id: "zip-png",
    name: "ZIP berisi PNG",
    description: "1 file PNG per peserta (siap kirim WA), dibungkus dalam ZIP",
  },
];

// ─── Setup state ─────────────────────────────────────────────────
export type SertifikatSetup = {
  templateId: SertifikatTemplateId;
  customBackground: string; // base64 dataURL when templateId === "custom"
  accent: string;
  organization: string;
  logo: string;

  acara: AcaraInfo;

  signatories: [Signatory] | [Signatory, Signatory];

  participants: Participant[];

  /** Per-element overrides keyed by ElementKey. Merged with template defaults. */
  elements: Partial<Record<ElementKey, ElementStyle>>;

  outputFormat: OutputFormat;
};

// ─── Defaults ────────────────────────────────────────────────────
const emptySignatory: Signatory = { name: "", role: "", signature: "", stamp: "" };

export const DEFAULT_SETUP: SertifikatSetup = {
  templateId: "modern",
  customBackground: "",
  accent: "#2d5016",
  organization: "",
  logo: "",
  acara: {
    heading: "SERTIFIKAT",
    subheading: "PARTISIPASI",
    intro: "Diberikan kepada",
    eventName: "",
    eventDate: "",
    eventLocation: "",
    narrative:
      "telah berpartisipasi sebagai {keterangan} dalam kegiatan yang diselenggarakan oleh kelompok KKN.",
    penutup: "Semoga sertifikat ini bermanfaat bagi penerimanya.",
    issuingPlace: "",
    issuingDate: "",
  },
  signatories: [{ ...emptySignatory, role: "Ketua Kelompok KKN" }],
  participants: [],
  elements: {},
  outputFormat: "zip-pdf",
};

export const SAMPLE_SETUP: SertifikatSetup = {
  ...DEFAULT_SETUP,
  organization: "KKN Kelompok 17 · Universitas Riau",
  acara: {
    heading: "SERTIFIKAT",
    subheading: "PARTISIPASI",
    intro: "Diberikan kepada",
    eventName: "Pelatihan Foto Produk untuk UMKM",
    eventDate: "Sabtu, 14 Juli 2026",
    eventLocation: "Balai Desa Makmur Jaya, Kec. Sukamaju",
    narrative:
      "telah berpartisipasi sebagai {keterangan} dalam Pelatihan Foto Produk untuk UMKM yang diselenggarakan oleh KKN Kelompok 17 Universitas Riau.",
    penutup: "Semoga keterampilan ini bermanfaat untuk pengembangan UMKM lokal.",
    issuingPlace: "Indragiri Hulu",
    issuingDate: "15 Juli 2026",
  },
  signatories: [
    { name: "Andi Pratama", role: "Ketua Kelompok KKN 17", signature: "", stamp: "" },
    { name: "Dr. Budi Hartono", role: "Dosen Pembimbing Lapangan", signature: "", stamp: "" },
  ],
  participants: [
    { nama: "Sari Kusuma", keterangan: "Peserta", nomor: "001" },
    { nama: "Budi Santoso", keterangan: "Peserta", nomor: "002" },
    { nama: "Ibu Aminah", keterangan: "Peserta UMKM", nomor: "003" },
    { nama: "Dewi Lestari", keterangan: "Peserta", nomor: "004" },
    { nama: "Joko Susilo", keterangan: "Panitia", nomor: "005" },
  ],
};

// ─── CSV template ────────────────────────────────────────────────
export const CSV_COLUMNS = ["nama", "keterangan"] as const;
export const CSV_TEMPLATE = `nama,keterangan
Sari Kusuma,Peserta
Budi Santoso,Peserta
Ibu Aminah,Peserta UMKM
Dewi Lestari,Peserta
Joko Susilo,Panitia
`;

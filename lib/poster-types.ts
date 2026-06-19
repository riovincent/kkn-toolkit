import {
  type LucideIcon,
  Leaf,
  HeartPulse,
  Sun,
  Store,
  Users,
  Square,
} from "lucide-react";

export type PosterContent = {
  title: string; // max 50
  subtitle: string; // max 100
  points: string[]; // 3-5 items
  date: string;
  time: string;
  location: string;
  organizer: string;
  cta: string;
  logo: string; // base64 data URL
  accent: string; // hex color (override template default)
};

// A4 portrait @ 96dpi
export const POSTER_DIMENSIONS = {
  width: 794,
  height: 1123,
  exportScale: 3, // → 2382 x 3369
};

export const TITLE_MAX = 50;
export const SUBTITLE_MAX = 100;
export const POINTS_MIN = 3;
export const POINTS_MAX = 5;

export type PosterTemplateId =
  | "hijau-daun"
  | "biru-sehat"
  | "kuning-ceria"
  | "orange-umkm"
  | "earth-tone"
  | "modern-minimalis";

export type PosterTemplate = {
  id: PosterTemplateId;
  name: string;
  tagline: string;
  defaultAccent: string;
  icon: LucideIcon;
  swatches: [string, string];
};

export const POSTER_TEMPLATES: PosterTemplate[] = [
  {
    id: "hijau-daun",
    name: "Hijau Daun",
    tagline: "Pertanian, lingkungan, hijau",
    defaultAccent: "#2d5016",
    icon: Leaf,
    swatches: ["#2d5016", "#dcfce7"],
  },
  {
    id: "biru-sehat",
    name: "Biru Sehat",
    tagline: "Kesehatan, posyandu, PHBS",
    defaultAccent: "#0369a1",
    icon: HeartPulse,
    swatches: ["#0369a1", "#e0f2fe"],
  },
  {
    id: "kuning-ceria",
    name: "Kuning Ceria",
    tagline: "Pendidikan, bimbel, ceria",
    defaultAccent: "#d97706",
    icon: Sun,
    swatches: ["#fbbf24", "#fef3c7"],
  },
  {
    id: "orange-umkm",
    name: "Orange UMKM",
    tagline: "Bazar, UMKM, ekonomi kreatif",
    defaultAccent: "#ea580c",
    icon: Store,
    swatches: ["#ea580c", "#fff7ed"],
  },
  {
    id: "earth-tone",
    name: "Earth Tone",
    tagline: "Komunitas, gotong royong, budaya",
    defaultAccent: "#92400e",
    icon: Users,
    swatches: ["#92400e", "#fef3c7"],
  },
  {
    id: "modern-minimalis",
    name: "Modern Minimalis",
    tagline: "Bersih, typography-driven, fleksibel",
    defaultAccent: "#0f172a",
    icon: Square,
    swatches: ["#0f172a", "#f1f5f9"],
  },
];

export const getPosterTemplate = (id: PosterTemplateId) =>
  POSTER_TEMPLATES.find((t) => t.id === id);

const SAMPLE_TITLES: Record<PosterTemplateId, string> = {
  "hijau-daun": "Aksi Bersih Sungai Bareng",
  "biru-sehat": "Cuci Tangan Pakai Sabun",
  "kuning-ceria": "Bimbel Sore Gratis",
  "orange-umkm": "Bazar Kuliner & Kerajinan",
  "earth-tone": "Gotong Royong Desa",
  "modern-minimalis": "Pelatihan Foto Produk",
};

const SAMPLE_SUBTITLES: Record<PosterTemplateId, string> = {
  "hijau-daun": "Yuk gotong-royong bersihkan sungai untuk desa yang lebih sehat.",
  "biru-sehat": "Cegah penyakit menular lewat kebiasaan kecil yang berdampak besar.",
  "kuning-ceria": "Belajar baca, tulis, hitung — bareng kakak-kakak KKN.",
  "orange-umkm": "Hadirkan UMKM terbaik desa dalam satu tempat. Free entry.",
  "earth-tone": "Bergerak bersama warga membersihkan & merapikan fasilitas umum.",
  "modern-minimalis": "Belajar foto produk pakai HP. Modal kecil, hasil profesional.",
};

const SAMPLE_POINTS: Record<PosterTemplateId, string[]> = {
  "hijau-daun": [
    "Bawa sarung tangan & sapu lidi",
    "Mulai dari titik kumpul Balai Desa",
    "Snack & minum disediakan panitia",
    "Terbuka untuk semua usia",
  ],
  "biru-sehat": [
    "Demo 6 langkah cuci tangan yang benar",
    "Gosok gigi yang tepat & rutin",
    "Souvenir sabun & sikat gigi",
    "Khusus anak SD & ibu PKK",
  ],
  "kuning-ceria": [
    "Untuk anak SD kelas 1–3",
    "Materi: baca, tulis, hitung dasar",
    "Setiap Selasa, Kamis, Sabtu",
    "Snack & alat tulis disediakan",
  ],
  "orange-umkm": [
    "20+ stand UMKM lokal",
    "Live music & door prize",
    "Free entry untuk semua",
    "Khusus pengunjung pertama: voucher diskon",
  ],
  "earth-tone": [
    "Bawa peralatan kebersihan masing-masing",
    "Konsumsi gotong royong disediakan",
    "Target: 3 fasilitas umum",
    "Reward kebersamaan + dokumentasi",
  ],
  "modern-minimalis": [
    "Materi pencahayaan & komposisi",
    "Praktek foto produk masing-masing",
    "Editing dasar pakai aplikasi gratis",
    "Sertifikat partisipasi",
  ],
};

export const DEFAULT_CONTENT_FOR = (t: PosterTemplate): PosterContent => ({
  title: SAMPLE_TITLES[t.id],
  subtitle: SAMPLE_SUBTITLES[t.id],
  points: SAMPLE_POINTS[t.id],
  date: "Sabtu, 14 Juli 2026",
  time: "08.00 – 11.00 WIB",
  location: "Balai Desa",
  organizer: "KKN Kelompok 17",
  cta: "Hadir & Gratis!",
  logo: "",
  accent: t.defaultAccent,
});

export const EMPTY_CONTENT: PosterContent = {
  title: "",
  subtitle: "",
  points: ["", "", ""],
  date: "",
  time: "",
  location: "",
  organizer: "",
  cta: "",
  logo: "",
  accent: "#2d5016",
};

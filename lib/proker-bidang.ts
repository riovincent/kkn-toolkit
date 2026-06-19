import {
  Cpu,
  GraduationCap,
  HeartPulse,
  Leaf,
  TrendingUp,
  Wrench,
  type LucideIcon,
} from "lucide-react";

export type BidangId =
  | "pendidikan"
  | "kesehatan"
  | "ekonomi"
  | "lingkungan"
  | "digital"
  | "infrastruktur";

export type Bidang = {
  id: BidangId;
  name: string;
  description: string;
  icon: LucideIcon;
  color: string;
};

export const BIDANG: Bidang[] = [
  {
    id: "pendidikan",
    name: "Pendidikan",
    description: "Bimbel, literasi, seminar, kelas inspirasi",
    icon: GraduationCap,
    color: "from-blue-500/20 to-blue-500/5 text-blue-700 dark:text-blue-400",
  },
  {
    id: "kesehatan",
    name: "Kesehatan",
    description: "Posyandu, PHBS, stunting, mental health",
    icon: HeartPulse,
    color: "from-red-500/20 to-red-500/5 text-red-700 dark:text-red-400",
  },
  {
    id: "ekonomi",
    name: "Ekonomi",
    description: "Pertanian, UMKM, wisata, kewirausahaan",
    icon: TrendingUp,
    color: "from-amber-500/20 to-amber-500/5 text-amber-700 dark:text-amber-400",
  },
  {
    id: "lingkungan",
    name: "Lingkungan",
    description: "Bank sampah, sanitasi, biopori, daur ulang",
    icon: Leaf,
    color: "from-emerald-500/20 to-emerald-500/5 text-emerald-700 dark:text-emerald-400",
  },
  {
    id: "digital",
    name: "Digital",
    description: "Website desa, literasi IT, sosmed, anti-hoax",
    icon: Cpu,
    color: "from-violet-500/20 to-violet-500/5 text-violet-700 dark:text-violet-400",
  },
  {
    id: "infrastruktur",
    name: "Infrastruktur",
    description: "Plang jalan, papan info, MCK, fasilitas umum",
    icon: Wrench,
    color: "from-slate-500/20 to-slate-500/5 text-slate-700 dark:text-slate-400",
  },
];

export const getBidang = (id: BidangId) => BIDANG.find((b) => b.id === id);

// Potensi tags — apa yang dimiliki desa. Multi-select di form.
// Bukan enum strict — string array supaya bisa extend.
export type PotensiTag =
  | "pertanian"
  | "perikanan"
  | "peternakan"
  | "umkm"
  | "wisata"
  | "budaya"
  | "kesehatan"
  | "pendidikan"
  | "sanitasi"
  | "digital"
  | "infrastruktur"
  | "pemberdayaan";

export type Potensi = {
  id: PotensiTag;
  name: string;
  emoji: string;
};

export const POTENSI: Potensi[] = [
  { id: "pertanian", name: "Pertanian / Perkebunan", emoji: "🌾" },
  { id: "perikanan", name: "Perikanan", emoji: "🐟" },
  { id: "peternakan", name: "Peternakan", emoji: "🐄" },
  { id: "umkm", name: "UMKM / Ekonomi Kreatif", emoji: "🏪" },
  { id: "wisata", name: "Pariwisata", emoji: "🏞️" },
  { id: "budaya", name: "Budaya / Adat", emoji: "🎭" },
  { id: "kesehatan", name: "Isu Kesehatan", emoji: "🏥" },
  { id: "pendidikan", name: "Pendidikan Anak / Remaja", emoji: "📚" },
  { id: "sanitasi", name: "Sanitasi / Lingkungan", emoji: "♻️" },
  { id: "digital", name: "Literasi Digital", emoji: "💻" },
  { id: "infrastruktur", name: "Infrastruktur Dasar", emoji: "🛠️" },
  { id: "pemberdayaan", name: "Pemberdayaan Perempuan / PKK", emoji: "👩‍🦰" },
];

export const getPotensi = (id: PotensiTag) => POTENSI.find((p) => p.id === id);

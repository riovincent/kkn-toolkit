import {
  ClipboardList,
  Globe,
  Image as ImageIcon,
  ScrollText,
  type LucideIcon,
} from "lucide-react";

export type Tool = {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  features: string[];
  icon: LucideIcon;
  href: string;
};

export const TOOLS: Tool[] = [
  {
    slug: "proker-generator",
    number: "01",
    name: "Proker Generator",
    shortName: "Proker",
    tagline: "Stuck mau bikin proker apa?",
    description:
      "Pilih potensi desa lu (pertanian, UMKM, pendidikan, kesehatan, dll), tool ini auto-match dari 40+ template proker yang udah teruji di lapangan. Output langsung siap masuk laporan.",
    features: [
      "40+ template proker yang sudah dikurasi",
      "Smart-match berdasarkan potensi & masalah desa",
      "Export ke PDF dengan format laporan",
      "Kustomisasi nama universitas & periode KKN",
    ],
    icon: ClipboardList,
    href: "/proker-generator",
  },
  {
    slug: "desa-profile",
    number: "02",
    name: "Desa Profile Maker",
    shortName: "Profil Desa",
    tagline: "Website profil desa, tanpa coding.",
    description:
      "Isi form data desa: demografi, geografi, potensi, UMKM, foto. Dapat HTML responsif siap upload ke Netlify, Vercel, atau hosting kampus. Mobile-friendly, SEO-ready.",
    features: [
      "Generate static HTML/CSS dalam 1 klik",
      "Template responsif, mobile-first",
      "Upload foto langsung embed sebagai base64",
      "Siap deploy ke hosting gratis manapun",
    ],
    icon: Globe,
    href: "/desa-profile",
  },
  {
    slug: "poster-generator",
    number: "03",
    name: "Poster Penyuluhan",
    shortName: "Poster",
    tagline: "Poster siap cetak dalam 2 menit.",
    description:
      "6 template poster profesional buat penyuluhan, sosialisasi, atau pengumuman. Edit teks langsung, ganti warna, download PNG resolusi tinggi atau PDF A4 siap print.",
    features: [
      "6 template — kesehatan, edukasi, lingkungan, UMKM, event, info",
      "Edit teks & warna real-time, preview WYSIWYG",
      "Download PNG (1080×1350) atau PDF A4 print-ready",
      "Logo universitas & kelompok bisa di-upload sendiri",
    ],
    icon: ImageIcon,
    href: "/poster-generator",
  },
  {
    slug: "sertifikat-bulk",
    number: "04",
    name: "Sertifikat Bulk",
    shortName: "Sertifikat",
    tagline: "200 sertifikat sekali klik.",
    description:
      "Upload CSV daftar peserta, pilih 1 dari 4 template sertifikat, klik generate. Dapat ZIP berisi semua PDF sertifikat (1 file per peserta), siap dibagi ke peserta penyuluhan.",
    features: [
      "Input via CSV — nama, jabatan/peran, tanggal acara",
      "4 template sertifikat (formal, modern, minimalis, warna)",
      "Tanda tangan & cap bisa di-embed otomatis",
      "Output ZIP berisi PDF terpisah, siap kirim WA",
    ],
    icon: ScrollText,
    href: "/sertifikat-bulk",
  },
];

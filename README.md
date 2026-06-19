# KKN Toolkit

> Empat tools gratis untuk mahasiswa KKN dari universitas mana pun di Indonesia. 100% client-side, no signup, no backend.

[![License: MIT](https://img.shields.io/badge/License-MIT-2d5016.svg)](https://opensource.org/licenses/MIT)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.6-3178C6?logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-38B2AC?logo=tailwind-css)](https://tailwindcss.com/)
[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/kkn-toolkit)

![KKN Toolkit screenshot — replace with real screenshot once deployed](public/screenshot-landing.png)

## ✨ Fitur

- 📋 **Proker Generator** — Pilih bidang & potensi desa, dapat rekomendasi proker dari 42+ template kurasi. Output PDF laporan siap pakai.
- 🌐 **Desa Profile Maker** — Form data desa → website statis HTML siap upload ke hosting mana pun. Mobile-friendly, SEO-ready.
- 🖼️ **Poster Penyuluhan** — 6 template visual, edit teks & warna real-time, export PNG resolusi tinggi atau PDF A4 print-ready.
- 📜 **Sertifikat Bulk** — Upload CSV daftar peserta, dapat ZIP berisi 1 PDF sertifikat per peserta. 4 template + opsi background custom.
- 🔒 **Privacy-first** — Semua proses jalan di browser. Foto, daftar peserta, tanda tangan tidak dikirim ke server.
- 🌙 **Dark mode** — Tersedia otomatis ngikuti sistem atau toggle manual.
- 🇮🇩 **Generic & inklusif** — Tidak hard-code nama universitas tertentu. Semua placeholder, lu isi sendiri.

## 🛠 Tech Stack

| Layer | Library |
|-------|---------|
| Framework | [Next.js 14](https://nextjs.org) (App Router) + TypeScript |
| Styling | [Tailwind CSS](https://tailwindcss.com) + shadcn-style primitives + [framer-motion](https://www.framer.com/motion/) |
| Forms | [react-hook-form](https://react-hook-form.com) + [zod](https://zod.dev) |
| PDF | [pdf-lib](https://pdf-lib.js.org) |
| Image capture | [html2canvas](https://html2canvas.hertzen.com) |
| ZIP bundling | [JSZip](https://stuk.github.io/jszip/) |
| CSV parsing | [PapaParse](https://www.papaparse.com) |
| Icons | [Lucide React](https://lucide.dev) |
| Theming | [next-themes](https://github.com/pacocoursey/next-themes) |
| Notifications | [Sonner](https://sonner.emilkowal.ski) |

## 🚀 Quick Start

```bash
git clone https://github.com/your-username/kkn-toolkit.git
cd kkn-toolkit
npm install
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm run start
```

## ☁️ Deploy

### Vercel (1-click)

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/your-username/kkn-toolkit)

Klik tombol di atas. Vercel auto-detect Next.js, gak perlu config tambahan. Domain custom tinggal pointing di dashboard.

### Netlify

```bash
npm run build
```

Lalu drag folder `.next` ke Netlify drop zone, atau connect repo via Netlify dashboard. Set build command `npm run build`, publish directory `.next`.

### GitHub Pages

GitHub Pages butuh static export. Tambahkan ke `next.config.mjs`:

```js
const nextConfig = {
  output: 'export',
  basePath: '/kkn-toolkit',
  images: { unoptimized: true },
};
```

Lalu:

```bash
npm run build
# folder `out/` siap di-push ke branch gh-pages
```

Konfigurasi GitHub Pages di Settings → Pages → Source: `gh-pages` branch.

### Self-host (Docker, VPS)

```bash
npm run build
npm run start
# default port 3000, bisa override via PORT env var
```

## 📁 Project Structure

```
kkn-toolkit/
├── app/                      # Next.js App Router pages
│   ├── page.tsx              # Landing page
│   ├── proker-generator/     # Proker Generator tool
│   ├── desa-profile/         # Desa Profile Maker tool
│   ├── poster-generator/     # Poster Penyuluhan tool
│   ├── sertifikat-bulk/      # Sertifikat Bulk tool
│   └── about/                # About / docs
├── components/
│   ├── ui/                   # shadcn-style primitives (Button, Input, etc.)
│   ├── shared/               # Navbar, Footer, ThemeToggle
│   ├── landing/              # Hero, ToolSection, FAQ, CTA
│   ├── proker/               # Proker Generator components
│   ├── desa/                 # Desa Profile components
│   ├── poster/               # Poster components + templates
│   └── sertifikat/           # Sertifikat components
├── lib/
│   ├── proker-database.ts    # 42+ template proker
│   ├── proker-categories.ts  # 10 kategori bidang
│   ├── proker-pdf.ts         # PDF laporan generator
│   ├── desa-schema.ts        # Zod schema profil desa
│   ├── desa-html.ts          # HTML generator standalone
│   ├── poster-types.ts       # 6 poster template registry
│   ├── poster-export.ts      # PNG + PDF export
│   ├── sertifikat-types.ts   # Types + template registry
│   ├── sertifikat-pdf.ts     # 4 template sertifikat renderer
│   ├── sertifikat-bulk.ts    # JSZip bulk generator
│   ├── sertifikat-csv.ts     # PapaParse wrapper
│   ├── image-utils.ts        # FileReader → base64
│   └── utils.ts              # cn() Tailwind merge helper
└── public/                   # Static assets
```

## 🤝 Kontribusi

PR dan issue sangat diterima — terutama dari mahasiswa KKN yang punya pengalaman lapangan.

### Tambah template proker baru

Edit `lib/proker-database.ts`. Append entry baru:

```ts
{
  id: "bidang-NN",
  title: "Nama Proker",
  categories: ["pertanian", "pemberdayaan"],  // 1+ kategori
  tagline: "1-line hook",
  description: "Deskripsi 2-3 kalimat",
  objective: "Tujuan utama",
  target: "Siapa pesertanya",
  duration: "mingguan",                        // harian | mingguan | 2-minggu | bulanan | berkelanjutan
  durationLabel: "1 minggu",
  budget: "rendah",                            // rendah | sedang | tinggi
  budgetEstimate: "Rp 300.000 – 500.000",
  requirements: ["Alat 1", "Alat 2"],
  steps: ["Step 1", "Step 2"],
  outputs: ["Output 1", "Output 2"],
  indicators: ["Indikator 1"],
}
```

### Tambah template poster

1. Buat komponen baru di `components/poster/templates/Nama.tsx` (ikut pola yang sudah ada — accept `PosterContent` props).
2. Register di `lib/poster-types.ts` → append ke `POSTER_TEMPLATES` array.
3. Tambah ke switch di `components/poster/templates/index.tsx`.

### Tambah template sertifikat

1. Tulis render function baru di `lib/sertifikat-pdf.ts` ikut signature `(L: Layout, setup: SertifikatSetup, p: Participant) => void`.
2. Register di `lib/sertifikat-types.ts` → append ke `SERTIFIKAT_TEMPLATES`.
3. Wire ke switch di `generateSertifikatPdf()`.

### Code style

- TypeScript strict mode
- ESLint via `npm run lint`
- Prefer composition over abstraction
- Generic copy — gak boleh hard-code nama universitas tertentu

## 📜 License

[MIT License](LICENSE) — bebas pakai, modifikasi, deploy ulang dengan atau tanpa atribusi.

## ☕ Acknowledgments

Dibuat dengan ☕ untuk mahasiswa KKN Indonesia. Buat lu yang lagi ribet sama administrasi proker, profil desa, poster, dan sertifikat — semoga toolkit ini bikin kerja lapangan lu lebih ringan.

Kalau toolkit ini bantu KKN lu, share ke kelompok lain. Itu yang paling berarti.

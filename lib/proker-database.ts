import type { BidangId, PotensiTag } from "./proker-bidang";

export type Budget = "rendah" | "sedang" | "tinggi";
export type Duration = "harian" | "mingguan" | "2-minggu" | "bulanan" | "berkelanjutan";

/**
 * Template proker.
 *
 * String fields support placeholder tokens that are interpolated at render time:
 *   {NAMA_DESA}, {DESA}, {KECAMATAN}, {KABUPATEN}, {PROVINSI}
 */
export type Proker = {
  id: string;
  title: string;
  bidang: BidangId;
  potensi: PotensiTag[];
  tagline: string;
  description: string;
  objective: string;
  target: string;
  duration: Duration;
  durationLabel: string;
  budget: Budget;
  budgetEstimate: string;
  requirements: string[];
  steps: string[];
  outputs: string[];
  indicators: string[];
};

const DL: Record<Duration, string> = {
  harian: "1 hari (event)",
  mingguan: "1 minggu",
  "2-minggu": "2 minggu",
  bulanan: "1 bulan",
  berkelanjutan: "Berkelanjutan",
};

export const PROKER_DATABASE: Proker[] = [
  // ─── Pertanian (5) ────────────────────────────────────────────
  {
    id: "tani-01",
    title: "Pelatihan Hidroponik Sederhana",
    bidang: "ekonomi",
    potensi: ["pertanian", "pemberdayaan"],
    tagline: "Bertani di lahan sempit pakai botol bekas",
    description:
      "Workshop praktis budidaya sayuran (kangkung, sawi, selada) dengan sistem hidroponik wick menggunakan barang bekas. Cocok untuk warga {NAMA_DESA} yang punya halaman terbatas.",
    objective:
      "Meningkatkan kemandirian pangan rumah tangga di {NAMA_DESA} dan memberi alternatif penghasilan tambahan dari budidaya skala kecil.",
    target: "Ibu PKK, Karang Taruna, atau warga umum (20–30 orang)",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "rendah",
    budgetEstimate: "Rp 300.000 – 500.000",
    requirements: [
      "Botol/jerigen plastik bekas",
      "Rockwool atau spons",
      "Benih sayuran cepat panen",
      "Nutrisi AB Mix (atau alternatif organik)",
      "Tempat workshop (balai desa/rumah warga)",
    ],
    steps: [
      "Survey warga {NAMA_DESA} yang berminat dan inventarisasi lahan",
      "Sosialisasi konsep hidroponik dan demo perakitan",
      "Praktek bersama merakit instalasi dari botol bekas",
      "Penanaman benih dan pengaturan nutrisi",
      "Pendampingan rutin sampai panen pertama (3–4 minggu)",
    ],
    outputs: [
      "Modul panduan hidroponik (PDF)",
      "Instalasi hidroponik di minimal 10 rumah",
      "Dokumentasi proses dari semai hingga panen",
    ],
    indicators: [
      "≥80% peserta berhasil panen sayuran",
      "Minimal 10 rumah memiliki instalasi aktif",
      "Tingkat keberlanjutan pasca-KKN ≥3 bulan",
    ],
  },
  {
    id: "tani-02",
    title: "Pembuatan Pupuk Organik Cair (POC)",
    bidang: "ekonomi",
    potensi: ["pertanian", "sanitasi"],
    tagline: "Sampah dapur jadi pupuk premium",
    description:
      "Pelatihan fermentasi limbah dapur (kulit buah, sayur, nasi basi) menjadi pupuk organik cair siap pakai untuk tanaman dan sayuran di {NAMA_DESA}.",
    objective:
      "Mengurangi limbah organik rumah tangga di {NAMA_DESA} sekaligus menyediakan pupuk gratis untuk petani dan ibu rumah tangga.",
    target: "Petani, ibu rumah tangga, kelompok tani (15–25 orang)",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "rendah",
    budgetEstimate: "Rp 150.000 – 300.000",
    requirements: [
      "Drum plastik 30L atau jerigen bekas",
      "EM4 atau MOL (mikroorganisme lokal)",
      "Gula merah / molase",
      "Limbah organik dari peserta",
      "Modul cetak takaran fermentasi",
    ],
    steps: [
      "Sosialisasi manfaat dan cara kerja POC",
      "Demo pembuatan starter MOL dari nasi basi",
      "Praktek fermentasi limbah dapur",
      "Tunggu 14 hari, cek hasil, dan demo aplikasi",
      "Dokumentasi dan distribusi modul",
    ],
    outputs: [
      "Modul resep POC variasi",
      "Minimal 5 fermentor aktif di rumah warga",
      "Stok POC awal untuk dibagi ke petani",
    ],
    indicators: [
      "Peserta mampu membuat POC mandiri",
      "Pengurangan limbah dapur yang dibakar/dibuang",
      "POC diaplikasikan ke minimal 20 plot tanam",
    ],
  },
  {
    id: "tani-03",
    title: "Demplot Tanaman Toga (Tanaman Obat Keluarga)",
    bidang: "kesehatan",
    potensi: ["pertanian", "kesehatan", "pemberdayaan"],
    tagline: "Apotek hidup di halaman rumah",
    description:
      "Pendirian dan perawatan kebun TOGA percontohan berisi 10–15 jenis tanaman obat umum (jahe, kunyit, sirih, kumis kucing, dll) di area publik {NAMA_DESA}.",
    objective:
      "Memperkenalkan kembali tanaman obat tradisional dan menyediakan akses gratis bagi warga {NAMA_DESA} untuk pengobatan ringan.",
    target: "Warga umum, ibu PKK, posyandu (open access)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 500.000 – 1.000.000",
    requirements: [
      "Lahan minimal 4x4 meter di balai desa/masjid",
      "Bibit 10–15 jenis TOGA",
      "Media tanam, polybag, pagar pembatas",
      "Papan nama tanaman + manfaatnya",
      "Tim relawan perawatan",
    ],
    steps: [
      "Identifikasi lokasi dan kerjasama dengan perangkat {NAMA_DESA}",
      "Pengadaan bibit (kerjasama dinas pertanian)",
      "Penataan demplot dan pemasangan signage",
      "Penanaman bersama warga + Karang Taruna",
      "Pelatihan perawatan ke tim relawan lokal",
    ],
    outputs: [
      "Demplot TOGA dengan 10–15 jenis tanaman",
      "Buku saku manfaat & resep ramuan TOGA",
      "SK relawan perawatan TOGA",
    ],
    indicators: [
      "Demplot tumbuh subur 3 bulan pasca-KKN",
      "Buku saku terdistribusi ke ≥50 KK",
      "Minimal 1 tim relawan aktif",
    ],
  },
  {
    id: "tani-04",
    title: "Penyuluhan Hama & Pestisida Nabati",
    bidang: "ekonomi",
    potensi: ["pertanian"],
    tagline: "Atasi hama tanpa racun kimia",
    description:
      "Sosialisasi identifikasi hama umum dan praktek pembuatan pestisida nabati dari daun sirsak, mimba, atau bawang putih untuk petani di {NAMA_DESA}.",
    objective:
      "Mengurangi ketergantungan petani {NAMA_DESA} pada pestisida kimia dan menekan biaya produksi pertanian.",
    target: "Kelompok tani, petani aktif (15–30 orang)",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 400.000",
    requirements: [
      "Materi presentasi & sampel bahan nabati",
      "Blender atau alat tumbuk",
      "Sprayer manual",
      "Konsumsi peserta",
    ],
    steps: [
      "Koordinasi dengan PPL/kelompok tani",
      "Presentasi materi hama-penyakit",
      "Demo dan praktek pembuatan pestisida nabati",
      "Distribusi resep dan dokumentasi",
    ],
    outputs: [
      "Leaflet resep pestisida nabati",
      "Demo botol pestisida nabati siap pakai",
      "Daftar hadir & dokumentasi",
    ],
    indicators: [
      "≥70% peserta paham identifikasi hama dasar",
      "Minimal 5 petani mengadopsi pestisida nabati",
    ],
  },
  {
    id: "tani-05",
    title: "Vertikultur untuk Lahan Pekarangan",
    bidang: "ekonomi",
    potensi: ["pertanian", "pemberdayaan"],
    tagline: "Sayuran vertikal, halaman tetap rapi",
    description:
      "Pemanfaatan pekarangan sempit di {NAMA_DESA} dengan teknik vertikultur menggunakan paralon, ember tingkat, atau pot susun untuk budidaya sayur dan rempah.",
    objective:
      "Meningkatkan diversifikasi pangan rumah tangga di area {NAMA_DESA} dengan lahan terbatas.",
    target: "Ibu rumah tangga, ibu PKK (15–25 orang)",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 700.000",
    requirements: [
      "Paralon PVC 4 inch atau ember bekas",
      "Bibit sayuran (sawi, bayam, kangkung)",
      "Pupuk dan media tanam",
      "Modul perawatan",
    ],
    steps: [
      "Sosialisasi konsep vertikultur",
      "Praktek pembuatan instalasi 2–3 model",
      "Penanaman bibit bersama",
      "Pendampingan perawatan dan panen",
    ],
    outputs: [
      "Modul vertikultur",
      "Instalasi vertikultur di minimal 10 rumah",
      "Dokumentasi panen",
    ],
    indicators: [
      "≥80% peserta menyelesaikan instalasi",
      "Minimal 3 jenis sayur dipanen per rumah",
    ],
  },

  // ─── UMKM (5) ─────────────────────────────────────────────────
  {
    id: "umkm-01",
    title: "Pendampingan Branding & Packaging UMKM",
    bidang: "ekonomi",
    potensi: ["umkm", "digital"],
    tagline: "Naikkan kelas produk lokal lewat kemasan",
    description:
      "Pendampingan UMKM lokal di {NAMA_DESA} untuk re-design logo, label, dan kemasan produk supaya lebih layak dipasarkan online dan masuk toko modern.",
    objective:
      "Meningkatkan nilai jual produk UMKM {NAMA_DESA} dan memperluas pasar lewat tampilan profesional.",
    target: "5–10 pelaku UMKM terpilih",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 500.000 – 1.500.000",
    requirements: [
      "Tim desain grafis (anggota KKN dengan skill desain)",
      "Aplikasi Canva/Figma",
      "Sample kemasan",
      "Vendor cetak label lokal",
    ],
    steps: [
      "Pemetaan UMKM di {NAMA_DESA} dan seleksi peserta",
      "Wawancara karakteristik produk & target pasar",
      "Drafting konsep logo & label",
      "Revisi bersama pemilik UMKM",
      "Produksi label cetak + serah-terima file siap pakai",
    ],
    outputs: [
      "Logo & label baru untuk 5–10 produk UMKM",
      "File desain editable (.svg/.pdf)",
      "Panduan singkat pakai Canva untuk update mandiri",
    ],
    indicators: [
      "≥5 UMKM mendapat redesign final",
      "≥3 UMKM melaporkan respon positif pasar",
    ],
  },
  {
    id: "umkm-02",
    title: "Workshop Foto Produk dengan HP",
    bidang: "digital",
    potensi: ["umkm", "digital"],
    tagline: "Foto jualan estetik modal HP",
    description:
      "Pelatihan teknik foto produk sederhana menggunakan smartphone — pencahayaan natural, komposisi, background DIY, dan editing dasar untuk pelaku UMKM {NAMA_DESA}.",
    objective:
      "Membantu UMKM {NAMA_DESA} tampil profesional di marketplace dan media sosial tanpa biaya tinggi.",
    target: "Pelaku UMKM, ibu PKK kewirausahaan (15–25 orang)",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 400.000",
    requirements: [
      "Smartphone peserta",
      "Background paper/kain putih",
      "Lampu/sumber cahaya natural",
      "Aplikasi editing gratis (Snapseed, Lightroom mobile)",
    ],
    steps: [
      "Sosialisasi pentingnya foto produk",
      "Demo pencahayaan & komposisi",
      "Praktek foto produk masing-masing peserta",
      "Sesi editing dan posting ke marketplace",
    ],
    outputs: [
      "Modul foto produk",
      "Minimal 3 foto produk per peserta",
      "Dokumentasi posting hasil",
    ],
    indicators: [
      "≥80% peserta menghasilkan foto produk layak post",
      "Peningkatan engagement di akun UMKM",
    ],
  },
  {
    id: "umkm-03",
    title: "Onboarding UMKM ke Marketplace (Shopee/Tokopedia)",
    bidang: "digital",
    potensi: ["umkm", "digital"],
    tagline: "UMKM offline, naik kelas jadi online seller",
    description:
      "Pendampingan satu-per-satu untuk UMKM {NAMA_DESA} membuka toko di marketplace, setup produk, atur pengiriman, dan strategi promosi awal.",
    objective:
      "Memperluas pasar UMKM {NAMA_DESA} ke skala nasional dan menambah saluran penjualan baru.",
    target: "5–10 UMKM siap online",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 500.000",
    requirements: [
      "Smartphone & koneksi data peserta",
      "KTP & rekening bank peserta",
      "Foto produk yang sudah siap",
      "Modul step-by-step cetak",
    ],
    steps: [
      "Seleksi UMKM yang siap go-online",
      "Pendampingan registrasi akun marketplace",
      "Upload produk pertama (3–5 item)",
      "Setup ongkir, voucher, dan deskripsi produk",
      "Simulasi orderan dan packing",
    ],
    outputs: [
      "Akun marketplace aktif untuk 5–10 UMKM",
      "Modul panduan operasional",
      "Logbook pertumbuhan akun (2 minggu)",
    ],
    indicators: [
      "Minimal 5 UMKM mempunyai toko marketplace aktif",
      "Minimal 1 transaksi nyata sebelum KKN selesai",
    ],
  },
  {
    id: "umkm-04",
    title: "Pelatihan Pembukuan Sederhana UMKM",
    bidang: "ekonomi",
    potensi: ["umkm", "pemberdayaan"],
    tagline: "Pisahin uang dapur dan uang dagang",
    description:
      "Workshop praktis pencatatan keuangan UMKM menggunakan template Excel/Google Sheets atau buku tulis. Fokus: kas masuk, kas keluar, laba kotor. Untuk pelaku UMKM di {NAMA_DESA}.",
    objective:
      "Membantu UMKM {NAMA_DESA} memahami kondisi finansial usahanya dan menyiapkan diri untuk akses pembiayaan.",
    target: "Pelaku UMKM aktif (15–25 orang)",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 150.000 – 300.000",
    requirements: [
      "Template pembukuan cetak",
      "Smartphone (opsional)",
      "Modul contoh kasus lokal",
      "Konsumsi peserta",
    ],
    steps: [
      "Sosialisasi pentingnya pembukuan",
      "Demo cara mencatat transaksi harian",
      "Praktek dengan studi kasus",
      "Pendampingan 1 minggu pasca-pelatihan",
    ],
    outputs: [
      "Template pembukuan cetak/digital",
      "Modul UMKM-friendly",
      "Buku catatan terisi minimal 7 hari",
    ],
    indicators: [
      "≥70% peserta rutin mencatat selama 1 minggu",
      "Minimal 3 UMKM lapor laba bersih akurat",
    ],
  },
  {
    id: "umkm-05",
    title: "Pendampingan Perizinan NIB & PIRT",
    bidang: "ekonomi",
    potensi: ["umkm"],
    tagline: "Usaha resmi, akses ke modal & pasar lebih luas",
    description:
      "Pendampingan UMKM {NAMA_DESA} untuk mengurus Nomor Induk Berusaha (NIB) lewat OSS dan sertifikat PIRT untuk produk makanan-minuman.",
    objective:
      "Memperkuat legalitas UMKM di {NAMA_DESA} agar bisa masuk pasar yang lebih besar dan akses kredit.",
    target: "5–10 UMKM yang siap formalisasi",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 300.000 – 700.000",
    requirements: [
      "KTP, KK, NPWP peserta",
      "Foto lokasi usaha",
      "Akses ke OSS.go.id",
      "Koordinasi dengan dinas setempat",
    ],
    steps: [
      "Sosialisasi NIB & PIRT",
      "Pengumpulan dokumen UMKM",
      "Pendampingan registrasi OSS",
      "Koordinasi dengan dinas {KABUPATEN} untuk PIRT",
      "Penyerahan dokumen ke UMKM",
    ],
    outputs: [
      "Minimal 5 NIB terbit",
      "Pengajuan PIRT untuk produk eligible",
      "Modul perizinan UMKM",
    ],
    indicators: [
      "≥5 UMKM punya NIB sah",
      "≥2 UMKM dalam proses PIRT",
    ],
  },

  // ─── Pendidikan (5) ───────────────────────────────────────────
  {
    id: "edu-01",
    title: "Bimbel Calistung untuk Anak SD",
    bidang: "pendidikan",
    potensi: ["pendidikan"],
    tagline: "Tutoring sore di balai/musholla",
    description:
      "Bimbingan belajar membaca, menulis, berhitung untuk siswa SD kelas 1–3 di {NAMA_DESA} yang masih kesulitan dasar literasi-numerasi.",
    objective:
      "Membantu siswa {NAMA_DESA} mengejar ketertinggalan akademik dan menumbuhkan minat belajar.",
    target: "Siswa SD kelas 1–3 (20–40 anak)",
    duration: "berkelanjutan",
    durationLabel: DL.berkelanjutan,
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 400.000",
    requirements: [
      "Tempat (balai, musholla, atau ruang sekolah)",
      "Alat tulis & buku peraga",
      "Modul materi sesuai jenjang",
      "Jadwal mingguan tetap",
    ],
    steps: [
      "Asesmen awal kemampuan siswa",
      "Pengelompokan berdasarkan level",
      "Bimbel rutin 2–3x seminggu (1–1.5 jam/sesi)",
      "Evaluasi mingguan dan reward",
      "Penyerahan kelas ke Karang Taruna/relawan lokal",
    ],
    outputs: [
      "Modul bimbel sesuai level",
      "Logbook progress per anak",
      "Tim relawan lokal terlatih",
    ],
    indicators: [
      "≥80% anak menunjukkan progress akademik",
      "Tim relawan melanjutkan ≥1 bulan pasca-KKN",
    ],
  },
  {
    id: "edu-02",
    title: "Taman Baca Mini di Desa",
    bidang: "pendidikan",
    potensi: ["pendidikan", "budaya"],
    tagline: "Sudut baca untuk anak dan remaja desa",
    description:
      "Pendirian sudut baca / taman baca masyarakat (TBM) sederhana di {NAMA_DESA} berisi buku-buku donasi untuk anak SD dan remaja.",
    objective:
      "Membangun budaya literasi di {NAMA_DESA} dan menyediakan akses bacaan gratis.",
    target: "Anak SD dan remaja desa",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 500.000 – 1.000.000",
    requirements: [
      "Lokasi (sudut balai/PKK/rumah relawan)",
      "Rak buku sederhana",
      "Donasi buku (kerjasama TBM kota/penerbit)",
      "Tim relawan jaga & manajer TBM",
    ],
    steps: [
      "Identifikasi lokasi dan koordinasi perangkat {NAMA_DESA}",
      "Kampanye donasi buku via medsos/kampus",
      "Penataan rak & inventarisasi buku",
      "Soft launching dengan acara baca bersama",
      "Pelatihan tim relawan pengelola",
    ],
    outputs: [
      "TBM dengan minimal 200 buku",
      "Sistem peminjaman sederhana",
      "Tim pengelola lokal",
    ],
    indicators: [
      "TBM aktif minimal 3 hari/minggu",
      "Minimal 30 pengunjung/bulan",
    ],
  },
  {
    id: "edu-03",
    title: "Kelas Inspirasi: Profesi di Mata Anak",
    bidang: "pendidikan",
    potensi: ["pendidikan"],
    tagline: "Bawa profesi ke ruang kelas SD",
    description:
      "Event satu hari di SD {NAMA_DESA}, mengundang relawan dari berbagai profesi (dokter, insinyur, polisi, petani, dll) untuk berbagi cerita ke siswa.",
    objective:
      "Memperluas wawasan profesi siswa {NAMA_DESA} dan menumbuhkan cita-cita.",
    target: "Siswa SD kelas 4–6",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "sedang",
    budgetEstimate: "Rp 500.000 – 1.000.000",
    requirements: [
      "Kerjasama dengan SD setempat",
      "Minimal 5 relawan profesi",
      "Materi kelas + props",
      "Konsumsi & souvenir relawan",
    ],
    steps: [
      "Koordinasi dengan kepala sekolah",
      "Rekrutmen relawan profesi (alumni/kenalan)",
      "Brief relawan tentang teknik komunikasi anak",
      "Eksekusi kelas inspirasi (2–3 sesi/kelas)",
      "Sesi refleksi & pengumpulan dokumentasi",
    ],
    outputs: [
      "Event terlaksana di minimal 4 kelas",
      "Dokumentasi foto & video",
      "Surat tugas relawan",
    ],
    indicators: [
      "≥150 siswa terjangkau",
      "≥80% siswa bisa menyebut 1 profesi baru",
    ],
  },
  {
    id: "edu-04",
    title: "Pelatihan Komputer Dasar untuk Remaja",
    bidang: "digital",
    potensi: ["pendidikan", "digital"],
    tagline: "Ngetik, browsing, kirim email — modal kerja",
    description:
      "Pelatihan IT dasar untuk remaja {NAMA_DESA}: Microsoft Word, browsing aman, email, dan pengenalan ke skill yang relevan untuk dunia kerja modern.",
    objective:
      "Mempersiapkan remaja {NAMA_DESA} menghadapi tuntutan literasi digital di dunia kerja.",
    target: "Remaja usia 14–22 (15–25 orang)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 300.000 – 700.000",
    requirements: [
      "Laptop (minimal 5 unit, bisa dari peserta/balai)",
      "Modul cetak/digital",
      "Listrik & koneksi internet",
      "Snack & sertifikat",
    ],
    steps: [
      "Asesmen kemampuan awal peserta",
      "Sesi 1: Pengenalan komputer & file management",
      "Sesi 2: MS Word praktis (CV, surat lamaran)",
      "Sesi 3: Internet, email, dan keamanan online",
      "Sertifikasi mini di akhir",
    ],
    outputs: [
      "Modul cetak",
      "Sertifikat peserta",
      "Portofolio CV digital per peserta",
    ],
    indicators: [
      "≥80% peserta bisa bikin CV mandiri",
      "≥70% peserta punya email aktif",
    ],
  },
  {
    id: "edu-05",
    title: "Lomba Cerdas Cermat & Edukatif HUT RI",
    bidang: "pendidikan",
    potensi: ["pendidikan", "budaya"],
    tagline: "Acara 17-an yang bukan cuma lomba makan kerupuk",
    description:
      "Rangkaian lomba bertema pendidikan dan kebangsaan dalam rangka HUT RI di {NAMA_DESA}: cerdas cermat, mewarnai, puisi, ranking 1. Cocok untuk slot KKN Juli–Agustus.",
    objective:
      "Meningkatkan kebersamaan dan nasionalisme di {NAMA_DESA} sambil memperkaya wawasan akademik anak.",
    target: "Anak SD–SMP desa",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 700.000 – 1.500.000",
    requirements: [
      "Hadiah lomba",
      "Tempat (sekolah/balai/lapangan)",
      "Soal & jadwal lomba",
      "Konsumsi peserta & juri",
    ],
    steps: [
      "Koordinasi dengan Karang Taruna & perangkat desa",
      "Promosi dan pendaftaran peserta",
      "Penyusunan soal & technical meeting",
      "Hari H: eksekusi lomba",
      "Penyerahan hadiah & dokumentasi",
    ],
    outputs: [
      "Event terlaksana sukses",
      "Dokumentasi & laporan",
      "Daftar pemenang per kategori",
    ],
    indicators: [
      "≥100 peserta dari berbagai usia",
      "Antusiasme positif (testimoni warga)",
    ],
  },

  // ─── Kesehatan (5) ────────────────────────────────────────────
  {
    id: "sehat-01",
    title: "Penyuluhan PHBS (Perilaku Hidup Bersih & Sehat)",
    bidang: "kesehatan",
    potensi: ["kesehatan"],
    tagline: "Cuci tangan, gosok gigi, kebiasaan kecil dampak besar",
    description:
      "Sosialisasi PHBS rumah tangga di {NAMA_DESA} dengan fokus cuci tangan pakai sabun, gosok gigi yang benar, dan kebersihan lingkungan rumah.",
    objective:
      "Mencegah penyakit menular dan meningkatkan derajat kesehatan masyarakat {NAMA_DESA}.",
    target: "Anak SD, ibu PKK, posyandu",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 500.000",
    requirements: [
      "Sabun & sikat gigi (sebagai souvenir/demo)",
      "Poster PHBS",
      "Model gigi (opsional)",
      "Video edukasi",
    ],
    steps: [
      "Koordinasi dengan SD & posyandu",
      "Sosialisasi materi PHBS",
      "Demo cuci tangan 6 langkah & gosok gigi",
      "Praktek bersama peserta",
      "Distribusi souvenir & poster",
    ],
    outputs: [
      "Poster PHBS terpajang di SD/posyandu",
      "Dokumentasi sesi",
      "Distribusi paket cuci tangan",
    ],
    indicators: [
      "≥150 anak SD edukasi PHBS",
      "Pemasangan minimal 5 poster PHBS",
    ],
  },
  {
    id: "sehat-02",
    title: "Posyandu Balita & Lansia Bersama Kader",
    bidang: "kesehatan",
    potensi: ["kesehatan"],
    tagline: "Bantu kader posyandu kerja lebih efisien",
    description:
      "Pendampingan kegiatan posyandu rutin di {NAMA_DESA}: penimbangan, pengukuran, imunisasi (oleh nakes), dan input data ke ePPGBM.",
    objective:
      "Mendukung sistem posyandu {NAMA_DESA} dan memperbaharui data kesehatan balita-lansia.",
    target: "Balita, ibu hamil, lansia di posyandu desa",
    duration: "berkelanjutan",
    durationLabel: DL.berkelanjutan,
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 400.000",
    requirements: [
      "Kerjasama dengan bidan desa & kader",
      "Timbangan, microtoise, pengukur lila",
      "Buku KIA peserta",
      "Konsumsi PMT",
    ],
    steps: [
      "Koordinasi awal dengan bidan & kader",
      "Hadir di posyandu rutin (1x/bulan x 2)",
      "Membantu meja 1–5 posyandu",
      "Membantu input data ke ePPGBM",
      "Briefing tindak lanjut untuk kader",
    ],
    outputs: [
      "Data posyandu terupdate",
      "Laporan PMT terdistribusi",
      "Dokumentasi kegiatan",
    ],
    indicators: [
      "≥90% balita target tertimbang",
      "Data ePPGBM terupdate di periode KKN",
    ],
  },
  {
    id: "sehat-03",
    title: "Edukasi & Skrining Stunting Mandiri",
    bidang: "kesehatan",
    potensi: ["kesehatan", "pemberdayaan"],
    tagline: "Cegah stunting sejak dalam kandungan",
    description:
      "Sosialisasi pencegahan stunting di {NAMA_DESA} kepada calon pengantin, ibu hamil, dan ibu balita, dilanjutkan demo masakan tinggi gizi murah.",
    objective:
      "Mengurangi prevalensi stunting di {NAMA_DESA} melalui edukasi pola asuh dan gizi.",
    target: "Catin, ibu hamil, ibu balita, kader kesehatan",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 800.000",
    requirements: [
      "Materi presentasi stunting",
      "Bahan masakan untuk demo",
      "Buku resep gizi murah",
      "Konsumsi peserta",
    ],
    steps: [
      "Koordinasi dengan bidan & kader",
      "Sesi 1: Edukasi stunting & 1000 HPK",
      "Sesi 2: Demo masakan tinggi protein murah",
      "Sesi 3: Skrining mini balita (BB/U, TB/U)",
      "Distribusi buku resep",
    ],
    outputs: [
      "Buku resep gizi murah",
      "Data skrining balita",
      "Materi cetak edukasi",
    ],
    indicators: [
      "≥50 ibu mendapat edukasi",
      "≥30 balita terskrining",
    ],
  },
  {
    id: "sehat-04",
    title: "Penyuluhan Mental Health untuk Remaja",
    bidang: "kesehatan",
    potensi: ["kesehatan", "pendidikan"],
    tagline: "Kesehatan mental: topik yang masih tabu di desa",
    description:
      "Sosialisasi kesadaran kesehatan mental untuk remaja {NAMA_DESA}: kenali emosi, kelola stress, cara cari bantuan profesional.",
    objective:
      "Membuka diskusi sehat tentang mental health di {NAMA_DESA} dan menyediakan rujukan layanan.",
    target: "Remaja SMP–SMA",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 500.000",
    requirements: [
      "Materi & narasumber (mahasiswa psikologi/konselor)",
      "Tempat (sekolah/balai)",
      "Modul self-care",
      "Daftar rujukan layanan",
    ],
    steps: [
      "Koordinasi dengan SMP/SMA setempat",
      "Sesi edukasi interaktif",
      "Roleplay & diskusi kelompok",
      "Pengenalan resource (hotline, puskesmas)",
      "Distribusi modul self-care",
    ],
    outputs: [
      "Modul self-care cetak",
      "Poster hotline kesehatan jiwa",
      "Dokumentasi sesi",
    ],
    indicators: [
      "≥80 remaja terpapar materi",
      "Minimal 1 rujukan ke layanan profesional",
    ],
  },
  {
    id: "sehat-05",
    title: "Pelatihan P3K untuk Karang Taruna",
    bidang: "kesehatan",
    potensi: ["kesehatan"],
    tagline: "First aid: skill dasar penyelamat nyawa",
    description:
      "Workshop pertolongan pertama untuk kecelakaan ringan, luka bakar, pingsan, dan CPR sederhana. Untuk anggota Karang Taruna dan relawan {NAMA_DESA}.",
    objective:
      "Meningkatkan kapasitas warga {NAMA_DESA} dalam pertolongan pertama sebelum ke fasilitas kesehatan.",
    target: "Karang Taruna, ibu PKK, relawan (15–25 orang)",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 800.000",
    requirements: [
      "Narasumber nakes/PMR",
      "Kit P3K demo",
      "Manekin CPR (opsional)",
      "Modul cetak",
    ],
    steps: [
      "Koordinasi dengan puskesmas / PMI",
      "Sesi teori (1.5 jam)",
      "Praktek balut luka, posisi pemulihan, CPR",
      "Simulasi kasus",
      "Distribusi kit P3K mini",
    ],
    outputs: [
      "Tim relawan terlatih P3K",
      "Modul P3K cetak",
      "Distribusi kit P3K ke posko desa",
    ],
    indicators: [
      "≥20 peserta lulus simulasi",
      "Tersedia kit P3K aktif di balai desa",
    ],
  },

  // ─── Lingkungan (4) ───────────────────────────────────────────
  {
    id: "ling-01",
    title: "Bank Sampah Desa",
    bidang: "lingkungan",
    potensi: ["sanitasi", "umkm"],
    tagline: "Sampah jadi tabungan",
    description:
      "Pendirian sistem bank sampah di {NAMA_DESA}: warga menabung sampah anorganik (plastik, kertas, logam) dan menerima uang dari hasil jual ke pengepul.",
    objective:
      "Mengurangi volume sampah TPA dan memberi insentif ekonomi dari pengelolaan sampah di {NAMA_DESA}.",
    target: "Warga umum desa (open membership)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 700.000 – 1.500.000",
    requirements: [
      "Tempat (balai/halaman PKK)",
      "Timbangan, karung, alat sortir",
      "Buku tabungan sampah",
      "Kerjasama pengepul lokal",
      "Tim pengelola (Karang Taruna/PKK)",
    ],
    steps: [
      "Sosialisasi konsep bank sampah",
      "MoU dengan pengepul",
      "Pendirian gedung sederhana & inventaris",
      "Launching: hari pertama menabung",
      "Pendampingan operasional 2 minggu",
    ],
    outputs: [
      "Bank sampah aktif",
      "SOP & buku tabungan",
      "Daftar nasabah awal (≥30 KK)",
    ],
    indicators: [
      "Minimal 30 KK terdaftar sebagai nasabah",
      "Bank sampah beroperasi konsisten",
      "Pendapatan terdistribusi ke nasabah",
    ],
  },
  {
    id: "ling-02",
    title: "Pembuatan Lubang Biopori",
    bidang: "lingkungan",
    potensi: ["sanitasi", "pertanian"],
    tagline: "Anti-banjir, sekaligus bikin kompos",
    description:
      "Pembuatan lubang resapan biopori di halaman warga {NAMA_DESA} untuk menyerap air hujan, mencegah genangan, dan menghasilkan kompos dari sampah organik.",
    objective:
      "Meningkatkan resapan air tanah di {NAMA_DESA} dan mengurangi limbah dapur ke TPA.",
    target: "Warga dengan halaman, ibu PKK",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 800.000",
    requirements: [
      "Alat bor biopori (sewa/beli)",
      "Pipa PVC 4 inch + tutup berlubang",
      "Limbah dapur untuk isian",
      "Modul",
    ],
    steps: [
      "Sosialisasi manfaat biopori",
      "Survey lokasi yang cocok di tiap rumah",
      "Demo pembuatan lubang biopori",
      "Praktek bareng warga (5–10 lubang/hari)",
      "Pendampingan pengisian & perawatan",
    ],
    outputs: [
      "Minimal 30 lubang biopori aktif",
      "Modul perawatan",
      "Stok kompos awal",
    ],
    indicators: [
      "≥30 lubang biopori di rumah warga",
      "Penurunan genangan air di area target",
    ],
  },
  {
    id: "ling-03",
    title: "Kampanye & Aksi Bersih Sungai/Saluran Air",
    bidang: "lingkungan",
    potensi: ["sanitasi"],
    tagline: "Gotong royong + edukasi sampah plastik",
    description:
      "Kegiatan kerja bakti pembersihan sungai/saluran irigasi/jalan di {NAMA_DESA}, dilanjutkan edukasi sampah plastik dan pemilahan sampah rumah tangga.",
    objective:
      "Meningkatkan kebersihan lingkungan {NAMA_DESA} dan menumbuhkan budaya pemilahan sampah.",
    target: "Warga umum, Karang Taruna, anak SD",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 300.000 – 600.000",
    requirements: [
      "Alat kebersihan (sapu, karung, gerobak)",
      "Spanduk kampanye",
      "Konsumsi peserta",
      "Tempat sampah pilah",
    ],
    steps: [
      "Koordinasi RT/RW & Karang Taruna",
      "Mobilisasi peserta via pengumuman",
      "Kerja bakti pagi (3 jam)",
      "Sesi edukasi singkat + pembagian tempat sampah",
      "Dokumentasi & laporan",
    ],
    outputs: [
      "Area bersih (sebelum-sesudah)",
      "Tempat sampah terdistribusi",
      "Dokumentasi acara",
    ],
    indicators: [
      "≥50 peserta aktif",
      "Volume sampah terkumpul (kg)",
    ],
  },
  {
    id: "ling-04",
    title: "Penyuluhan Air Bersih & Pembuatan Filter Sederhana",
    bidang: "lingkungan",
    potensi: ["sanitasi", "kesehatan"],
    tagline: "Air keruh → air layak konsumsi",
    description:
      "Edukasi air bersih dan praktek pembuatan filter air sederhana dari pipa PVC berisi pasir, arang, dan kerikil. Cocok untuk daerah {NAMA_DESA} dengan sumur keruh.",
    objective:
      "Meningkatkan akses air bersih di {NAMA_DESA} dan mengurangi penyakit berbasis air.",
    target: "Warga dengan sumur, ibu rumah tangga",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 800.000",
    requirements: [
      "Pipa PVC, pasir, arang, kerikil",
      "Modul cetak",
      "Alat ukur kualitas air sederhana",
    ],
    steps: [
      "Sosialisasi air bersih & penyakit terkait",
      "Demo perakitan filter",
      "Praktek bersama warga",
      "Pemasangan filter di rumah-rumah",
      "Evaluasi kualitas air sebelum-sesudah",
    ],
    outputs: [
      "Minimal 5 filter terpasang di rumah warga",
      "Modul cetak",
      "Dokumentasi hasil uji air",
    ],
    indicators: [
      "Penurunan kekeruhan air pada sumur target",
      "Peningkatan kepuasan air bersih warga",
    ],
  },

  // ─── Wisata (4) ───────────────────────────────────────────────
  {
    id: "wisata-01",
    title: "Pemetaan Potensi Wisata Desa",
    bidang: "ekonomi",
    potensi: ["wisata"],
    tagline: "Survei dan dokumentasikan apa yang bisa dijual",
    description:
      "Survey lapangan, dokumentasi foto/video, dan pemetaan potensi wisata {NAMA_DESA} (alam, budaya, kuliner) menjadi katalog destinasi.",
    objective:
      "Menyediakan baseline data wisata {NAMA_DESA} sebagai bahan promosi dan pengembangan.",
    target: "Perangkat desa, Pokdarwis (kalau ada)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 500.000",
    requirements: [
      "Kamera/HP berkualitas",
      "GPS / aplikasi peta",
      "Wawancara warga",
      "Software desain untuk katalog",
    ],
    steps: [
      "Wawancara perangkat desa & tokoh masyarakat",
      "Survey lapangan & dokumentasi",
      "Pemetaan titik wisata",
      "Penyusunan katalog (PDF/cetak)",
      "Penyerahan ke desa",
    ],
    outputs: [
      "Katalog wisata desa (PDF)",
      "Peta digital titik wisata",
      "Foto & video stock",
    ],
    indicators: [
      "Minimal 5 titik wisata terdokumentasi",
      "Katalog diterima desa untuk promosi",
    ],
  },
  {
    id: "wisata-02",
    title: "Pengelolaan Sosial Media Desa Wisata",
    bidang: "digital",
    potensi: ["wisata", "digital"],
    tagline: "Bikin akun Instagram desa kelihatan profesional",
    description:
      "Pembuatan dan pengelolaan awal akun Instagram/TikTok wisata {NAMA_DESA}: feed planning, content pillar, jadwal posting, dan engagement.",
    objective:
      "Memperluas jangkauan promosi wisata {NAMA_DESA} ke calon wisatawan via media sosial.",
    target: "Karang Taruna / Pokdarwis (5–10 orang inti)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "rendah",
    budgetEstimate: "Rp 200.000 – 400.000",
    requirements: [
      "Smartphone & data internet",
      "Aplikasi editing (Canva, CapCut)",
      "Konten stock dari pemetaan",
      "Jadwal & content calendar",
    ],
    steps: [
      "Audit akun yang ada (kalau ada)",
      "Workshop content strategy & feed planning",
      "Praktek bareng pembuatan 10 konten awal",
      "Posting & engagement selama 2 minggu",
      "Serah terima akses ke tim lokal",
    ],
    outputs: [
      "Akun aktif dengan 10–15 post",
      "Content calendar template",
      "Tim pengelola lokal terlatih",
    ],
    indicators: [
      "Minimal 200 follower dalam 2 minggu",
      "Engagement rate ≥3%",
    ],
  },
  {
    id: "wisata-03",
    title: "Penyusunan Paket Wisata & Itinerary",
    bidang: "ekonomi",
    potensi: ["wisata", "umkm"],
    tagline: "Wisatawan datang, mereka mau ngapain?",
    description:
      "Penyusunan paket wisata 1 hari / 2 hari 1 malam di {NAMA_DESA} (homestay, kuliner, atraksi) yang siap dipasarkan ke trip planner atau independen traveler.",
    objective:
      "Menyiapkan produk wisata {NAMA_DESA} yang siap dijual sehingga manfaat ekonomi merata ke warga.",
    target: "Pokdarwis, pemilik homestay, kuliner",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 300.000 – 700.000",
    requirements: [
      "Hasil pemetaan potensi wisata",
      "Kerjasama warga (kuliner, homestay)",
      "Template harga & itinerary",
    ],
    steps: [
      "Inventarisasi atraksi, akomodasi, kuliner",
      "Workshop penyusunan itinerary bersama warga",
      "Penetapan harga & profit-sharing",
      "Trial paket (uji coba dengan kelompok kecil)",
      "Revisi & finalisasi",
    ],
    outputs: [
      "Paket wisata 1H / 2H1M dengan harga jelas",
      "Itinerary cetak siap dipromosikan",
      "Skema bagi hasil tertulis",
    ],
    indicators: [
      "Minimal 2 paket wisata siap jual",
      "Minimal 1 trial paket terlaksana",
    ],
  },
  {
    id: "wisata-04",
    title: "Pembuatan Signage & Wayfinding Wisata",
    bidang: "infrastruktur",
    potensi: ["wisata", "infrastruktur"],
    tagline: "Wisatawan ga nyasar, foto-foto pun aesthetic",
    description:
      "Pembuatan plang penunjuk arah, signage destinasi, dan spot foto sederhana di titik-titik wisata {NAMA_DESA}.",
    objective:
      "Memperbaiki aksesibilitas wisata {NAMA_DESA} dan menambah daya tarik visual untuk wisatawan.",
    target: "Pokdarwis, perangkat desa",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "tinggi",
    budgetEstimate: "Rp 1.000.000 – 2.500.000",
    requirements: [
      "Kayu/seng cetak signage",
      "Cat & tukang lokal",
      "Desain plang (Canva/Figma)",
      "Izin perangkat desa",
    ],
    steps: [
      "Penentuan titik signage (hasil pemetaan)",
      "Desain visual signage",
      "Pembuatan/cetak fisik",
      "Pemasangan bareng warga lokal",
      "Soft launching & dokumentasi",
    ],
    outputs: [
      "Minimal 5 plang signage terpasang",
      "Minimal 1 spot foto baru",
      "Dokumentasi pemasangan",
    ],
    indicators: [
      "Wisatawan dapat dengan mudah menemukan titik",
      "Spot foto digunakan & di-tag di medsos",
    ],
  },

  // ─── Digital (3) ──────────────────────────────────────────────
  {
    id: "tek-01",
    title: "Pembuatan Website Profil Desa",
    bidang: "digital",
    potensi: ["digital", "wisata"],
    tagline: "Desa punya alamat online sendiri",
    description:
      "Pembuatan website statis profil {NAMA_DESA} berisi data demografi, geografi, potensi, kontak, dan berita. Hosting gratis di Netlify/Vercel.",
    objective:
      "Meningkatkan visibilitas {NAMA_DESA} di internet untuk wisatawan, investor, dan pemerintah.",
    target: "Perangkat desa",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "rendah",
    budgetEstimate: "Rp 100.000 – 300.000 (domain opsional)",
    requirements: [
      "Tim KKN dengan skill web dasar",
      "Konten profil desa (teks + foto)",
      "Hosting gratis (Netlify/Vercel)",
      "Domain opsional",
    ],
    steps: [
      "Wawancara perangkat {NAMA_DESA} untuk konten",
      "Pengumpulan foto, peta, data statistik",
      "Pembuatan website (template/coding)",
      "Hosting & DNS setup",
      "Training maintenance ke staff desa",
    ],
    outputs: [
      "Website live & accessible",
      "Manual maintenance",
      "Login & akses ke admin",
    ],
    indicators: [
      "Website online minimal 1 bulan pasca-KKN",
      "Minimal 1 update konten oleh staff lokal",
    ],
  },
  {
    id: "tek-02",
    title: "Digitalisasi Arsip Desa",
    bidang: "digital",
    potensi: ["digital", "infrastruktur"],
    tagline: "Dokumen fisik → file digital terstruktur",
    description:
      "Scanning dan pengorganisasian arsip {NAMA_DESA} (surat keputusan, surat masuk, dokumen warga) ke Google Drive dengan struktur folder dan penamaan konsisten.",
    objective:
      "Memudahkan pencarian dokumen {NAMA_DESA} dan mencegah kehilangan arsip fisik.",
    target: "Perangkat desa",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "rendah",
    budgetEstimate: "Rp 100.000 – 300.000",
    requirements: [
      "Scanner / HP dengan aplikasi scan",
      "Akun Google Drive desa",
      "Sistem penamaan file",
      "Konsumsi tim",
    ],
    steps: [
      "Inventarisasi arsip yang ada",
      "Setup folder Google Drive",
      "Scanning batch (per jenis dokumen)",
      "Penamaan & tagging file",
      "Training pengelolaan ke staff",
    ],
    outputs: [
      "Drive arsip terstruktur",
      "SOP penamaan file",
      "Staff terlatih mengupload arsip baru",
    ],
    indicators: [
      "Minimal 200 dokumen ter-scan",
      "Staff bisa upload arsip baru mandiri",
    ],
  },
  {
    id: "tek-03",
    title: "Literasi Anti-Hoax untuk Bapak/Ibu",
    bidang: "digital",
    potensi: ["digital"],
    tagline: "Cek dulu sebelum forward",
    description:
      "Sosialisasi cara mengidentifikasi hoax di WhatsApp / Facebook untuk warga lanjut usia di {NAMA_DESA}. Tips cek fakta sederhana dan cara melapor.",
    objective:
      "Mengurangi penyebaran hoax di {NAMA_DESA}, khususnya pada lansia.",
    target: "Bapak/ibu warga, lansia (15–30 orang)",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 150.000 – 300.000",
    requirements: [
      "Materi presentasi & contoh hoax",
      "Smartphone peserta",
      "Snack & souvenir",
    ],
    steps: [
      "Koordinasi dengan RW/PKK",
      "Sesi sosialisasi interaktif",
      "Demo cara cek fakta di Google/Turn Back Hoax",
      "Praktek bersama peserta",
      "Distribusi infografis",
    ],
    outputs: [
      "Infografis cetak",
      "Dokumentasi sesi",
      "Daftar hadir peserta",
    ],
    indicators: [
      "≥20 peserta paham cara cek hoax",
      "Peserta bisa simulasi cek 1 berita",
    ],
  },

  // ─── Pemberdayaan (masuk ekonomi & kesehatan) ─────────────────
  {
    id: "pemb-01",
    title: "Pelatihan Kewirausahaan Ibu Rumah Tangga",
    bidang: "ekonomi",
    potensi: ["pemberdayaan", "umkm"],
    tagline: "Dari ibu rumah tangga jadi pengusaha rumahan",
    description:
      "Pelatihan keterampilan dan ide usaha rumahan untuk ibu PKK {NAMA_DESA}: kue kering, keripik, jahit, jasa antar makanan, dll.",
    objective:
      "Membuka peluang ekonomi tambahan bagi ibu rumah tangga di {NAMA_DESA}.",
    target: "Ibu PKK, ibu rumah tangga (15–25 orang)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 500.000 – 1.200.000",
    requirements: [
      "Narasumber praktisi UMKM perempuan",
      "Bahan praktek (sesuai topik)",
      "Modul cetak",
      "Konsumsi & sertifikat",
    ],
    steps: [
      "Survey minat & kebutuhan",
      "Penentuan 2–3 topik utama",
      "Workshop praktek per topik",
      "Pendampingan rencana usaha individu",
      "Showcase produk peserta",
    ],
    outputs: [
      "Modul per topik",
      "Sertifikat peserta",
      "Minimal 3 ibu memulai usaha kecil",
    ],
    indicators: [
      "≥80% peserta hadir penuh",
      "Minimal 3 peserta mulai jualan dalam 1 bulan",
    ],
  },
  {
    id: "pemb-02",
    title: "Sosialisasi Anti-KDRT & Perlindungan Anak",
    bidang: "kesehatan",
    potensi: ["pemberdayaan", "kesehatan"],
    tagline: "Diskusi sehat soal isu yang sering ditutupi",
    description:
      "Sosialisasi pencegahan kekerasan dalam rumah tangga dan kekerasan terhadap anak di {NAMA_DESA}, beserta jalur pelaporan dan akses ke layanan bantuan.",
    objective:
      "Meningkatkan kesadaran warga {NAMA_DESA} dan akses ke layanan perlindungan KDRT/anak.",
    target: "Ibu PKK, remaja, warga umum",
    duration: "harian",
    durationLabel: DL.harian,
    budget: "rendah",
    budgetEstimate: "Rp 300.000 – 500.000",
    requirements: [
      "Narasumber (P2TP2A / DP3A)",
      "Materi & poster",
      "Tempat netral",
      "Konsumsi",
    ],
    steps: [
      "Koordinasi dengan P2TP2A/Dinas Perlindungan Perempuan {KABUPATEN}",
      "Sesi sosialisasi",
      "Diskusi terbuka & sesi tanya jawab privat",
      "Distribusi infografis & nomor hotline",
    ],
    outputs: [
      "Poster hotline ditempel di balai/posyandu",
      "Daftar rujukan layanan",
      "Dokumentasi (anonim)",
    ],
    indicators: [
      "≥30 peserta tahu nomor hotline KDRT",
      "Minimal 1 rujukan ke layanan profesional",
    ],
  },
  {
    id: "pemb-03",
    title: "Pengaktifan Kembali Kelompok PKK / Posyandu",
    bidang: "kesehatan",
    potensi: ["pemberdayaan", "kesehatan"],
    tagline: "Revitalisasi kelompok yang lagi vakum",
    description:
      "Pendampingan pengaktifan kembali kelompok PKK atau Pokja di {NAMA_DESA} yang vakum: re-orientasi anggota, susun program kerja sederhana, dan pendampingan eksekusi 1 program awal.",
    objective:
      "Menghidupkan kembali wadah organisasi perempuan di {NAMA_DESA} sebagai motor pemberdayaan.",
    target: "Anggota PKK / Pokja yang ada",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "rendah",
    budgetEstimate: "Rp 300.000 – 600.000",
    requirements: [
      "Koordinasi dengan ketua PKK & kepala desa",
      "Materi orientasi",
      "Template program kerja",
    ],
    steps: [
      "Audit kondisi PKK/Pokja",
      "Workshop re-orientasi anggota",
      "Penyusunan proker sederhana",
      "Pendampingan eksekusi 1 proker",
      "Evaluasi & dokumentasi",
    ],
    outputs: [
      "Dokumen proker PKK",
      "Minimal 1 kegiatan PKK terlaksana",
      "Notulensi rapat",
    ],
    indicators: [
      "PKK aktif kembali (rapat rutin)",
      "Minimal 1 program berjalan",
    ],
  },

  // ─── Sosbud (masuk pendidikan & ekonomi) ──────────────────────
  {
    id: "sosbud-01",
    title: "Pengaktifan TPA/TPQ Desa",
    bidang: "pendidikan",
    potensi: ["pendidikan", "budaya"],
    tagline: "Pendidikan agama untuk anak desa",
    description:
      "Pendampingan ustadz/ustadzah lokal di {NAMA_DESA} mengajar TPA/TPQ, melengkapi fasilitas (iqro', alat tulis), dan mendorong rutinitas mengaji anak.",
    objective:
      "Memperkuat pendidikan agama dan karakter anak di {NAMA_DESA}.",
    target: "Anak usia SD–SMP",
    duration: "berkelanjutan",
    durationLabel: DL.berkelanjutan,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 800.000",
    requirements: [
      "Iqro', juz amma, alat tulis",
      "Snack/reward anak",
      "Koordinasi takmir masjid",
      "Tim KKN bantu mengajar",
    ],
    steps: [
      "Koordinasi takmir & ustadz lokal",
      "Asesmen kebutuhan TPA/TPQ",
      "Pengadaan fasilitas dasar",
      "Pendampingan mengajar 2–3x/minggu",
      "Lomba mini di akhir KKN",
    ],
    outputs: [
      "Fasilitas TPA/TPQ tambahan",
      "Sertifikat & hadiah lomba",
      "Logbook kehadiran anak",
    ],
    indicators: [
      "Kehadiran anak meningkat ≥20%",
      "TPA/TPQ aktif rutin",
    ],
  },
  {
    id: "sosbud-02",
    title: "Dokumentasi Kesenian & Budaya Lokal",
    bidang: "pendidikan",
    potensi: ["budaya", "wisata"],
    tagline: "Bikin video & arsip kesenian yang hampir punah",
    description:
      "Dokumentasi video, foto, dan tulisan tentang kesenian tradisional, ritual, dan cerita rakyat {NAMA_DESA}. Disusun jadi arsip digital dan video YouTube.",
    objective:
      "Melestarikan kesenian lokal {NAMA_DESA} dan mempromosikan ke audiens yang lebih luas.",
    target: "Pelaku seni, tokoh budaya, perangkat desa",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 300.000 – 700.000",
    requirements: [
      "Kamera & alat rekam suara",
      "Software editing",
      "Wawancara & narasumber",
      "Channel YouTube desa",
    ],
    steps: [
      "Identifikasi kesenian/budaya yang relevan",
      "Wawancara & sesi shooting",
      "Editing video & penulisan deskripsi",
      "Upload ke YouTube & arsip Drive",
      "Soft launching di balai {NAMA_DESA}",
    ],
    outputs: [
      "Minimal 3 video dokumenter",
      "Arsip Drive lengkap",
      "Channel YouTube live",
    ],
    indicators: [
      "Video di-upload & ditonton minimal 100 view",
      "Diakui & diterima pelaku seni",
    ],
  },
  {
    id: "sosbud-03",
    title: "Festival Desa: Lomba & Kesenian Antar-Dusun",
    bidang: "ekonomi",
    potensi: ["budaya", "wisata", "umkm"],
    tagline: "Acara puncak yang bikin desa heboh",
    description:
      "Event 1–2 hari di {NAMA_DESA} berisi lomba antar-dusun, pertunjukan kesenian lokal, dan bazar UMKM. Cocok sebagai puncak/penutupan KKN.",
    objective:
      "Membangun kebersamaan antar-dusun di {NAMA_DESA} dan menampilkan potensi desa.",
    target: "Warga desa lintas usia",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "tinggi",
    budgetEstimate: "Rp 2.000.000 – 5.000.000",
    requirements: [
      "Panggung, sound system",
      "Hadiah lomba",
      "Sponsor UMKM/sponsor lokal",
      "Tim Karang Taruna",
    ],
    steps: [
      "Pembentukan panitia & rapat koordinasi",
      "Pencarian sponsor & promosi",
      "Technical meeting & gladi resik",
      "Hari H: eksekusi acara",
      "Evaluasi & laporan",
    ],
    outputs: [
      "Event terlaksana sukses",
      "Dokumentasi foto/video",
      "Laporan keuangan",
    ],
    indicators: [
      "≥300 warga hadir",
      "Bazar UMKM mencatat penjualan",
    ],
  },

  // ─── Infrastruktur (5) ────────────────────────────────────────
  {
    id: "infra-01",
    title: "Pengadaan Papan Informasi Desa",
    bidang: "infrastruktur",
    potensi: ["infrastruktur"],
    tagline: "Pengumuman, jadwal, info — di satu papan",
    description:
      "Pembuatan dan pemasangan papan informasi {NAMA_DESA} untuk pengumuman, jadwal posyandu, peraturan, dan info publik lain. Bahan: triplek atau papan whiteboard.",
    objective:
      "Memperbaiki komunikasi perangkat {NAMA_DESA} ke warga lewat media fisik permanen.",
    target: "Lokasi strategis di balai desa / pos ronda",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 400.000 – 800.000",
    requirements: [
      "Triplek/whiteboard",
      "Kayu rangka",
      "Kaca pelindung (opsional)",
      "Tukang lokal",
    ],
    steps: [
      "Penentuan lokasi & desain",
      "Pengadaan bahan",
      "Pembuatan & finishing",
      "Pemasangan di lokasi",
      "Serah terima ke perangkat desa",
    ],
    outputs: [
      "Minimal 2 papan info terpasang",
      "Dokumentasi pemasangan",
      "Berita acara serah terima",
    ],
    indicators: [
      "Papan info digunakan untuk pengumuman aktif",
      "Visibilitas info publik meningkat",
    ],
  },
  {
    id: "infra-02",
    title: "Pembuatan Plang Nama Jalan / Gang",
    bidang: "infrastruktur",
    potensi: ["infrastruktur"],
    tagline: "Jalan punya nama, alamat warga jadi jelas",
    description:
      "Pembuatan plang nama jalan/gang di area {NAMA_DESA} yang belum punya. Membantu identifikasi alamat untuk kurir, tamu, dan administrasi.",
    objective:
      "Memperbaiki sistem alamat dan identifikasi area di {NAMA_DESA}.",
    target: "Jalan/gang prioritas (5–10 titik)",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "tinggi",
    budgetEstimate: "Rp 1.000.000 – 2.500.000",
    requirements: [
      "Bahan plat seng/kayu",
      "Cat & kuas / cetak vinyl",
      "Tiang besi/kayu",
      "Izin dari RT/RW",
    ],
    steps: [
      "Pemetaan jalan yang butuh plang",
      "Koordinasi nama dengan RT/RW",
      "Desain & pembuatan plang",
      "Pemasangan bareng warga",
      "Dokumentasi",
    ],
    outputs: [
      "Minimal 5 plang terpasang",
      "Peta lokasi pemasangan",
      "Berita acara serah terima",
    ],
    indicators: [
      "Plang masih terpasang ≥3 bulan",
      "Warga / kurir terbantu",
    ],
  },
  {
    id: "infra-03",
    title: "Pembuatan Tugu / Tanda Batas Wilayah",
    bidang: "infrastruktur",
    potensi: ["infrastruktur", "budaya"],
    tagline: "Tugu sederhana sebagai penanda desa",
    description:
      "Pembuatan tugu kecil atau gapura di perbatasan dusun/desa di {NAMA_DESA} sebagai penanda dan ikon visual.",
    objective:
      "Memperjelas batas wilayah {NAMA_DESA} dan menciptakan ikon visual desa.",
    target: "Perbatasan desa/dusun",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "tinggi",
    budgetEstimate: "Rp 1.500.000 – 4.000.000",
    requirements: [
      "Bahan: semen, batu, cat",
      "Tukang & tenaga bantuan warga",
      "Desain tugu",
      "Izin desa",
    ],
    steps: [
      "Survey & izin lokasi",
      "Desain & RAB",
      "Pembangunan (5–10 hari)",
      "Finishing & cat",
      "Peresmian sederhana",
    ],
    outputs: [
      "Tugu/gapura selesai",
      "Dokumentasi proses",
      "Plakat peresmian",
    ],
    indicators: [
      "Tugu berdiri kokoh",
      "Diterima warga & perangkat desa",
    ],
  },
  {
    id: "infra-04",
    title: "Perbaikan Fasilitas Umum (Pos Ronda / Musholla)",
    bidang: "infrastruktur",
    potensi: ["infrastruktur"],
    tagline: "Pengecatan, perbaikan ringan, kebersihan",
    description:
      "Kerja bakti perbaikan fasilitas umum {NAMA_DESA} yang rusak ringan: cat ulang pos ronda, perbaikan keran musholla, perbaikan plang, dll.",
    objective:
      "Memperbaiki kondisi fasilitas publik {NAMA_DESA} dengan biaya minimal.",
    target: "Pos ronda, musholla, MCK umum",
    duration: "mingguan",
    durationLabel: DL.mingguan,
    budget: "sedang",
    budgetEstimate: "Rp 500.000 – 1.500.000",
    requirements: [
      "Cat, kuas, peralatan tukang ringan",
      "Tenaga warga + KKN",
      "Konsumsi gotong royong",
    ],
    steps: [
      "Inventarisasi fasilitas yang perlu diperbaiki",
      "Pengadaan bahan",
      "Kerja bakti pengecatan/perbaikan",
      "Finishing & dokumentasi",
    ],
    outputs: [
      "Minimal 2 fasilitas umum diperbaiki",
      "Foto before-after",
      "Berita acara serah terima",
    ],
    indicators: [
      "Fasilitas terlihat lebih layak",
      "Tingkat penggunaan meningkat",
    ],
  },
  {
    id: "infra-05",
    title: "Pemetaan Geografis Desa (Peta Cetak)",
    bidang: "infrastruktur",
    potensi: ["infrastruktur", "digital"],
    tagline: "Desa punya peta sendiri, bukan cuma di Google Maps",
    description:
      "Pembuatan peta {NAMA_DESA} cetak dengan tata letak dusun, fasilitas umum, dan titik penting (sekolah, posyandu, musholla). Dipajang di balai desa.",
    objective:
      "Memberi referensi geografis yang jelas untuk perangkat {NAMA_DESA} dan tamu.",
    target: "Balai desa, sekolah",
    duration: "2-minggu",
    durationLabel: DL["2-minggu"],
    budget: "sedang",
    budgetEstimate: "Rp 300.000 – 800.000",
    requirements: [
      "Data geografis (GPS, Google Maps)",
      "Software desain (QGIS, Illustrator, atau Canva)",
      "Cetak banner / poster",
    ],
    steps: [
      "Pengumpulan data lapangan",
      "Drafting peta digital",
      "Validasi dengan perangkat desa",
      "Cetak peta ukuran A1/banner",
      "Pemasangan & serah terima",
    ],
    outputs: [
      "Peta cetak A1 / banner",
      "File master digital (.pdf/.svg)",
      "Berita acara serah terima",
    ],
    indicators: [
      "Peta dipajang di balai desa",
      "Digunakan untuk briefing tamu/perangkat",
    ],
  },
];

export const TOTAL_PROKER = PROKER_DATABASE.length;

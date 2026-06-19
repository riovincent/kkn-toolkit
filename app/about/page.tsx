import Link from "next/link";
import { ArrowLeft, Github, Heart, Lock, Scale, Sparkles } from "lucide-react";
import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Tentang",
  description: "Tentang KKN Toolkit — proyek open-source untuk mahasiswa KKN Indonesia.",
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main className="container max-w-3xl py-16 md:py-24">
        <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 text-muted-foreground">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
          </Link>
        </Button>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight text-balance">
          Tools dari mahasiswa, untuk mahasiswa.
        </h1>
        <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
          KKN Toolkit dibuat karena hal-hal administratif KKN itu makan waktu yang seharusnya
          bisa dipakai buat ngerjain proker beneran di lapangan. Empat tools ini dirancang
          biar mahasiswa KKN dari universitas mana pun bisa fokus ke yang lebih penting:
          masyarakat dan dampak nyata di desa.
        </p>

        <section id="docs" className="mt-16">
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
            Filosofi
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-6">
            Tiga prinsip yang kami pegang
          </h2>
          <div className="grid sm:grid-cols-3 gap-4">
            {[
              {
                icon: Lock,
                title: "Privacy-first",
                desc: "Semua data lu tetap di browser. No server, no telemetry, no tracking.",
              },
              {
                icon: Sparkles,
                title: "Generic & inklusif",
                desc: "Bukan untuk satu universitas. Semua placeholder, lu isi sendiri.",
              },
              {
                icon: Heart,
                title: "Open & gratis",
                desc: "MIT license. Fork, modifikasi, deploy ulang — silakan.",
              },
            ].map((p) => (
              <div key={p.title} className="rounded-xl border border-border bg-card p-5">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary mb-3">
                  <p.icon className="h-4 w-4" />
                </span>
                <h3 className="font-semibold">{p.title}</h3>
                <p className="mt-1.5 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section id="contribute" className="mt-20">
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
            Kontribusi
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            Bantu bikin tool ini lebih bagus
          </h2>
          <p className="text-muted-foreground leading-relaxed">
            Mahasiswa KKN dari setiap universitas punya pengalaman lapangan yang beda. Template
            proker baru, template poster, perbaikan UX, dokumentasi — semua kontribusi diterima.
            Buka issue atau pull request di GitHub.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild>
              <a href="https://github.com" target="_blank" rel="noreferrer noopener">
                <Github className="h-4 w-4" /> GitHub Repository
              </a>
            </Button>
            <Button asChild variant="outline">
              <a href="https://github.com" target="_blank" rel="noreferrer noopener">
                Pelajari cara kontribusi
              </a>
            </Button>
          </div>
        </section>

        <section id="privacy" className="mt-20">
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
            Privasi
          </div>
          <h2 className="text-2xl md:text-3xl font-semibold tracking-tight mb-4">
            Singkat aja: kami gak nyimpen apa-apa
          </h2>
          <ul className="space-y-3 text-muted-foreground leading-relaxed">
            <li>• Semua proses (generate proker, render poster, bulk PDF, dll) jalan di browser lu.</li>
            <li>• Foto desa, data peserta, logo universitas — gak pernah dikirim ke server.</li>
            <li>• Tidak ada cookie tracking, tidak ada analytics pihak ketiga.</li>
            <li>• Lu bisa tutup browser dan semua data hilang. Mau simpan? Download hasilnya.</li>
          </ul>
        </section>

        <section id="license" className="mt-20 rounded-xl border border-border bg-muted/30 p-6 md:p-8">
          <div className="flex items-start gap-4">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Scale className="h-5 w-5" />
            </span>
            <div>
              <h2 className="text-xl font-semibold">MIT License</h2>
              <p className="mt-2 text-muted-foreground leading-relaxed">
                KKN Toolkit di-release di bawah lisensi MIT. Artinya lu boleh pakai, modifikasi,
                distribusi, atau jadikan dasar proyek lain — gratis, dengan atribusi.
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

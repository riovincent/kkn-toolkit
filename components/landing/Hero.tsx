"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 dotted-grid radial-fade-mask opacity-70" aria-hidden />
      <div className="absolute inset-x-0 top-0 h-64 bg-gradient-to-b from-primary/[0.03] to-transparent" aria-hidden />

      <div className="container max-w-4xl relative pt-16 md:pt-28 pb-20 md:pb-32 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 backdrop-blur-sm px-4 py-1.5 text-xs font-medium text-muted-foreground mb-8"
        >
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          Toolkit untuk Mahasiswa KKN se-Indonesia
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="text-5xl md:text-7xl font-bold tracking-tight leading-[1.05] text-balance"
        >
          Bikin proker, profil desa, poster, dan{" "}
          <span className="text-primary">sertifikat</span> — dalam hitungan menit.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="mt-8 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed"
        >
          Empat tools gratis untuk mahasiswa KKN dari universitas mana pun. 100% offline, no signup, no API key.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3, ease }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3"
        >
          <Button asChild size="xl">
            <Link href="#tools">
              Mulai Gratis <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild variant="ghost" size="xl">
            <Link href="#how-it-works">Lihat Demo</Link>
          </Button>
        </motion.div>

        <motion.ul
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4, ease }}
          className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted-foreground"
        >
          {["Gratis selamanya", "Open source", "Data aman di device lu"].map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <Check className="h-3.5 w-3.5 text-primary" />
              {item}
            </li>
          ))}
        </motion.ul>

        <motion.div
          initial={{ opacity: 0, y: 24, rotate: -1 }}
          animate={{ opacity: 1, y: 0, rotate: -1 }}
          transition={{ duration: 0.8, delay: 0.5, ease }}
          className="mt-20 relative"
        >
          <div className="mx-auto max-w-3xl rounded-2xl border border-border bg-card shadow-2xl shadow-primary/5 overflow-hidden">
            <div className="flex items-center gap-1.5 px-4 py-3 border-b border-border bg-muted/40">
              <span className="h-2.5 w-2.5 rounded-full bg-red-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-yellow-400/70" />
              <span className="h-2.5 w-2.5 rounded-full bg-green-400/70" />
              <span className="ml-3 text-xs font-mono text-muted-foreground">kkn-toolkit.app/proker-generator</span>
            </div>
            <div className="p-8 md:p-10 grid grid-cols-3 gap-4 text-left">
              <div className="col-span-3 mb-2">
                <div className="text-xs font-mono uppercase tracking-wider text-primary mb-2">Step 2 / 3</div>
                <div className="text-xl font-semibold">Pilih potensi desa</div>
              </div>
              {[
                { label: "Pertanian", picked: true },
                { label: "UMKM", picked: true },
                { label: "Kesehatan", picked: false },
                { label: "Pendidikan", picked: true },
                { label: "Lingkungan", picked: false },
                { label: "Pariwisata", picked: false },
              ].map((p) => (
                <div
                  key={p.label}
                  className={`rounded-lg border px-3 py-3 text-sm font-medium transition-colors ${
                    p.picked
                      ? "border-primary bg-primary/10 text-primary"
                      : "border-border text-muted-foreground"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    {p.label}
                    {p.picked && <Check className="h-3.5 w-3.5" />}
                  </div>
                </div>
              ))}
              <div className="col-span-3 mt-2 flex items-center justify-between">
                <div className="text-xs text-muted-foreground">12 proker match</div>
                <div className="inline-flex items-center gap-2 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm">
                  Generate <ArrowRight className="h-3.5 w-3.5" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

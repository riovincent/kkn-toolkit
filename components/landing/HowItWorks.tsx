"use client";

import { motion } from "framer-motion";
import { MousePointer2, Pencil, Download } from "lucide-react";

const ease = [0.16, 1, 0.3, 1] as const;

const steps = [
  {
    n: "01",
    icon: MousePointer2,
    title: "Pilih tool",
    desc: "Tentukan tool yang lu butuhin: proker, profil desa, poster, atau sertifikat.",
  },
  {
    n: "02",
    icon: Pencil,
    title: "Isi form",
    desc: "Masukin data sesuai konteks lu. Preview real-time, edit sampai pas.",
  },
  {
    n: "03",
    icon: Download,
    title: "Download hasil",
    desc: "Klik generate, file langsung ter-download. PDF, PNG, HTML, atau ZIP — siap pakai.",
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="relative border-y border-border bg-muted/30">
      <div className="container max-w-6xl py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease }}
          className="text-center max-w-2xl mx-auto"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-4">
            Workflow
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight text-balance">
            Cara pakainya gampang
          </h2>
          <p className="mt-5 text-lg text-muted-foreground">
            Gak perlu install apa-apa. Buka browser, pilih tool, beres dalam 3 langkah.
          </p>
        </motion.div>

        <div className="mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
          {steps.map((s, i) => (
            <motion.div
              key={s.n}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: i * 0.1, ease }}
              className="relative rounded-xl border border-border bg-card p-8 md:p-10 hover:border-primary/30 hover:-translate-y-0.5 transition-all duration-300"
            >
              <div className="text-6xl md:text-7xl font-bold text-muted-foreground/15 leading-none font-mono">
                {s.n}
              </div>
              <div className="absolute top-8 right-8 md:top-10 md:right-10 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <s.icon className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-xl md:text-2xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 text-base text-muted-foreground leading-relaxed">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

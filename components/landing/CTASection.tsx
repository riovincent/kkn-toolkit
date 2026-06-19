"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { TOOLS } from "@/lib/tools";

const ease = [0.16, 1, 0.3, 1] as const;

export function CTASection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 dotted-grid radial-fade-mask opacity-50" aria-hidden />
      <div className="container max-w-5xl relative py-24 md:py-32 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease }}
          className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.1] text-balance"
        >
          Siap bikin KKN lu <span className="text-primary">lebih ringan</span>?
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.1, ease }}
          className="mt-6 text-lg text-muted-foreground max-w-xl mx-auto"
        >
          Pilih tool, mulai sekarang. Gak perlu sign up, gak perlu install apa-apa.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, delay: 0.2, ease }}
          className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 max-w-3xl mx-auto"
        >
          {TOOLS.map((t) => {
            const Icon = t.icon;
            return (
              <Link
                key={t.slug}
                href={t.href}
                className="group flex flex-col items-start gap-3 rounded-xl border border-border bg-card p-5 md:p-6 text-left hover:border-primary/40 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1">
                  <div className="font-semibold">{t.shortName}</div>
                  <div className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{t.tagline}</div>
                </span>
                <ArrowRight className="h-4 w-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
              </Link>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

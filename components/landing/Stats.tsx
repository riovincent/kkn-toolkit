"use client";

import { motion } from "framer-motion";

const ease = [0.16, 1, 0.3, 1] as const;

const stats = [
  { value: "40+", label: "Template Proker" },
  { value: "6", label: "Template Poster" },
  { value: "4", label: "Template Sertifikat" },
  { value: "100%", label: "Offline & Privat" },
];

export function Stats() {
  return (
    <section className="container max-w-6xl py-24 md:py-32">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-px rounded-2xl border border-border bg-border/60 overflow-hidden">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.06, ease }}
            className="bg-background p-8 md:p-10 text-center"
          >
            <div className="text-4xl md:text-6xl font-bold tracking-tight font-mono text-primary">
              {s.value}
            </div>
            <div className="mt-3 text-sm md:text-base text-muted-foreground">{s.label}</div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

"use client";

import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const ease = [0.16, 1, 0.3, 1] as const;

const faqs = [
  {
    q: "Apakah tool ini gratis?",
    a: "Ya, 100% gratis dan akan tetap gratis selamanya. KKN Toolkit adalah proyek open-source di bawah lisensi MIT, dibuat sebagai kontribusi untuk komunitas mahasiswa Indonesia.",
  },
  {
    q: "Bisa dipakai mahasiswa KKN dari universitas mana saja?",
    a: "Tentu. Tool ini didesain generic — semua referensi universitas, nama desa, periode, dan logo diisi sendiri oleh user. Mau UI, UGM, ITB, Unri, Unand, Unsri, atau universitas mana pun, semuanya bisa pakai.",
  },
  {
    q: "Apakah data saya aman?",
    a: "Sangat aman. Semua proses berjalan di browser lu (client-side). Gak ada data yang dikirim ke server kami atau pihak ketiga. Foto desa, daftar peserta, semuanya tetap di device lu. Kami juga gak pakai tracking atau analytics yang invasif.",
  },
  {
    q: "Perlu koneksi internet?",
    a: "Cuma untuk pertama kali buka aplikasinya. Setelah halaman loaded, lu bisa generate proker, profil, poster, dan sertifikat sepenuhnya offline. Cocok dipakai di desa dengan sinyal seadanya.",
  },
  {
    q: "Bisa dimodifikasi atau dikembangkan?",
    a: "Bisa banget. Source code ada di GitHub, lisensi MIT — lu bebas fork, modifikasi, deploy ulang di domain sendiri, atau pakai untuk proyek lain. Pull request juga sangat diterima.",
  },
  {
    q: "Bagaimana cara kontribusi template baru?",
    a: "Lu bisa kirim template proker, poster, atau sertifikat lewat pull request di GitHub. Atau buka issue dengan tag 'template-request' dan jelaskan kebutuhannya. Template hasil pengalaman lapangan lu sangat berharga untuk angkatan KKN berikutnya.",
  },
];

export function FAQ() {
  return (
    <section className="border-t border-border bg-muted/30">
      <div className="container max-w-3xl py-24 md:py-32">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, ease }}
          className="text-center mb-14"
        >
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-4">
            FAQ
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight text-balance">
            Pertanyaan yang sering muncul
          </h2>
        </motion.div>

        <Accordion type="single" collapsible className="rounded-xl border border-border bg-card px-6 md:px-8">
          {faqs.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.q}</AccordionTrigger>
              <AccordionContent>{item.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

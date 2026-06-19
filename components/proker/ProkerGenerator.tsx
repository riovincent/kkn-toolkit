"use client";

import { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { saveAs } from "file-saver";
import { toast } from "sonner";
import {
  ArrowLeft,
  ClipboardList,
  FileDown,
  Loader2,
  RotateCcw,
  Search,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_CONTEXT,
  desaContextSchema,
  type DesaContext,
} from "@/lib/desa-context";
import { matchProker, type ScoredProker } from "@/lib/proker-match";
import { ContextForm } from "./ContextForm";
import { ResultCard } from "./ResultCard";

const ease = [0.16, 1, 0.3, 1] as const;

const SAMPLE: DesaContext = {
  namaDesa: "Desa Makmur Jaya",
  kecamatan: "Kec. Sukamaju",
  kabupaten: "Kab. Indragiri Hulu",
  provinsi: "Riau",
  potensi: ["pertanian", "umkm", "pendidikan"],
  masalah:
    "UMKM lokal belum tahu cara branding & jualan online. Anak SD masih banyak yang kesulitan baca.",
  bidangFokus: ["ekonomi", "pendidikan", "digital"],
  jumlahMahasiswa: "12 orang",
  durasi: "40 hari",
  university: "Universitas Riau",
  groupName: "Kelompok 17",
  period: "Juli – Agustus 2026",
};

const slugify = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "kkn";

export function ProkerGenerator() {
  const [results, setResults] = useState<ScoredProker[] | null>(null);
  const [bulkLoading, setBulkLoading] = useState(false);
  const resultsRef = useRef<HTMLDivElement | null>(null);

  const form = useForm<DesaContext>({
    resolver: zodResolver(desaContextSchema),
    defaultValues: DEFAULT_CONTEXT,
    mode: "onBlur",
  });

  const ctx = form.watch();

  const liveCount = useMemo(() => {
    if (!ctx.namaDesa.trim()) return null;
    return matchProker(ctx).length;
  }, [ctx]);

  const onSearch = form.handleSubmit((data) => {
    const matched = matchProker(data);
    setResults(matched);
    setTimeout(() => {
      resultsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
    if (matched.length === 0) {
      toast.warning("Belum ada proker yang match", {
        description: "Coba ubah bidang fokus atau potensi.",
      });
    }
  });

  const onReset = () => {
    if (!confirm("Reset semua data?")) return;
    form.reset(DEFAULT_CONTEXT);
    setResults(null);
  };

  const onLoadSample = () => {
    form.reset(SAMPLE);
    toast.success("Data sample dimuat", {
      description: "Klik 'Cari Proker' untuk lihat hasilnya.",
    });
  };

  const downloadAllPdf = async () => {
    if (!results || results.length === 0) return;
    setBulkLoading(true);
    try {
      const { generateProkerPdf } = await import("@/lib/proker-pdf");
      const list = results.map((r) => r.proker);
      const bytes = await generateProkerPdf(ctx, list);
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const filename = `proker-kkn-${slugify(ctx.namaDesa || "desa")}-${slugify(
        ctx.groupName || "kelompok"
      )}.pdf`;
      saveAs(blob, filename);
      toast.success("Laporan PDF berhasil dibuat", {
        description: `${list.length} proker · ${filename}`,
      });
    } catch (err) {
      toast.error("Gagal generate PDF", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    } finally {
      setBulkLoading(false);
    }
  };

  return (
    <FormProvider {...form}>
      <div className="container max-w-4xl py-10 md:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke beranda
        </Link>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-10">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <ClipboardList className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                Proker Generator
              </h1>
              <p className="mt-1 text-muted-foreground text-sm md:text-base">
                Isi konteks desa, dapat 6-8 rekomendasi proker yang paling pas dari 42 template.
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Button variant="ghost" size="sm" onClick={onLoadSample}>
              <Sparkles className="h-3.5 w-3.5" /> Muat sample
            </Button>
            <Button variant="ghost" size="sm" onClick={onReset}>
              <RotateCcw className="h-3.5 w-3.5" /> Reset
            </Button>
          </div>
        </div>

        {/* Form */}
        <form
          onSubmit={onSearch}
          className="rounded-xl border border-border bg-card p-5 md:p-8"
        >
          <ContextForm />

          <div className="mt-10 pt-6 border-t border-border flex flex-wrap items-center justify-between gap-3">
            <div className="text-sm text-muted-foreground">
              {liveCount !== null && (
                <span>
                  <span className="font-mono text-primary font-semibold">{liveCount}</span>{" "}
                  proker akan match dengan setup ini
                </span>
              )}
            </div>
            <Button type="submit" size="lg">
              <Search className="h-4 w-4" /> Cari Proker
            </Button>
          </div>
        </form>

        {/* Results */}
        <AnimatePresence>
          {results && (
            <motion.div
              ref={resultsRef}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, ease }}
              className="mt-10"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div>
                  <div className="text-xs font-mono uppercase tracking-wider text-primary mb-2">
                    Hasil rekomendasi
                  </div>
                  <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
                    {results.length === 0
                      ? "Belum ada match"
                      : `Top ${results.length} proker untuk ${ctx.namaDesa || "desa"}`}
                  </h2>
                  {results.length > 0 && (
                    <p className="mt-1.5 text-sm text-muted-foreground">
                      Diurutkan berdasarkan jumlah potensi yang match.
                    </p>
                  )}
                </div>
                {results.length > 0 && (
                  <Button
                    onClick={downloadAllPdf}
                    disabled={bulkLoading}
                    size="lg"
                  >
                    {bulkLoading ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" /> Membuat PDF...
                      </>
                    ) : (
                      <>
                        <FileDown className="h-4 w-4" /> Download semua sebagai PDF
                      </>
                    )}
                  </Button>
                )}
              </div>

              {results.length === 0 ? (
                <div className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-12 text-center">
                  <Search className="h-8 w-8 text-muted-foreground/60 mx-auto mb-3" />
                  <p className="font-medium">Belum ada proker yang match</p>
                  <p className="text-sm text-muted-foreground mt-1">
                    Coba pilih bidang fokus yang lain, atau tambah potensi desa.
                  </p>
                </div>
              ) : (
                <div className="space-y-3">
                  {results.map((r, i) => (
                    <ResultCard
                      key={r.proker.id}
                      proker={r.proker}
                      index={i}
                      score={r.score}
                      matchedPotensi={r.matchedPotensi}
                      ctx={ctx}
                    />
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </FormProvider>
  );
}

"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { FormProvider, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { saveAs } from "file-saver";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Building2,
  CalendarDays,
  Eye,
  FileCode2,
  Globe,
  Images,
  Info,
  Loader2,
  RotateCcw,
  Sparkles,
  Users,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_DESA,
  desaSchema,
  type DesaData,
} from "@/lib/desa-schema";
import { WizardProgress, type WizardStep } from "./WizardProgress";
import { Step1Identitas } from "./Step1Identitas";
import { Step2Demografi } from "./Step2Demografi";
import { Step3Potensi } from "./Step3Potensi";
import { Step4Pemerintahan } from "./Step4Pemerintahan";
import { Step5Galeri } from "./Step5Galeri";

const STEPS: WizardStep[] = [
  { n: 1, label: "Identitas", icon: Info },
  { n: 2, label: "Demografi", icon: Users },
  { n: 3, label: "Potensi", icon: Sparkles },
  { n: 4, label: "Pemerintahan", icon: Building2 },
  { n: 5, label: "Galeri", icon: Images },
];

const ease = [0.16, 1, 0.3, 1] as const;

const SAMPLE: DesaData = {
  name: "Desa Makmur Jaya",
  subDistrict: "Kec. Sukamaju",
  district: "Kab. Indragiri Hulu",
  province: "Riau",
  postalCode: "29371",
  foundedYear: "1925",
  slogan: "Desa Mandiri Pangan & Wisata Alam",
  about:
    "Desa Makmur Jaya didirikan pada tahun 1925 oleh sekelompok perantau dari pesisir yang membuka lahan di sepanjang aliran sungai. Awalnya dikenal sebagai Kampung Air Hitam, nama berubah menjadi Makmur Jaya pada tahun 1968 mengikuti program pemerintah daerah.\n\nKini, Desa Makmur Jaya dihuni oleh lebih dari 1.200 jiwa yang sebagian besar bermata pencaharian sebagai petani sawit, nelayan, dan pelaku UMKM kerajinan rotan.",
  logo: "",
  cover: "",
  population: "1.234",
  male: "612",
  female: "622",
  households: "342",
  area: "4.2 km²",
  borderNorth: "Desa Suka Maju",
  borderSouth: "Desa Suka Damai",
  borderEast: "Sungai Indragiri",
  borderWest: "Hutan lindung",
  potensi: [
    {
      nama: "Keripik Pisang Bu Aminah",
      kategori: "UMKM",
      deskripsi:
        "Keripik pisang manis-asin produksi rumahan, sudah dijual di marketplace dengan rating 4.8.",
    },
    {
      nama: "Air Terjun Tujuh Tingkat",
      kategori: "Pariwisata",
      deskripsi:
        "Air terjun bertingkat di tepi hutan lindung, akses 30 menit jalan kaki dari balai desa.",
    },
    {
      nama: "Rotan Indragiri",
      kategori: "Kerajinan",
      deskripsi:
        "Kerajinan rotan turun-temurun: keranjang, tas, dan furniture. Bahan dari hutan lokal.",
    },
    {
      nama: "Madu Hutan Tualang",
      kategori: "Lainnya",
      deskripsi: "Madu hutan murni dari pohon Tualang setempat, panen 2x setahun.",
    },
  ],
  headName: "Bapak Hasan Basri, S.Pd",
  headPeriod: "2024 – 2030",
  officeAddress: "Jl. Raya Makmur Jaya No. 1, Dusun Tengah",
  phone: "(0769) 12345",
  email: "desa.makmurjaya@example.id",
  instagram: "@desamakmurjaya",
  facebook: "Desa Makmur Jaya Official",
  gallery: [],
};

export function DesaBuilder() {
  const [step, setStep] = useState(1);
  const [downloading, setDownloading] = useState(false);
  const [previewLoading, setPreviewLoading] = useState(false);

  const form = useForm<DesaData>({
    resolver: zodResolver(desaSchema),
    defaultValues: DEFAULT_DESA,
    mode: "onBlur",
  });

  const isLast = step === STEPS.length;
  const isFirst = step === 1;

  const onReset = () => {
    if (!confirm("Reset semua data form? Tindakan ini tidak bisa dibatalkan.")) return;
    form.reset(DEFAULT_DESA);
    setStep(1);
    toast.success("Form di-reset");
  };

  const onLoadSample = () => {
    form.reset(SAMPLE);
    setStep(1);
    toast.success("Data sample dimuat", {
      description: "Klik 'Lanjut' untuk navigate antar step.",
    });
  };

  const validateStep = async (): Promise<boolean> => {
    // Step 1 punya field required (nama). Step lain optional — selalu lolos.
    if (step === 1) {
      return await form.trigger("name");
    }
    return true;
  };

  const handleNext = async () => {
    const ok = await validateStep();
    if (!ok) {
      toast.error("Form belum lengkap", {
        description: "Periksa field yang ditandai merah.",
      });
      return;
    }
    if (step < STEPS.length) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const slug = (s: string) =>
    s
      .toLowerCase()
      .normalize("NFKD")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");

  const buildHtml = async (): Promise<string> => {
    const ok = await form.trigger();
    if (!ok) {
      toast.error("Form belum lengkap", {
        description: "Step 1 (Identitas) belum lengkap.",
      });
      throw new Error("Validation failed");
    }
    const { generateDesaHtml } = await import("@/lib/desa-html");
    return generateDesaHtml(form.getValues());
  };

  const onPreview = async () => {
    setPreviewLoading(true);
    try {
      const html = await buildHtml();
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const tab = window.open(url, "_blank", "noopener,noreferrer");
      if (!tab) {
        toast.error("Browser memblokir tab baru", {
          description: "Izinkan pop-up untuk site ini, lalu coba lagi.",
        });
      }
      // Revoke URL setelah delay (tab udah buka content)
      setTimeout(() => URL.revokeObjectURL(url), 30_000);
    } catch (err) {
      if (err instanceof Error && err.message !== "Validation failed") {
        toast.error("Gagal preview", { description: err.message });
      }
    } finally {
      setPreviewLoading(false);
    }
  };

  const onDownload = async () => {
    setDownloading(true);
    try {
      const html = await buildHtml();
      const data = form.getValues();
      const filename = `${slug(data.name) || "desa"}.html`;
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      saveAs(blob, filename);
      const sizeKb = Math.round(blob.size / 1024);
      toast.success("HTML berhasil dibuat", {
        description: `${filename} · ${sizeKb} KB · siap upload ke Netlify/Vercel.`,
      });
    } catch (err) {
      if (err instanceof Error && err.message !== "Validation failed") {
        toast.error("Gagal generate", { description: err.message });
      }
    } finally {
      setDownloading(false);
    }
  };

  return (
    <FormProvider {...form}>
      <div className="container max-w-3xl py-10 md:py-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
        >
          <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke beranda
        </Link>

        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-10">
          <div className="flex items-start gap-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
              <Globe className="h-6 w-6" />
            </span>
            <div>
              <h1 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
                Desa Profile Maker
              </h1>
              <p className="mt-1 text-muted-foreground text-sm md:text-base">
                5 langkah pengisian, hasilnya 1 file HTML siap upload ke hosting.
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

        <div className="rounded-xl border border-border bg-card p-5 md:p-8">
          <WizardProgress steps={STEPS} current={step} onStepClick={setStep} />

          <div className="my-8 border-t border-border" />

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25, ease }}
            >
              {step === 1 && <Step1Identitas />}
              {step === 2 && <Step2Demografi />}
              {step === 3 && <Step3Potensi />}
              {step === 4 && <Step4Pemerintahan />}
              {step === 5 && <Step5Galeri />}
            </motion.div>
          </AnimatePresence>

          <div className="mt-10 pt-6 border-t border-border flex items-center justify-between gap-3">
            <Button
              type="button"
              variant="ghost"
              onClick={handleBack}
              disabled={isFirst || downloading || previewLoading}
            >
              <ArrowLeft className="h-4 w-4" /> Kembali
            </Button>

            {!isLast ? (
              <Button
                type="button"
                onClick={handleNext}
                size="lg"
                disabled={downloading || previewLoading}
              >
                Lanjut <ArrowRight className="h-4 w-4" />
              </Button>
            ) : (
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="outline"
                  size="lg"
                  onClick={onPreview}
                  disabled={downloading || previewLoading}
                >
                  {previewLoading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Memuat...
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4" /> Preview di tab baru
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  size="lg"
                  onClick={onDownload}
                  disabled={downloading || previewLoading}
                >
                  {downloading ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" /> Membuat...
                    </>
                  ) : (
                    <>
                      <FileCode2 className="h-4 w-4" /> Download HTML
                    </>
                  )}
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </FormProvider>
  );
}

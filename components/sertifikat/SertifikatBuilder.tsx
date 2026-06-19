"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { saveAs } from "file-saver";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  Award,
  CalendarDays,
  FileSpreadsheet,
  Move,
  Package,
  Palette,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { WizardProgress, type WizardStep } from "@/components/desa/WizardProgress";
import {
  DEFAULT_SETUP,
  MAX_PARTICIPANTS,
  PARTICIPANTS_WARNING_THRESHOLD,
  SAMPLE_SETUP,
  type ElementKey,
  type ElementStyle,
  type OutputFormat,
  type Participant,
  type SertifikatSetup,
  type SertifikatTemplateId,
  type Signatory,
  getSertifikatTemplate,
} from "@/lib/sertifikat-types";
import { getTemplateDefaults } from "@/lib/sertifikat-templates";
import { Step1Template } from "./Step1Template";
import { Step2Detail } from "./Step2Detail";
import { Step3Csv } from "./Step3Csv";
import { Step4Posisi } from "./Step4Posisi";
import { Step5Generate } from "./Step5Generate";
import { useCertFonts } from "./useCertFonts";

const STEPS: WizardStep[] = [
  { n: 1, label: "Template", icon: Palette },
  { n: 2, label: "Detail", icon: CalendarDays },
  { n: 3, label: "Peserta", icon: FileSpreadsheet },
  { n: 4, label: "Posisi", icon: Move },
  { n: 5, label: "Generate", icon: Package },
];

const ease = [0.16, 1, 0.3, 1] as const;

export function SertifikatBuilder() {
  const [step, setStep] = useState(1);
  const [setup, setSetup] = useState<SertifikatSetup>(DEFAULT_SETUP);
  const [generating, setGenerating] = useState(false);
  const [progress, setProgress] = useState({
    done: 0,
    total: 0,
    current: "",
  });

  // Preload fonts at the page level so they're ready by step 4/5.
  useCertFonts();

  // ─── Mutations ─────────────────────────────────────────────────
  const update = <K extends keyof SertifikatSetup>(key: K, value: SertifikatSetup[K]) =>
    setSetup((s) => ({ ...s, [key]: value }));

  const updateAcara = (patch: Partial<SertifikatSetup["acara"]>) =>
    setSetup((s) => ({ ...s, acara: { ...s.acara, ...patch } }));

  const updateSignatory = (which: 1 | 2, patch: Partial<Signatory>) =>
    setSetup((s) => {
      const next = [...s.signatories];
      next[which - 1] = { ...next[which - 1], ...patch };
      return { ...s, signatories: next as SertifikatSetup["signatories"] };
    });

  const setSignatoriesCount = (count: 1 | 2) => {
    setSetup((s) => {
      if (count === 1) {
        return { ...s, signatories: [s.signatories[0]] };
      }
      return {
        ...s,
        signatories: [
          s.signatories[0],
          s.signatories[1] ?? {
            name: "",
            role: "Dosen Pembimbing Lapangan",
            signature: "",
            stamp: "",
          },
        ],
      };
    });
    // Show/hide sig2 elements
    setSetup((s) => {
      const next = { ...s.elements };
      const sig2Visible = count === 2;
      next.sig2Name = {
        ...(next.sig2Name ?? getTemplateDefaults(s.templateId).sig2Name),
        visible: sig2Visible,
      };
      next.sig2Role = {
        ...(next.sig2Role ?? getTemplateDefaults(s.templateId).sig2Role),
        visible: sig2Visible,
      };
      return { ...s, elements: next };
    });
  };

  const setParticipants = (participants: Participant[]) =>
    setSetup((s) => ({ ...s, participants }));

  const handleTemplateChange = (id: SertifikatTemplateId) => {
    const tpl = id !== "custom" ? getSertifikatTemplate(id) : null;
    setSetup((s) => ({
      ...s,
      templateId: id,
      accent: tpl?.defaultAccent ?? s.accent,
      // Clear element overrides when switching templates so user starts from
      // the new template's defaults.
      elements: {},
    }));
  };

  const updateElement = (key: ElementKey, patch: Partial<ElementStyle>) => {
    setSetup((s) => {
      const current = s.elements[key] ?? getTemplateDefaults(s.templateId)[key];
      return {
        ...s,
        elements: { ...s.elements, [key]: { ...current, ...patch } },
      };
    });
  };

  const resetElement = (key: ElementKey) => {
    setSetup((s) => {
      const next = { ...s.elements };
      delete next[key];
      return { ...s, elements: next };
    });
  };

  const resetAllElements = () => {
    if (!confirm("Reset semua posisi & gaya elemen ke default template?")) return;
    setSetup((s) => ({ ...s, elements: {} }));
    toast.success("Semua elemen di-reset");
  };

  const onReset = () => {
    if (!confirm("Reset semua data sertifikat?")) return;
    setSetup(DEFAULT_SETUP);
    setStep(1);
    toast.success("Form di-reset");
  };

  const onSample = () => {
    setSetup(SAMPLE_SETUP);
    setStep(1);
    toast.success("Data sample dimuat", {
      description: "Klik 'Lanjut' untuk navigasi antar step.",
    });
  };

  // ─── Validation per step ───────────────────────────────────────
  const stepValid = (n: number): boolean => {
    if (n === 1) {
      if (setup.templateId === "custom") return Boolean(setup.customBackground);
      return true;
    }
    if (n === 2) return setup.acara.eventName.trim().length > 0;
    if (n === 3) return setup.participants.length > 0;
    return true;
  };

  const handleNext = () => {
    if (!stepValid(step)) {
      const msg =
        step === 1
          ? "Upload background custom dulu atau pilih template bawaan."
          : step === 2
          ? "Nama acara wajib diisi."
          : "Daftar peserta belum diisi.";
      toast.error("Belum bisa lanjut", { description: msg });
      return;
    }
    if (step < STEPS.length) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  // ─── Generate ──────────────────────────────────────────────────
  const handleGenerate = async () => {
    if (setup.participants.length === 0) {
      toast.error("Belum ada peserta");
      return;
    }
    if (setup.participants.length > MAX_PARTICIPANTS) {
      toast.error("Terlalu banyak peserta", {
        description: `Maksimal ${MAX_PARTICIPANTS}. Saat ini ${setup.participants.length}.`,
      });
      return;
    }
    if (setup.participants.length > PARTICIPANTS_WARNING_THRESHOLD) {
      const ok = confirm(
        `Generate ${setup.participants.length} sertifikat? Proses bisa makan 1-2 menit dan browser bakal lambat selama itu.`
      );
      if (!ok) return;
    }

    setGenerating(true);
    setProgress({ done: 0, total: setup.participants.length, current: "" });
    try {
      const { generateBulkOutput } = await import("@/lib/sertifikat-export");
      const result = await generateBulkOutput(
        setup,
        setup.outputFormat,
        (p) => setProgress({ done: p.done, total: p.total, current: p.current })
      );
      saveAs(result.blob, result.filename);
      toast.success(`${setup.participants.length} sertifikat siap`, {
        description: `${result.filename} · siap dikirim ke peserta.`,
      });
    } catch (err) {
      console.error(err);
      toast.error("Gagal generate", {
        description: err instanceof Error ? err.message : "Coba lagi.",
      });
    } finally {
      setGenerating(false);
      setProgress({ done: 0, total: 0, current: "" });
    }
  };

  return (
    <div className="container max-w-6xl py-8 md:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke beranda
      </Link>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Award className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
              Sertifikat Bulk
            </h1>
            <p className="mt-1 text-muted-foreground text-sm md:text-base">
              5 langkah dari setup template sampai download ZIP/PDF berisi sertifikat per peserta.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={onSample}>
            <Sparkles className="h-3.5 w-3.5" /> Muat sample
          </Button>
          <Button variant="ghost" size="sm" onClick={onReset}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 md:p-7">
        <WizardProgress steps={STEPS} current={step} onStepClick={(n) => {
          // Only allow jumping back to previous steps
          if (n < step) setStep(n);
        }} />

        <div className="my-8 border-t border-border" />

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease }}
          >
            {step === 1 && (
              <Step1Template
                setup={setup}
                onTemplateChange={handleTemplateChange}
                onAccentChange={(v) => update("accent", v)}
                onCustomBackgroundChange={(v) => update("customBackground", v)}
              />
            )}
            {step === 2 && (
              <Step2Detail
                setup={setup}
                onUpdateOrganization={(v) => update("organization", v)}
                onUpdateLogo={(v) => update("logo", v)}
                onUpdateAcara={updateAcara}
                onUpdateSignatory={updateSignatory}
                onSetSignatoriesCount={setSignatoriesCount}
              />
            )}
            {step === 3 && (
              <Step3Csv participants={setup.participants} onChange={setParticipants} />
            )}
            {step === 4 && (
              <Step4Posisi
                setup={setup}
                onUpdateElement={updateElement}
                onResetElement={resetElement}
                onResetAllElements={resetAllElements}
              />
            )}
            {step === 5 && (
              <Step5Generate
                setup={setup}
                onFormatChange={(f: OutputFormat) => update("outputFormat", f)}
                onGenerate={handleGenerate}
                generating={generating}
                progress={progress}
              />
            )}
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 pt-6 border-t border-border flex items-center justify-between gap-3">
          <Button
            type="button"
            variant="ghost"
            onClick={handleBack}
            disabled={step === 1 || generating}
          >
            <ArrowLeft className="h-4 w-4" /> Kembali
          </Button>

          {step < STEPS.length && (
            <Button type="button" onClick={handleNext} size="lg" disabled={generating}>
              Lanjut <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

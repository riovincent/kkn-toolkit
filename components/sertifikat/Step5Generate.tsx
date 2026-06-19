"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Check, FileArchive, FileDown, Files, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CERT_H, CERT_W, OUTPUT_FORMATS, type OutputFormat, type SertifikatSetup } from "@/lib/sertifikat-types";
import { CertificateCanvas } from "./CertificateCanvas";
import { useCertFonts } from "./useCertFonts";
import { cn } from "@/lib/utils";

type Props = {
  setup: SertifikatSetup;
  onFormatChange: (f: OutputFormat) => void;
  onGenerate: () => void;
  generating: boolean;
  progress: { done: number; total: number; current: string };
};

const formatIcons: Record<OutputFormat, typeof FileDown> = {
  "pdf-gabungan": FileDown,
  "zip-pdf": FileArchive,
  "zip-png": Files,
};

export function Step5Generate({
  setup,
  onFormatChange,
  onGenerate,
  generating,
  progress,
}: Props) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.5);
  useCertFonts();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (!w) return;
      setScale(Math.min(w / CERT_W, 0.75));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // Pick a "random" participant for preview — deterministic per setup change to avoid flicker.
  const samplePeserta = useMemo(() => {
    if (setup.participants.length === 0) {
      return { nama: "Nama Peserta", keterangan: "Peserta", nomor: "001" };
    }
    return setup.participants[Math.floor(setup.participants.length / 2)];
  }, [setup.participants]);

  const pct =
    progress.total > 0 ? Math.round((progress.done / progress.total) * 100) : 0;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Preview & Generate
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Cek dulu preview, pilih format output, lalu klik Generate.
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] gap-5">
        {/* Preview sample */}
        <div ref={containerRef} className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center justify-between gap-3 p-3 border-b border-border bg-muted/30 text-xs text-muted-foreground">
            <span className="font-mono">Preview sample</span>
            <span>A4 landscape · {Math.round(CERT_W * scale)}×{Math.round(CERT_H * scale)} px</span>
          </div>
          <div className="p-3 bg-muted/20 flex items-center justify-center">
            <div
              style={{
                width: CERT_W * scale,
                height: CERT_H * scale,
              }}
            >
              <div
                style={{
                  width: CERT_W,
                  height: CERT_H,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
              >
                <CertificateCanvas
                  setup={setup}
                  participant={samplePeserta}
                  readOnly
                />
              </div>
            </div>
          </div>
          <div className="px-3 py-2 border-t border-border bg-muted/30 text-xs text-muted-foreground">
            Sample: <span className="font-medium text-foreground">{samplePeserta.nama}</span>
          </div>
        </div>

        {/* Format picker + generate */}
        <div className="space-y-4">
          <div>
            <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
              Format output
            </div>
            <div className="space-y-2">
              {OUTPUT_FORMATS.map((opt) => {
                const Icon = formatIcons[opt.id];
                const isSelected = setup.outputFormat === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onFormatChange(opt.id)}
                    className={cn(
                      "w-full flex items-start gap-3 rounded-lg border p-3.5 text-left transition-all",
                      isSelected
                        ? "border-primary bg-primary/[0.05] ring-1 ring-primary/30"
                        : "border-border hover:border-primary/40 hover:bg-muted/30"
                    )}
                  >
                    <span
                      className={cn(
                        "mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg",
                        isSelected ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="flex-1">
                      <span className="font-semibold text-sm flex items-center gap-2">
                        {opt.name}
                        {isSelected && (
                          <Check className="h-3.5 w-3.5 text-primary" />
                        )}
                      </span>
                      <span className="block text-xs text-muted-foreground mt-0.5 leading-snug">
                        {opt.description}
                      </span>
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-xl border border-border bg-card p-4">
            <div className="text-sm space-y-1.5 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Total peserta</span>
                <span className="font-mono font-semibold">
                  {setup.participants.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Template</span>
                <span className="font-medium capitalize">{setup.templateId}</span>
              </div>
            </div>

            {generating && (
              <div className="mb-4">
                <div className="flex items-center justify-between text-xs mb-1.5">
                  <span className="text-muted-foreground truncate">
                    {progress.current || "Memproses..."}
                  </span>
                  <span className="font-mono text-primary font-semibold shrink-0 ml-3">
                    {pct}%
                  </span>
                </div>
                <div className="h-1.5 rounded-full bg-primary/10 overflow-hidden">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${pct}%` }}
                  />
                </div>
                {progress.total > 0 && (
                  <div className="text-[11px] font-mono text-muted-foreground text-right mt-1">
                    {progress.done} / {progress.total}
                  </div>
                )}
              </div>
            )}

            <Button
              type="button"
              onClick={onGenerate}
              disabled={generating || setup.participants.length === 0}
              size="lg"
              className="w-full"
            >
              {generating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" /> Memproses...
                </>
              ) : (
                <>
                  Generate {setup.participants.length} sertifikat
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

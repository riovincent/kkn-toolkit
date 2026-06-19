"use client";

import { useState } from "react";
import {
  Check,
  ChevronDown,
  Clock,
  Copy,
  FileDown,
  Loader2,
  Sparkles,
  Wallet,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { saveAs } from "file-saver";
import { BIDANG, getPotensi } from "@/lib/proker-bidang";
import { interpolate, type DesaContext } from "@/lib/desa-context";
import type { Proker } from "@/lib/proker-database";
import { cn } from "@/lib/utils";

const budgetBadge = {
  rendah: "success",
  sedang: "warning",
  tinggi: "danger",
} as const;

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

type Props = {
  proker: Proker;
  index: number;
  score: number;
  matchedPotensi: string[];
  ctx: DesaContext;
};

export function ResultCard({ proker, index, score, matchedPotensi, ctx }: Props) {
  const [expanded, setExpanded] = useState(index === 0);
  const [copied, setCopied] = useState(false);
  const [pdfLoading, setPdfLoading] = useState(false);

  const bidang = BIDANG.find((b) => b.id === proker.bidang);
  const Icon = bidang?.icon;

  const copyText = async () => {
    try {
      const { formatProkerAsText } = await import("@/lib/proker-pdf");
      const text = formatProkerAsText(proker, ctx);
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success("Teks proker tersalin", {
        description: "Tinggal paste ke laporan Word lu.",
      });
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      toast.error("Gagal salin teks", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    }
  };

  const downloadPdf = async () => {
    setPdfLoading(true);
    try {
      const { generateProkerPdf } = await import("@/lib/proker-pdf");
      const bytes = await generateProkerPdf(ctx, [proker]);
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const filename = `proker-${slug(proker.title)}.pdf`;
      saveAs(blob, filename);
      toast.success("PDF berhasil dibuat", { description: filename });
    } catch (err) {
      toast.error("Gagal export PDF", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    } finally {
      setPdfLoading(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-xl border bg-card transition-all",
        expanded ? "border-primary/40" : "border-border hover:border-primary/30"
      )}
    >
      {/* Header (clickable) */}
      <button
        type="button"
        onClick={() => setExpanded((v) => !v)}
        className="w-full flex items-start gap-4 p-4 md:p-5 text-left"
      >
        {/* Rank number + bidang icon */}
        <div className="flex flex-col items-center gap-2 shrink-0">
          <span
            className={cn(
              "flex h-9 w-9 items-center justify-center rounded-lg font-mono text-xs font-bold",
              index === 0
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground"
            )}
          >
            #{index + 1}
          </span>
          {Icon && (
            <span
              className={cn(
                "flex h-7 w-7 items-center justify-center rounded-md bg-gradient-to-br",
                bidang?.color
              )}
            >
              <Icon className="h-3.5 w-3.5" />
            </span>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-3">
            <div className="flex-1 min-w-0">
              <div className="font-semibold leading-snug">{proker.title}</div>
              <div className="text-sm text-muted-foreground mt-0.5 line-clamp-2">
                {proker.tagline}
              </div>
            </div>
            <ChevronDown
              className={cn(
                "h-4 w-4 shrink-0 text-muted-foreground transition-transform mt-1",
                expanded && "rotate-180"
              )}
            />
          </div>

          {/* Meta badges */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {bidang && <Badge variant="secondary">{bidang.name}</Badge>}
            <Badge variant="outline">
              <Clock className="h-3 w-3" /> {proker.durationLabel}
            </Badge>
            <Badge variant={budgetBadge[proker.budget]}>
              <Wallet className="h-3 w-3" /> {proker.budgetEstimate}
            </Badge>
            {matchedPotensi.length > 0 && (
              <Badge variant="default">
                <Sparkles className="h-3 w-3" /> {matchedPotensi.length} potensi match
              </Badge>
            )}
          </div>
        </div>
      </button>

      {expanded && (
        <div className="px-4 md:px-5 pb-5 space-y-5 text-sm border-t border-border pt-5">
          <div className="rounded-lg bg-muted/30 p-4 leading-relaxed">
            {interpolate(proker.description, ctx)}
          </div>

          <Detail label="Tujuan">{interpolate(proker.objective, ctx)}</Detail>
          <Detail label="Target peserta">{proker.target}</Detail>
          <Detail label="Potensi terkait">
            <div className="flex flex-wrap gap-1.5">
              {proker.potensi.map((tag) => {
                const p = getPotensi(tag);
                const isMatch = matchedPotensi.includes(tag);
                return (
                  <span
                    key={tag}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs border",
                      isMatch
                        ? "border-primary/40 bg-primary/10 text-primary font-medium"
                        : "border-border bg-muted/40 text-muted-foreground"
                    )}
                  >
                    {p?.emoji} {p?.name ?? tag}
                  </span>
                );
              })}
            </div>
          </Detail>

          <div>
            <Subhead>Kebutuhan & Persiapan</Subhead>
            <ul className="space-y-1.5">
              {proker.requirements.map((r, i) => (
                <li key={i} className="flex gap-2.5">
                  <span className="text-primary shrink-0">·</span>
                  <span>{interpolate(r, ctx)}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <Subhead>Langkah Pelaksanaan</Subhead>
            <ol className="space-y-2">
              {proker.steps.map((s, i) => (
                <li key={i} className="flex gap-3">
                  <span className="text-muted-foreground font-mono text-xs mt-0.5 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span>{interpolate(s, ctx)}</span>
                </li>
              ))}
            </ol>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <Subhead>Output</Subhead>
              <ul className="space-y-1">
                {proker.outputs.map((o, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-primary shrink-0">·</span>
                    <span>{interpolate(o, ctx)}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Subhead>Indikator</Subhead>
              <ul className="space-y-1">
                {proker.indicators.map((o, i) => (
                  <li key={i} className="flex gap-2 text-sm">
                    <span className="text-primary shrink-0">·</span>
                    <span>{interpolate(o, ctx)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap gap-2 pt-3 border-t border-border">
            <Button type="button" variant="outline" size="sm" onClick={copyText}>
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5" /> Tersalin
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" /> Salin teks
                </>
              )}
            </Button>
            <Button
              type="button"
              size="sm"
              onClick={downloadPdf}
              disabled={pdfLoading}
            >
              {pdfLoading ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 animate-spin" /> Memproses...
                </>
              ) : (
                <>
                  <FileDown className="h-3.5 w-3.5" /> Download PDF
                </>
              )}
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-[120px_1fr] md:grid-cols-[150px_1fr] gap-3">
      <span className="text-xs font-mono uppercase tracking-wider text-muted-foreground mt-0.5">
        {label}
      </span>
      <span className="leading-relaxed">{children}</span>
    </div>
  );
}

function Subhead({ children }: { children: React.ReactNode }) {
  return (
    <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-2.5">
      {children}
    </div>
  );
}

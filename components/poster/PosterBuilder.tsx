"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { saveAs } from "file-saver";
import { toast } from "sonner";
import {
  ArrowLeft,
  FileDown,
  Image as ImageIcon,
  Loader2,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DEFAULT_CONTENT_FOR,
  getPosterTemplate,
  POSTER_TEMPLATES,
  type PosterContent,
  type PosterTemplateId,
} from "@/lib/poster-types";
import { TemplatePicker } from "./TemplatePicker";
import { PosterForm } from "./PosterForm";
import { PosterCanvas } from "./PosterCanvas";

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);

type ExportKind = "png" | "pdf" | null;

export function PosterBuilder() {
  const [templateId, setTemplateId] = useState<PosterTemplateId>("hijau-daun");
  const [content, setContent] = useState<PosterContent>(
    DEFAULT_CONTENT_FOR(POSTER_TEMPLATES[0])
  );
  const [exporting, setExporting] = useState<ExportKind>(null);
  const posterRef = useRef<HTMLDivElement | null>(null);

  const handleTemplateChange = (id: PosterTemplateId) => {
    setTemplateId(id);
    // Update default accent to match new template, but keep the rest
    const tpl = getPosterTemplate(id);
    if (!tpl) return;
    setContent((c) => ({ ...c, accent: tpl.defaultAccent }));
  };

  const handleReset = () => {
    if (!confirm("Reset form ke template default?")) return;
    const tpl = getPosterTemplate(templateId);
    if (tpl) setContent(DEFAULT_CONTENT_FOR(tpl));
    toast.success("Form di-reset");
  };

  const downloadPng = async () => {
    if (!posterRef.current) return;
    setExporting("png");
    try {
      const { exportPosterPng } = await import("@/lib/poster-export");
      const blob = await exportPosterPng(posterRef.current);
      const filename = `poster-${templateId}-${slug(content.title || "poster")}.png`;
      saveAs(blob, filename);
      toast.success("PNG berhasil dibuat", {
        description: `${filename} · 2382×3369 px (A4 @ 300dpi)`,
      });
    } catch (err) {
      console.error(err);
      toast.error("Gagal export PNG", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    } finally {
      setExporting(null);
    }
  };

  const downloadPdf = async () => {
    if (!posterRef.current) return;
    setExporting("pdf");
    try {
      const { exportPosterPdf } = await import("@/lib/poster-export");
      const bytes = await exportPosterPdf(posterRef.current);
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const filename = `poster-${templateId}-${slug(content.title || "poster")}.pdf`;
      saveAs(blob, filename);
      toast.success("PDF berhasil dibuat", {
        description: `${filename} · A4 portrait`,
      });
    } catch (err) {
      console.error(err);
      toast.error("Gagal export PDF", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    } finally {
      setExporting(null);
    }
  };

  return (
    <div className="container max-w-7xl py-8 md:py-12">
      <Link
        href="/"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6"
      >
        <ArrowLeft className="h-3.5 w-3.5" /> Kembali ke beranda
      </Link>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-8">
        <div className="flex items-start gap-4">
          <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <ImageIcon className="h-6 w-6" />
          </span>
          <div>
            <h1 className="text-2xl md:text-3xl font-semibold tracking-tight leading-tight">
              Poster Penyuluhan
            </h1>
            <p className="mt-1 text-muted-foreground text-sm md:text-base">
              Pilih template, edit teks & warna, download PNG atau PDF siap cetak.
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-3.5 w-3.5" /> Reset
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={downloadPng}
            disabled={exporting !== null}
          >
            {exporting === "png" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Memproses...
              </>
            ) : (
              <>
                <Sparkles className="h-3.5 w-3.5" /> Download PNG
              </>
            )}
          </Button>
          <Button size="sm" onClick={downloadPdf} disabled={exporting !== null}>
            {exporting === "pdf" ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" /> Memproses...
              </>
            ) : (
              <>
                <FileDown className="h-3.5 w-3.5" /> Download PDF A4
              </>
            )}
          </Button>
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card p-5 md:p-6 mb-6">
        <TemplatePicker selected={templateId} onChange={handleTemplateChange} />
      </div>

      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,4fr)] gap-6">
        <div className="rounded-xl border border-border bg-card p-5 md:p-6 order-2 lg:order-1">
          <PosterForm data={content} onChange={setContent} />
        </div>

        <div className="lg:sticky lg:top-20 lg:self-start order-1 lg:order-2">
          <PosterCanvas
            ref={posterRef}
            templateId={templateId}
            data={content}
          />
          <div className="mt-3 text-xs text-muted-foreground text-center font-mono">
            A4 portrait · 794 × 1123 px (preview) · {getPosterTemplate(templateId)?.name}
          </div>
        </div>
      </div>
    </div>
  );
}

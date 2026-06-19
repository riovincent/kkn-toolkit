"use client";

import { useFormContext } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { fileToDataUrl, dataUrlSizeKb } from "@/lib/image-utils";
import { MAX_GALLERY, type DesaData } from "@/lib/desa-schema";

export function Step5Galeri() {
  const { watch, setValue } = useFormContext<DesaData>();
  const gallery = watch("gallery");

  const handleAdd = async (files: FileList | null) => {
    if (!files || files.length === 0) return;
    const slotsLeft = MAX_GALLERY - gallery.length;
    if (slotsLeft <= 0) {
      toast.error("Galeri penuh", {
        description: `Maksimal ${MAX_GALLERY} foto. Hapus dulu yang lain.`,
      });
      return;
    }
    const queue = Array.from(files).slice(0, slotsLeft);
    for (const file of queue) {
      try {
        const url = await fileToDataUrl(file);
        setValue("gallery", [...watch("gallery"), url], {
          shouldDirty: true,
        });
      } catch (err) {
        toast.error("Gagal upload", {
          description: err instanceof Error ? err.message : "Coba lagi",
        });
      }
    }
  };

  const remove = (idx: number) => {
    setValue(
      "gallery",
      gallery.filter((_, i) => i !== idx),
      { shouldDirty: true }
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Galeri Foto
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Maksimal {MAX_GALLERY} foto. Akan di-embed langsung ke HTML, pilih yang sudah dikompres.
        </p>
        <div className="mt-3 text-sm text-muted-foreground">
          <span className="font-mono text-primary font-semibold">
            {gallery.length}
          </span>{" "}
          / {MAX_GALLERY} foto terpasang
        </div>
      </div>

      {gallery.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
          {gallery.map((src, i) => (
            <div key={i} className="relative group">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={src}
                alt={`Galeri ${i + 1}`}
                className="w-full aspect-square object-cover rounded-lg border border-border"
              />
              <button
                type="button"
                onClick={() => remove(i)}
                className="absolute top-1.5 right-1.5 h-8 w-8 rounded-md bg-background/95 backdrop-blur border border-border flex items-center justify-center text-muted-foreground hover:text-red-500 shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label="Hapus foto"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
              <div className="absolute bottom-1.5 left-1.5 text-[10px] font-mono px-1.5 py-0.5 rounded bg-background/80 backdrop-blur text-muted-foreground">
                {dataUrlSizeKb(src)} KB
              </div>
            </div>
          ))}
        </div>
      )}

      {gallery.length < MAX_GALLERY && (
        <label className="block">
          <div className="w-full rounded-xl border-2 border-dashed border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/[0.02] transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground p-10 cursor-pointer">
            <Plus className="h-6 w-6" />
            <div className="text-sm font-medium">Tambah foto</div>
            <div className="text-xs">PNG, JPG, max 2MB · bisa pilih beberapa sekaligus</div>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={(e) => {
              handleAdd(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
      )}
    </div>
  );
}

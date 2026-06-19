"use client";

import { useFieldArray, useFormContext } from "react-hook-form";
import { Plus, Sparkles, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { POTENSI_KATEGORI, type DesaData } from "@/lib/desa-schema";

export function Step3Potensi() {
  const { control, register } = useFormContext<DesaData>();
  const array = useFieldArray({ control, name: "potensi" });

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Potensi Desa
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          UMKM, wisata, kuliner, kerajinan, atau apapun yang membanggakan dari desa ini.
        </p>
      </div>

      <div className="flex items-center justify-between">
        <div className="text-sm text-muted-foreground">
          <Sparkles className="h-3.5 w-3.5 inline mr-1.5 text-primary" />
          {array.fields.length} potensi tercatat
        </div>
        <Button
          type="button"
          variant="outline"
          size="sm"
          onClick={() =>
            array.append({ nama: "", kategori: "UMKM", deskripsi: "" })
          }
        >
          <Plus className="h-3.5 w-3.5" /> Tambah potensi
        </Button>
      </div>

      {array.fields.length === 0 ? (
        <div className="rounded-xl border-2 border-dashed border-border bg-muted/30 p-10 text-center">
          <Sparkles className="h-8 w-8 text-muted-foreground/60 mx-auto mb-3" />
          <p className="font-medium">Belum ada potensi</p>
          <p className="text-sm text-muted-foreground mt-1">
            Klik &ldquo;Tambah potensi&rdquo; untuk mulai mengisi.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {array.fields.map((field, i) => (
            <div
              key={field.id}
              className="rounded-xl border border-border bg-card p-4 md:p-5 relative"
            >
              <button
                type="button"
                onClick={() => array.remove(i)}
                className="absolute top-3 right-3 h-8 w-8 rounded-md hover:bg-muted flex items-center justify-center text-muted-foreground hover:text-red-500"
                aria-label="Hapus potensi"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>

              <div className="grid sm:grid-cols-2 gap-3 pr-10">
                <div>
                  <Label className="mb-1.5 block text-xs">Nama potensi</Label>
                  <Input
                    placeholder="Keripik Pisang Bu Aminah"
                    {...register(`potensi.${i}.nama` as const)}
                  />
                </div>
                <div>
                  <Label className="mb-1.5 block text-xs">Kategori</Label>
                  <select
                    className="flex h-11 w-full rounded-lg border border-border bg-background px-3.5 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary/60"
                    {...register(`potensi.${i}.kategori` as const)}
                  >
                    {POTENSI_KATEGORI.map((k) => (
                      <option key={k} value={k}>
                        {k}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-3 pr-10">
                <Label className="mb-1.5 block text-xs">Deskripsi singkat</Label>
                <Textarea
                  rows={2}
                  placeholder="Produk keripik pisang manis-asin, sudah dijual di marketplace."
                  {...register(`potensi.${i}.deskripsi` as const)}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

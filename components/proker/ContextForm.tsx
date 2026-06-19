"use client";

import { useFormContext } from "react-hook-form";
import { Check } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { BIDANG, POTENSI, type BidangId, type PotensiTag } from "@/lib/proker-bidang";
import type { DesaContext } from "@/lib/desa-context";
import { cn } from "@/lib/utils";

export function ContextForm() {
  const {
    register,
    watch,
    setValue,
    formState: { errors },
  } = useFormContext<DesaContext>();

  const potensi = watch("potensi");
  const bidangFokus = watch("bidangFokus");

  const togglePotensi = (id: PotensiTag) => {
    const set = new Set(potensi);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    setValue("potensi", Array.from(set), { shouldDirty: true });
  };

  const toggleBidang = (id: BidangId) => {
    const set = new Set(bidangFokus);
    if (set.has(id)) set.delete(id);
    else set.add(id);
    setValue("bidangFokus", Array.from(set), { shouldDirty: true });
  };

  return (
    <div className="space-y-8">
      {/* Identitas desa */}
      <Section title="Identitas Desa" eyebrow="01">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nama desa *" error={errors.namaDesa?.message}>
            <Input placeholder="Desa Makmur Jaya" {...register("namaDesa")} />
          </Field>
          <Field label="Kecamatan">
            <Input placeholder="Kec. Sukamaju" {...register("kecamatan")} />
          </Field>
          <Field label="Kabupaten/Kota">
            <Input placeholder="Kab. Indragiri Hulu" {...register("kabupaten")} />
          </Field>
          <Field label="Provinsi">
            <Input placeholder="Riau" {...register("provinsi")} />
          </Field>
        </div>
      </Section>

      {/* Potensi desa */}
      <Section
        title="Potensi Desa"
        eyebrow="02"
        hint="Pilih semua yang relevan — semakin spesifik, semakin tepat rekomendasinya"
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
          {POTENSI.map((p) => {
            const isSelected = potensi.includes(p.id);
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => togglePotensi(p.id)}
                className={cn(
                  "relative flex items-center gap-2.5 rounded-lg border px-3 py-2.5 text-left text-sm transition-all",
                  isSelected
                    ? "border-primary bg-primary/[0.05] ring-1 ring-primary/30"
                    : "border-border hover:border-primary/40 hover:bg-muted/40"
                )}
              >
                <span className="text-lg shrink-0">{p.emoji}</span>
                <span className="flex-1 font-medium leading-tight">{p.name}</span>
                {isSelected && (
                  <span className="flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground shrink-0">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Section>

      {/* Masalah utama */}
      <Section title="Masalah Utama Desa" eyebrow="03" hint="opsional — bantu lu ingat fokus">
        <Textarea
          rows={3}
          placeholder="Contoh: Banyak UMKM lokal yang belum tahu cara jualan online. Sungai sering tersumbat sampah plastik. Anak SD masih kesulitan membaca."
          {...register("masalah")}
        />
      </Section>

      {/* Bidang fokus */}
      <Section
        title="Bidang Fokus"
        eyebrow="04"
        hint="Pilih 1 atau lebih bidang KKN — atau kosongkan untuk lihat semua"
      >
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
          {BIDANG.map((b) => {
            const isSelected = bidangFokus.includes(b.id);
            const Icon = b.icon;
            return (
              <button
                key={b.id}
                type="button"
                onClick={() => toggleBidang(b.id)}
                className={cn(
                  "relative flex items-start gap-3 rounded-xl border p-3.5 text-left transition-all",
                  isSelected
                    ? "border-primary bg-primary/[0.04] ring-1 ring-primary/30"
                    : "border-border hover:border-primary/40 hover:bg-muted/40"
                )}
              >
                <span
                  className={cn(
                    "flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br",
                    b.color
                  )}
                >
                  <Icon className="h-4 w-4" />
                </span>
                <span className="flex-1 min-w-0">
                  <span className="block font-semibold text-sm">{b.name}</span>
                  <span className="block text-xs text-muted-foreground mt-0.5 leading-snug">
                    {b.description}
                  </span>
                </span>
                {isSelected && (
                  <span className="absolute top-2 right-2 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-2.5 w-2.5" />
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </Section>

      {/* KKN context */}
      <Section title="Konteks KKN" eyebrow="05" hint="untuk laporan & sizing proker">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Jumlah mahasiswa">
            <Input placeholder="12 orang" {...register("jumlahMahasiswa")} />
          </Field>
          <Field label="Durasi KKN">
            <Input placeholder="40 hari" {...register("durasi")} />
          </Field>
          <Field label="Universitas">
            <Input placeholder="Universitas Riau" {...register("university")} />
          </Field>
          <Field label="Kelompok / nomor">
            <Input placeholder="Kelompok 17" {...register("groupName")} />
          </Field>
          <Field label="Periode KKN">
            <Input placeholder="Juli – Agustus 2026" {...register("period")} />
          </Field>
        </div>
      </Section>
    </div>
  );
}

function Section({
  title,
  eyebrow,
  hint,
  children,
}: {
  title: string;
  eyebrow: string;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <div className="flex items-baseline gap-3 mb-4">
        <span className="text-xs font-mono uppercase tracking-wider text-primary">
          {eyebrow}
        </span>
        <h2 className="text-lg font-semibold tracking-tight">{title}</h2>
      </div>
      {hint && <p className="text-sm text-muted-foreground mb-4">{hint}</p>}
      {children}
    </div>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <Label className="mb-1.5 block">{label}</Label>
      {children}
      {error && <p className="mt-1.5 text-xs text-red-500">{error}</p>}
    </div>
  );
}

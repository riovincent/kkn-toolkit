"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUpload } from "@/components/ui/image-upload";
import { Field } from "@/components/shared/FormSection";
import type { DesaData } from "@/lib/desa-schema";

export function Step1Identitas() {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = useFormContext<DesaData>();

  const logo = watch("logo");
  const cover = watch("cover");

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Identitas Desa
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Mulai dari yang paling dasar — nama, lokasi, dan ciri khas desa.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Nama desa *" error={errors.name?.message}>
          <Input placeholder="Desa Makmur Jaya" {...register("name")} />
        </Field>
        <Field label="Tahun berdiri" hint="opsional">
          <Input placeholder="1925" {...register("foundedYear")} />
        </Field>
        <Field label="Kecamatan">
          <Input placeholder="Kec. Sukamaju" {...register("subDistrict")} />
        </Field>
        <Field label="Kabupaten / Kota">
          <Input placeholder="Kab. Indragiri Hulu" {...register("district")} />
        </Field>
        <Field label="Provinsi">
          <Input placeholder="Riau" {...register("province")} />
        </Field>
        <Field label="Kode pos" hint="opsional">
          <Input placeholder="29371" {...register("postalCode")} />
        </Field>
      </div>

      <Field label="Slogan / motto" hint="muncul di hero website">
        <Input
          placeholder="Desa Mandiri Pangan & Wisata Alam"
          maxLength={120}
          {...register("slogan")}
        />
      </Field>

      <Field label="Tentang desa" hint="cerita singkat — sejarah, karakter, visi">
        <Textarea
          rows={5}
          placeholder="Desa Makmur Jaya didirikan pada tahun 1925 oleh sekelompok perantau dari pesisir..."
          {...register("about")}
        />
      </Field>

      <div className="grid sm:grid-cols-[1fr_2fr] gap-4">
        <Field label="Logo desa" hint="square">
          <ImageUpload
            value={logo}
            onChange={(v) => setValue("logo", v, { shouldDirty: true })}
            aspectRatio="square"
            variant="logo"
            label="Upload logo"
          />
        </Field>
        <Field label="Foto cover" hint="hero/banner utama">
          <ImageUpload
            value={cover}
            onChange={(v) => setValue("cover", v, { shouldDirty: true })}
            aspectRatio="wide"
            label="Upload foto cover"
          />
        </Field>
      </div>
    </div>
  );
}

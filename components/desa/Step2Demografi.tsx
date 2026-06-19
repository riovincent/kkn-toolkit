"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Field } from "@/components/shared/FormSection";
import type { DesaData } from "@/lib/desa-schema";

export function Step2Demografi() {
  const { register } = useFormContext<DesaData>();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Demografi & Geografi
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Jumlah penduduk, KK, luas wilayah, dan batas-batas desa.
        </p>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Populasi
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Jumlah penduduk" hint="contoh: 1.234">
            <Input placeholder="1.234" {...register("population")} />
          </Field>
          <Field label="Kepala keluarga (KK)">
            <Input placeholder="342" {...register("households")} />
          </Field>
          <Field label="Jumlah laki-laki">
            <Input placeholder="612" {...register("male")} />
          </Field>
          <Field label="Jumlah perempuan">
            <Input placeholder="622" {...register("female")} />
          </Field>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Luas wilayah
        </div>
        <Field label="Luas wilayah">
          <Input placeholder="4.2 km²" {...register("area")} />
        </Field>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Batas wilayah
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Sebelah utara">
            <Input placeholder="Desa Suka Maju" {...register("borderNorth")} />
          </Field>
          <Field label="Sebelah selatan">
            <Input placeholder="Desa Suka Damai" {...register("borderSouth")} />
          </Field>
          <Field label="Sebelah timur">
            <Input placeholder="Sungai Indragiri" {...register("borderEast")} />
          </Field>
          <Field label="Sebelah barat">
            <Input placeholder="Hutan lindung" {...register("borderWest")} />
          </Field>
        </div>
      </div>
    </div>
  );
}

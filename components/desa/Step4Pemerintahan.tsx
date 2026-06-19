"use client";

import { useFormContext } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field } from "@/components/shared/FormSection";
import type { DesaData } from "@/lib/desa-schema";

export function Step4Pemerintahan() {
  const { register } = useFormContext<DesaData>();

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Pemerintahan & Kontak
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Kepala desa, alamat kantor, dan kanal komunikasi.
        </p>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Kepala desa
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Nama kepala desa">
            <Input placeholder="Bapak Hasan Basri, S.Pd" {...register("headName")} />
          </Field>
          <Field label="Masa jabatan">
            <Input placeholder="2024 – 2030" {...register("headPeriod")} />
          </Field>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Kontak kantor
        </div>
        <Field label="Alamat kantor desa">
          <Textarea
            rows={2}
            placeholder="Jl. Raya Desa No. 1, Dusun Tengah"
            {...register("officeAddress")}
          />
        </Field>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Field label="Telepon">
            <Input placeholder="(0769) 12345" {...register("phone")} />
          </Field>
          <Field label="Email">
            <Input
              type="email"
              placeholder="desa@example.id"
              {...register("email")}
            />
          </Field>
        </div>
      </div>

      <div>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Sosial media{" "}
          <span className="font-sans normal-case font-normal text-muted-foreground/80">
            opsional
          </span>
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Instagram">
            <Input placeholder="@desamakmurjaya" {...register("instagram")} />
          </Field>
          <Field label="Facebook">
            <Input placeholder="Desa Makmur Jaya" {...register("facebook")} />
          </Field>
        </div>
      </div>
    </div>
  );
}

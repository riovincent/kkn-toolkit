"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUpload } from "@/components/ui/image-upload";
import { Field } from "@/components/shared/FormSection";
import type { SertifikatSetup, Signatory } from "@/lib/sertifikat-types";

type Props = {
  setup: SertifikatSetup;
  onUpdateOrganization: (v: string) => void;
  onUpdateLogo: (v: string) => void;
  onUpdateAcara: (patch: Partial<SertifikatSetup["acara"]>) => void;
  onUpdateSignatory: (which: 1 | 2, patch: Partial<Signatory>) => void;
  onSetSignatoriesCount: (count: 1 | 2) => void;
};

const emptySig = (): Signatory => ({
  name: "",
  role: "",
  signature: "",
  stamp: "",
});

export function Step2Detail({
  setup,
  onUpdateOrganization,
  onUpdateLogo,
  onUpdateAcara,
  onUpdateSignatory,
  onSetSignatoriesCount,
}: Props) {
  const hasTwo = setup.signatories.length === 2;
  const sig1 = setup.signatories[0];
  const sig2 = setup.signatories.length === 2 ? setup.signatories[1] : null;

  return (
    <div className="space-y-7">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Detail Kegiatan
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Isi teks yang akan muncul di sertifikat dan info penandatangan.
        </p>
      </div>

      {/* Organization */}
      <section>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Organisasi
        </div>
        <Field label="Nama organisasi / kelompok" hint="muncul di atas sertifikat">
          <Input
            placeholder="KKN Kelompok 17 · Universitas Riau"
            value={setup.organization}
            onChange={(e) => onUpdateOrganization(e.target.value)}
          />
        </Field>
        <div className="mt-4">
          <Label className="mb-2 block">Logo</Label>
          <div className="max-w-[180px]">
            <ImageUpload
              value={setup.logo}
              onChange={onUpdateLogo}
              aspectRatio="square"
              variant="logo"
              label="Upload logo"
            />
          </div>
        </div>
      </section>

      {/* Sertifikat text */}
      <section>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Teks sertifikat
        </div>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Heading (judul)">
            <Input
              placeholder="SERTIFIKAT"
              value={setup.acara.heading}
              onChange={(e) => onUpdateAcara({ heading: e.target.value })}
            />
          </Field>
          <Field label="Sub-heading">
            <Input
              placeholder="PARTISIPASI"
              value={setup.acara.subheading}
              onChange={(e) => onUpdateAcara({ subheading: e.target.value })}
            />
          </Field>
        </div>
        <Field label="Teks intro" hint="muncul di atas nama peserta" className="mt-4">
          <Input
            placeholder="Diberikan kepada"
            value={setup.acara.intro}
            onChange={(e) => onUpdateAcara({ intro: e.target.value })}
          />
        </Field>
      </section>

      {/* Event details */}
      <section>
        <div className="text-xs font-mono uppercase tracking-wider text-primary mb-3">
          Detail acara
        </div>
        <Field label="Nama acara">
          <Input
            placeholder="Pelatihan Foto Produk untuk UMKM"
            value={setup.acara.eventName}
            onChange={(e) => onUpdateAcara({ eventName: e.target.value })}
          />
        </Field>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Field label="Tanggal acara">
            <Input
              placeholder="Sabtu, 14 Juli 2026"
              value={setup.acara.eventDate}
              onChange={(e) => onUpdateAcara({ eventDate: e.target.value })}
            />
          </Field>
          <Field label="Lokasi acara">
            <Input
              placeholder="Balai Desa Makmur Jaya"
              value={setup.acara.eventLocation}
              onChange={(e) => onUpdateAcara({ eventLocation: e.target.value })}
            />
          </Field>
        </div>
        <Field
          label="Narasi pengakuan"
          hint="pakai {keterangan} sebagai placeholder dari kolom keterangan CSV"
          className="mt-4"
        >
          <Textarea
            rows={3}
            value={setup.acara.narrative}
            onChange={(e) => onUpdateAcara({ narrative: e.target.value })}
          />
        </Field>
        <Field label="Teks penutup" hint="opsional, kalimat penutup di bawah" className="mt-4">
          <Input
            placeholder="Semoga sertifikat ini bermanfaat..."
            value={setup.acara.penutup}
            onChange={(e) => onUpdateAcara({ penutup: e.target.value })}
          />
        </Field>
        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          <Field label="Diterbitkan di">
            <Input
              placeholder="Indragiri Hulu"
              value={setup.acara.issuingPlace}
              onChange={(e) => onUpdateAcara({ issuingPlace: e.target.value })}
            />
          </Field>
          <Field label="Tanggal terbit">
            <Input
              placeholder="15 Juli 2026"
              value={setup.acara.issuingDate}
              onChange={(e) => onUpdateAcara({ issuingDate: e.target.value })}
            />
          </Field>
        </div>
      </section>

      {/* Signatories */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-mono uppercase tracking-wider text-primary">
            Penandatangan
          </div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onSetSignatoriesCount(hasTwo ? 1 : 2)}
          >
            {hasTwo ? (
              <>
                <Trash2 className="h-3.5 w-3.5" /> Hapus penandatangan 2
              </>
            ) : (
              <>
                <Plus className="h-3.5 w-3.5" /> Tambah penandatangan 2
              </>
            )}
          </Button>
        </div>

        <SignatoryCard
          label="Penandatangan 1"
          sig={sig1}
          onUpdate={(patch) => onUpdateSignatory(1, patch)}
        />
        {sig2 && (
          <div className="mt-4">
            <SignatoryCard
              label="Penandatangan 2"
              sig={sig2}
              onUpdate={(patch) => onUpdateSignatory(2, patch)}
            />
          </div>
        )}
      </section>
    </div>
  );
}

function SignatoryCard({
  label,
  sig,
  onUpdate,
}: {
  label: string;
  sig: Signatory;
  onUpdate: (patch: Partial<Signatory>) => void;
}) {
  return (
    <div className="rounded-xl border border-border bg-card p-4 md:p-5 space-y-4">
      <div className="text-sm font-semibold">{label}</div>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Nama">
          <Input
            placeholder="Andi Pratama"
            value={sig.name}
            onChange={(e) => onUpdate({ name: e.target.value })}
          />
        </Field>
        <Field label="Jabatan">
          <Input
            placeholder="Ketua Kelompok KKN"
            value={sig.role}
            onChange={(e) => onUpdate({ role: e.target.value })}
          />
        </Field>
        <Field label="Tanda tangan" hint="PNG transparan ideal">
          <ImageUpload
            value={sig.signature}
            onChange={(v) => onUpdate({ signature: v })}
            aspectRatio="wide"
            label="Upload tanda tangan"
          />
        </Field>
        <Field label="Cap basah" hint="opsional">
          <ImageUpload
            value={sig.stamp}
            onChange={(v) => onUpdate({ stamp: v })}
            aspectRatio="square"
            variant="logo"
            label="Upload cap"
          />
        </Field>
      </div>
    </div>
  );
}

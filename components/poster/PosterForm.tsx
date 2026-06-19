"use client";

import { Plus, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ImageUpload } from "@/components/ui/image-upload";
import {
  POINTS_MAX,
  POINTS_MIN,
  SUBTITLE_MAX,
  TITLE_MAX,
  type PosterContent,
} from "@/lib/poster-types";
import { cn } from "@/lib/utils";

type Props = {
  data: PosterContent;
  onChange: (next: PosterContent) => void;
};

const PRESET_COLORS = [
  "#2d5016",
  "#0369a1",
  "#fbbf24",
  "#ea580c",
  "#92400e",
  "#0f172a",
  "#7c3aed",
  "#e11d48",
];

export function PosterForm({ data, onChange }: Props) {
  const set = <K extends keyof PosterContent>(k: K, v: PosterContent[K]) =>
    onChange({ ...data, [k]: v });

  const setPoint = (i: number, value: string) => {
    const next = [...data.points];
    next[i] = value;
    onChange({ ...data, points: next });
  };

  const addPoint = () => {
    if (data.points.length >= POINTS_MAX) return;
    onChange({ ...data, points: [...data.points, ""] });
  };

  const removePoint = (i: number) => {
    if (data.points.length <= POINTS_MIN) return;
    onChange({ ...data, points: data.points.filter((_, idx) => idx !== i) });
  };

  return (
    <div className="space-y-5">
      {/* Title */}
      <div>
        <div className="flex items-baseline justify-between mb-1.5">
          <Label htmlFor="title">Judul</Label>
          <span
            className={cn(
              "text-[11px] font-mono",
              data.title.length > TITLE_MAX
                ? "text-red-500"
                : data.title.length > TITLE_MAX - 10
                ? "text-amber-500"
                : "text-muted-foreground"
            )}
          >
            {data.title.length}/{TITLE_MAX}
          </span>
        </div>
        <Input
          id="title"
          placeholder="Cuci Tangan Pakai Sabun"
          value={data.title}
          maxLength={TITLE_MAX + 20}
          onChange={(e) => set("title", e.target.value)}
        />
      </div>

      {/* Subtitle */}
      <div>
        <div className="flex items-baseline justify-between mb-1.5">
          <Label htmlFor="subtitle">Sub-judul</Label>
          <span
            className={cn(
              "text-[11px] font-mono",
              data.subtitle.length > SUBTITLE_MAX
                ? "text-red-500"
                : data.subtitle.length > SUBTITLE_MAX - 20
                ? "text-amber-500"
                : "text-muted-foreground"
            )}
          >
            {data.subtitle.length}/{SUBTITLE_MAX}
          </span>
        </div>
        <Textarea
          id="subtitle"
          rows={2}
          placeholder="Cegah penyakit menular lewat kebiasaan kecil yang berdampak besar."
          value={data.subtitle}
          maxLength={SUBTITLE_MAX + 20}
          onChange={(e) => set("subtitle", e.target.value)}
        />
      </div>

      {/* Points */}
      <div>
        <div className="flex items-baseline justify-between mb-2">
          <Label>
            Poin isi
            <span className="ml-1.5 text-xs font-normal text-muted-foreground">
              {POINTS_MIN}–{POINTS_MAX} item
            </span>
          </Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={addPoint}
            disabled={data.points.length >= POINTS_MAX}
          >
            <Plus className="h-3.5 w-3.5" /> Tambah
          </Button>
        </div>
        <div className="space-y-2">
          {data.points.map((p, i) => (
            <div key={i} className="flex items-start gap-2">
              <span className="mt-3 text-xs font-mono text-muted-foreground w-6 text-right shrink-0">
                {i + 1}.
              </span>
              <Input
                placeholder={`Poin ke-${i + 1}`}
                value={p}
                onChange={(e) => setPoint(i, e.target.value)}
              />
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => removePoint(i)}
                disabled={data.points.length <= POINTS_MIN}
              >
                <Trash2 className="h-3.5 w-3.5 text-muted-foreground" />
              </Button>
            </div>
          ))}
        </div>
      </div>

      {/* Date + Time + Location */}
      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <Label htmlFor="date" className="mb-1.5 block">Tanggal</Label>
          <Input
            id="date"
            placeholder="Sabtu, 14 Juli 2026"
            value={data.date}
            onChange={(e) => set("date", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="time" className="mb-1.5 block">Waktu</Label>
          <Input
            id="time"
            placeholder="08.00 – 11.00 WIB"
            value={data.time}
            onChange={(e) => set("time", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="location" className="mb-1.5 block">Lokasi</Label>
          <Input
            id="location"
            placeholder="Balai Desa"
            value={data.location}
            onChange={(e) => set("location", e.target.value)}
          />
        </div>
        <div>
          <Label htmlFor="organizer" className="mb-1.5 block">Penyelenggara</Label>
          <Input
            id="organizer"
            placeholder="KKN Kelompok 17"
            value={data.organizer}
            onChange={(e) => set("organizer", e.target.value)}
          />
        </div>
      </div>

      {/* CTA */}
      <div>
        <Label htmlFor="cta" className="mb-1.5 block">
          Call to Action (CTA)
          <span className="ml-1.5 text-xs font-normal text-muted-foreground">
            kalimat ajakan / pengumuman
          </span>
        </Label>
        <Input
          id="cta"
          placeholder="Hadir & Gratis!"
          value={data.cta}
          maxLength={40}
          onChange={(e) => set("cta", e.target.value)}
        />
      </div>

      {/* Logo + Accent */}
      <div className="grid sm:grid-cols-[1fr_1fr] gap-4">
        <div>
          <Label className="mb-2 block">
            Logo
            <span className="ml-1.5 text-xs font-normal text-muted-foreground">opsional</span>
          </Label>
          <ImageUpload
            value={data.logo}
            onChange={(v) => set("logo", v)}
            aspectRatio="square"
            variant="logo"
            label="Upload logo"
          />
        </div>
        <div>
          <Label className="mb-2 block">Warna accent</Label>
          <div className="flex items-center gap-3">
            <label className="relative h-11 w-11 rounded-lg border border-border overflow-hidden cursor-pointer shrink-0">
              <input
                type="color"
                value={data.accent}
                onChange={(e) => set("accent", e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer"
                aria-label="Pilih warna"
              />
              <div className="w-full h-full" style={{ background: data.accent }} />
            </label>
            <Input
              value={data.accent}
              onChange={(e) => set("accent", e.target.value)}
              className="font-mono uppercase"
              maxLength={7}
            />
          </div>
          <div className="grid grid-cols-8 gap-1.5 mt-3">
            {PRESET_COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => set("accent", c)}
                className="aspect-square rounded-md border border-border hover:scale-110 transition-transform"
                style={{ background: c }}
                aria-label={`Pilih ${c}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

"use client";

import { AlignCenter, AlignLeft, AlignRight, EyeOff, RotateCcw, Eye } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type {
  ElementKey,
  ElementStyle,
  FontFamily,
  TextAlign,
} from "@/lib/sertifikat-types";
import { cn } from "@/lib/utils";

const ELEMENT_LABELS: Record<ElementKey, string> = {
  heading: "Heading (SERTIFIKAT)",
  subheading: "Sub-heading (PARTISIPASI)",
  intro: "Intro (Diberikan kepada)",
  nama: "Nama peserta",
  narasi: "Narasi pengakuan",
  eventName: "Nama acara",
  eventDate: "Tanggal acara",
  eventLocation: "Lokasi acara",
  penutup: "Teks penutup",
  issuingInfo: "Tempat & tanggal terbit",
  sig1Role: "Jabatan penandatangan 1",
  sig1Name: "Nama penandatangan 1",
  sig2Role: "Jabatan penandatangan 2",
  sig2Name: "Nama penandatangan 2",
  logo: "Logo",
  organization: "Nama organisasi",
};

type Props = {
  elementKey: ElementKey | null;
  style: ElementStyle | null;
  onUpdate: (patch: Partial<ElementStyle>) => void;
  onReset: () => void;
  onResetAll: () => void;
};

const FONT_OPTIONS: { id: FontFamily; name: string }[] = [
  { id: "poppins", name: "Poppins" },
  { id: "playfair", name: "Playfair Display" },
  { id: "great-vibes", name: "Great Vibes" },
];

export function ElementEditor({
  elementKey,
  style,
  onUpdate,
  onReset,
  onResetAll,
}: Props) {
  if (!elementKey || !style) {
    return (
      <div className="rounded-xl border border-dashed border-border bg-muted/30 p-6 text-center">
        <p className="text-sm font-medium">Tidak ada elemen terpilih</p>
        <p className="text-xs text-muted-foreground mt-1.5">
          Klik salah satu teks di sertifikat di sebelah kiri untuk edit posisi,
          font, ukuran, dan warnanya.
        </p>
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onResetAll}
          className="mt-4"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset semua ke default
        </Button>
      </div>
    );
  }

  return (
    <div className="rounded-xl border border-border bg-card p-4 space-y-4">
      <div className="flex items-start justify-between gap-3 pb-3 border-b border-border">
        <div>
          <div className="text-xs font-mono uppercase tracking-wider text-primary mb-1">
            Elemen terpilih
          </div>
          <div className="font-semibold">{ELEMENT_LABELS[elementKey]}</div>
        </div>
        <Button type="button" variant="ghost" size="sm" onClick={onReset}>
          <RotateCcw className="h-3.5 w-3.5" /> Reset
        </Button>
      </div>

      {/* Visible toggle */}
      <div className="flex items-center justify-between">
        <Label className="text-sm">Tampilkan di sertifikat</Label>
        <Button
          type="button"
          variant={style.visible ? "default" : "outline"}
          size="sm"
          onClick={() => onUpdate({ visible: !style.visible })}
        >
          {style.visible ? (
            <>
              <Eye className="h-3.5 w-3.5" /> Visible
            </>
          ) : (
            <>
              <EyeOff className="h-3.5 w-3.5" /> Hidden
            </>
          )}
        </Button>
      </div>

      {/* Font family */}
      <div>
        <Label className="text-xs mb-1.5 block">Font family</Label>
        <select
          className="w-full h-10 rounded-lg border border-border bg-background px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/30 focus-visible:border-primary/60"
          value={style.fontFamily}
          onChange={(e) => onUpdate({ fontFamily: e.target.value as FontFamily })}
        >
          {FONT_OPTIONS.map((f) => (
            <option key={f.id} value={f.id} style={{ fontFamily: previewFontFamily(f.id) }}>
              {f.name}
            </option>
          ))}
        </select>
      </div>

      {/* Font weight + italic */}
      <div className="grid grid-cols-2 gap-2">
        <Button
          type="button"
          variant={style.fontWeight === "bold" ? "default" : "outline"}
          size="sm"
          onClick={() =>
            onUpdate({ fontWeight: style.fontWeight === "bold" ? "regular" : "bold" })
          }
        >
          <strong>B</strong> Bold
        </Button>
        <Button
          type="button"
          variant={style.italic ? "default" : "outline"}
          size="sm"
          onClick={() => onUpdate({ italic: !style.italic })}
        >
          <em>I</em> Italic
        </Button>
      </div>

      {/* Font size slider */}
      <div>
        <div className="flex items-baseline justify-between mb-1">
          <Label className="text-xs">Font size</Label>
          <span className="text-[11px] font-mono text-muted-foreground">
            {style.fontSize}px
          </span>
        </div>
        <input
          type="range"
          min={8}
          max={72}
          step={1}
          value={style.fontSize}
          onChange={(e) => onUpdate({ fontSize: Number(e.target.value) })}
          className="w-full accent-primary"
        />
      </div>

      {/* Alignment */}
      <div>
        <Label className="text-xs mb-1.5 block">Alignment</Label>
        <div className="grid grid-cols-3 gap-1.5">
          {(["left", "center", "right"] as TextAlign[]).map((a) => (
            <Button
              key={a}
              type="button"
              variant={style.align === a ? "default" : "outline"}
              size="sm"
              onClick={() => onUpdate({ align: a })}
            >
              {a === "left" && <AlignLeft className="h-3.5 w-3.5" />}
              {a === "center" && <AlignCenter className="h-3.5 w-3.5" />}
              {a === "right" && <AlignRight className="h-3.5 w-3.5" />}
            </Button>
          ))}
        </div>
      </div>

      {/* Color picker */}
      <div>
        <Label className="text-xs mb-1.5 block">Warna teks</Label>
        <div className="flex items-center gap-2">
          <label className="relative h-10 w-10 rounded-md border border-border overflow-hidden cursor-pointer shrink-0">
            <input
              type="color"
              value={style.color}
              onChange={(e) => onUpdate({ color: e.target.value })}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="w-full h-full" style={{ background: style.color }} />
          </label>
          <Input
            value={style.color}
            onChange={(e) => onUpdate({ color: e.target.value })}
            className="font-mono uppercase h-10"
            maxLength={7}
          />
        </div>
      </div>

      {/* Position display (read-only — set by drag) */}
      <div>
        <Label className="text-xs mb-1.5 block">Posisi</Label>
        <div className="grid grid-cols-2 gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono text-muted-foreground w-3">x</span>
            <Input
              type="number"
              value={Math.round(style.x)}
              onChange={(e) =>
                onUpdate({
                  x: Math.max(0, Math.min(100, Number(e.target.value))),
                })
              }
              className="h-8 text-xs font-mono"
              min={0}
              max={100}
            />
          </div>
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] font-mono text-muted-foreground w-3">y</span>
            <Input
              type="number"
              value={Math.round(style.y)}
              onChange={(e) =>
                onUpdate({
                  y: Math.max(0, Math.min(100, Number(e.target.value))),
                })
              }
              className="h-8 text-xs font-mono"
              min={0}
              max={100}
            />
          </div>
        </div>
        <p className="text-[10px] text-muted-foreground mt-1.5">
          Atau drag elemen di canvas sebelah kiri.
        </p>
      </div>

      <div className="pt-3 border-t border-border">
        <Button
          type="button"
          variant="ghost"
          size="sm"
          onClick={onResetAll}
          className={cn("w-full")}
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset semua elemen
        </Button>
      </div>
    </div>
  );
}

function previewFontFamily(id: FontFamily): string {
  return id === "poppins"
    ? "Poppins, sans-serif"
    : id === "playfair"
    ? "'Playfair Display', serif"
    : "'Great Vibes', cursive";
}

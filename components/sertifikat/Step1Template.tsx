"use client";

import { Check, Upload } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ImageUpload } from "@/components/ui/image-upload";
import {
  SERTIFIKAT_TEMPLATES,
  type SertifikatSetup,
  type SertifikatTemplateId,
} from "@/lib/sertifikat-types";
import { cn } from "@/lib/utils";

const PRESET_COLORS = [
  "#2d5016",
  "#7c5a1e",
  "#1d4ed8",
  "#0f172a",
  "#b91c1c",
  "#7c3aed",
  "#0891b2",
  "#ea580c",
];

type Props = {
  setup: SertifikatSetup;
  onTemplateChange: (id: SertifikatTemplateId) => void;
  onAccentChange: (hex: string) => void;
  onCustomBackgroundChange: (dataUrl: string) => void;
};

export function Step1Template({
  setup,
  onTemplateChange,
  onAccentChange,
  onCustomBackgroundChange,
}: Props) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Pilih Template Sertifikat
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          4 design bawaan atau upload background custom (PNG/JPG A4 landscape).
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
        {SERTIFIKAT_TEMPLATES.map((t) => {
          const isSelected = setup.templateId === t.id;
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => onTemplateChange(t.id)}
              className={cn(
                "group relative rounded-xl border overflow-hidden text-left transition-all",
                isSelected
                  ? "border-primary ring-2 ring-primary/20"
                  : "border-border hover:border-primary/40"
              )}
            >
              <div
                className="h-24 relative flex items-end p-3"
                style={{
                  background: `linear-gradient(135deg, ${t.swatches[0]} 0%, ${t.swatches[1]} 100%)`,
                }}
              >
                <Icon
                  className="h-5 w-5"
                  style={{ color: "#fff", opacity: 0.95 }}
                />
                {isSelected && (
                  <span className="absolute top-2 right-2 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-primary-foreground">
                    <Check className="h-3 w-3" />
                  </span>
                )}
              </div>
              <div className="px-3 py-2.5 bg-card">
                <div className="text-sm font-semibold">{t.name}</div>
                <div className="text-[11px] text-muted-foreground line-clamp-1">
                  {t.tagline}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Custom background option */}
      <div
        className={cn(
          "rounded-xl border p-5 transition-all",
          setup.templateId === "custom"
            ? "border-primary ring-2 ring-primary/20 bg-primary/[0.02]"
            : "border-border"
        )}
      >
        <div className="flex items-start gap-3 mb-4">
          <button
            type="button"
            onClick={() => onTemplateChange("custom")}
            className={cn(
              "mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors",
              setup.templateId === "custom"
                ? "border-primary bg-primary"
                : "border-border hover:border-primary/40"
            )}
          >
            {setup.templateId === "custom" && (
              <span className="h-2 w-2 rounded-full bg-primary-foreground" />
            )}
          </button>
          <div className="flex-1">
            <div className="font-semibold flex items-center gap-2">
              <Upload className="h-3.5 w-3.5 text-primary" /> Background custom
            </div>
            <div className="text-sm text-muted-foreground mt-0.5">
              Upload desain sertifikat sendiri sebagai background. Idealnya PNG/JPG A4 landscape
              (3508×2480 @ 300dpi).
            </div>
          </div>
        </div>
        {setup.templateId === "custom" && (
          <div className="ml-8">
            <ImageUpload
              value={setup.customBackground}
              onChange={onCustomBackgroundChange}
              aspectRatio="wide"
              maxMb={5}
              label="Upload background custom"
            />
          </div>
        )}
      </div>

      {/* Accent color */}
      <div>
        <Label className="mb-2 block">Warna accent (untuk border/header template bawaan)</Label>
        <div className="flex items-center gap-3">
          <label className="relative h-11 w-11 rounded-lg border border-border overflow-hidden cursor-pointer shrink-0">
            <input
              type="color"
              value={setup.accent}
              onChange={(e) => onAccentChange(e.target.value)}
              className="absolute inset-0 opacity-0 cursor-pointer"
            />
            <div className="w-full h-full" style={{ background: setup.accent }} />
          </label>
          <Input
            value={setup.accent}
            onChange={(e) => onAccentChange(e.target.value)}
            className="font-mono uppercase max-w-xs"
            maxLength={7}
          />
        </div>
        <div className="grid grid-cols-8 gap-1.5 mt-3 max-w-md">
          {PRESET_COLORS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => onAccentChange(c)}
              className="aspect-square rounded-md border border-border hover:scale-110 transition-transform"
              style={{ background: c }}
              aria-label={`Pilih ${c}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

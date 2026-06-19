"use client";

import { Check } from "lucide-react";
import {
  SERTIFIKAT_TEMPLATES,
  type SertifikatTemplateId,
} from "@/lib/sertifikat-types";
import { cn } from "@/lib/utils";

type Props = {
  selected: SertifikatTemplateId;
  onChange: (id: SertifikatTemplateId) => void;
};

export function SertifikatTemplatePicker({ selected, onChange }: Props) {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
      {SERTIFIKAT_TEMPLATES.map((t) => {
        const isSelected = selected === t.id;
        const Icon = t.icon;
        return (
          <button
            key={t.id}
            type="button"
            onClick={() => onChange(t.id)}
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
                style={{
                  color: t.swatches[0] === "#ffffff" ? t.swatches[0] : "#fff",
                  opacity: 0.95,
                }}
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
  );
}

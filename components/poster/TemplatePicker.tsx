"use client";

import { Check } from "lucide-react";
import { POSTER_TEMPLATES, type PosterTemplateId } from "@/lib/poster-types";
import { cn } from "@/lib/utils";

type Props = {
  selected: PosterTemplateId;
  onChange: (id: PosterTemplateId) => void;
};

export function TemplatePicker({ selected, onChange }: Props) {
  return (
    <div>
      <div className="text-xs font-mono uppercase tracking-wider text-muted-foreground mb-3">
        Template
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2.5">
        {POSTER_TEMPLATES.map((t) => {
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
                className="h-20 relative flex items-end p-3"
                style={{
                  background: `linear-gradient(135deg, ${t.swatches[0]} 0%, ${t.swatches[1]} 100%)`,
                }}
              >
                <Icon
                  className="h-5 w-5"
                  style={{
                    color: t.swatches[0] === "#ffffff" || t.swatches[1] === "#ffffff" ? t.swatches[0] : "#fff",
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
    </div>
  );
}

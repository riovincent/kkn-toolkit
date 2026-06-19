"use client";

import { useRef, useState } from "react";
import { ImagePlus, Upload, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { fileToDataUrl, dataUrlSizeKb } from "@/lib/image-utils";
import { cn } from "@/lib/utils";

type Props = {
  value: string;
  onChange: (dataUrl: string) => void;
  aspectRatio?: "video" | "square" | "wide";
  label?: string;
  className?: string;
  variant?: "cover" | "logo";
  maxMb?: number;
};

const aspect = {
  video: "aspect-video",
  square: "aspect-square",
  wide: "aspect-[5/2]",
};

export function ImageUpload({
  value,
  onChange,
  aspectRatio = "video",
  label,
  className,
  variant = "cover",
  maxMb,
}: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [loading, setLoading] = useState(false);

  const handleFile = async (file: File) => {
    setLoading(true);
    try {
      const url = await fileToDataUrl(file, maxMb);
      onChange(url);
    } catch (err) {
      toast.error("Gagal upload", {
        description: err instanceof Error ? err.message : "Coba lagi",
      });
    } finally {
      setLoading(false);
    }
  };

  const onDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) handleFile(file);
  };

  if (value) {
    return (
      <div className={cn("relative group", className)}>
        <div
          className={cn(
            "rounded-lg overflow-hidden border border-border bg-muted",
            aspect[aspectRatio]
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value} alt={label || "Preview"} className="w-full h-full object-cover" />
        </div>
        <div className="absolute top-2 right-2 flex gap-1.5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="h-8 w-8 rounded-md bg-background/95 backdrop-blur border border-border flex items-center justify-center text-muted-foreground hover:text-foreground shadow-sm"
            aria-label="Ganti gambar"
          >
            <Upload className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => onChange("")}
            className="h-8 w-8 rounded-md bg-background/95 backdrop-blur border border-border flex items-center justify-center text-muted-foreground hover:text-red-500 shadow-sm"
            aria-label="Hapus gambar"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
        <div className="absolute bottom-2 left-2 text-[10px] font-mono px-1.5 py-0.5 rounded bg-background/80 backdrop-blur text-muted-foreground">
          {dataUrlSizeKb(value)} KB
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
        />
      </div>
    );
  }

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        onDrop={onDrop}
        onDragOver={(e) => {
          e.preventDefault();
          e.stopPropagation();
        }}
        disabled={loading}
        className={cn(
          "w-full rounded-lg border-2 border-dashed border-border bg-muted/30 hover:border-primary/50 hover:bg-primary/[0.02] transition-all flex flex-col items-center justify-center gap-2 text-muted-foreground p-6",
          aspect[aspectRatio],
          loading && "opacity-50 cursor-wait"
        )}
      >
        {variant === "logo" ? (
          <ImagePlus className="h-5 w-5" />
        ) : (
          <Upload className="h-5 w-5" />
        )}
        <div className="text-sm font-medium">
          {loading ? "Memproses..." : label || "Upload gambar"}
        </div>
        <div className="text-xs text-muted-foreground/80">PNG, JPG, max {maxMb ?? 2}MB</div>
      </button>
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => e.target.files?.[0] && handleFile(e.target.files[0])}
      />
    </div>
  );
}

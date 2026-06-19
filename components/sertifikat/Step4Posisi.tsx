"use client";

import { useEffect, useRef, useState } from "react";
import { CERT_H, CERT_W, type ElementKey, type ElementStyle, type Participant, type SertifikatSetup } from "@/lib/sertifikat-types";
import { getEffectiveStyle, getTemplateDefaults } from "@/lib/sertifikat-templates";
import { CertificateCanvas } from "./CertificateCanvas";
import { ElementEditor } from "./ElementEditor";
import { useCertFonts } from "./useCertFonts";

type Props = {
  setup: SertifikatSetup;
  onUpdateElement: (key: ElementKey, patch: Partial<ElementStyle>) => void;
  onResetElement: (key: ElementKey) => void;
  onResetAllElements: () => void;
};

const SAMPLE_PARTICIPANT: Participant = {
  nama: "Nama Peserta",
  keterangan: "Peserta",
  nomor: "001",
};

export function Step4Posisi({
  setup,
  onUpdateElement,
  onResetElement,
  onResetAllElements,
}: Props) {
  const [selectedKey, setSelectedKey] = useState<ElementKey | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(0.6);
  useCertFonts();

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (!w) return;
      setScale(Math.min(w / CERT_W, 0.85));
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const participant: Participant = setup.participants[0] ?? SAMPLE_PARTICIPANT;
  const selectedStyle =
    selectedKey === null
      ? null
      : getEffectiveStyle(setup.templateId, selectedKey, setup.elements);

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Atur Posisi & Tampilan
        </h2>
        <p className="mt-1.5 text-muted-foreground">
          Klik salah satu teks di sertifikat untuk edit. Drag untuk pindahkan, sliders untuk
          ukuran, dan picker untuk warna/font.
        </p>
      </div>

      <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,3fr)] gap-5">
        {/* Canvas */}
        <div ref={containerRef} className="rounded-xl border border-border bg-card overflow-hidden">
          <div className="flex items-center gap-1.5 px-3 py-2 border-b border-border bg-muted/30 text-xs text-muted-foreground font-mono">
            <span className="h-2 w-2 rounded-full bg-red-400/70" />
            <span className="h-2 w-2 rounded-full bg-yellow-400/70" />
            <span className="h-2 w-2 rounded-full bg-green-400/70" />
            <span className="ml-2 truncate">
              {Math.round(CERT_W * scale)} × {Math.round(CERT_H * scale)} px (preview · scale {Math.round(scale * 100)}%)
            </span>
          </div>
          <div className="p-3 bg-muted/20 flex items-center justify-center">
            <div
              style={{
                width: CERT_W * scale,
                height: CERT_H * scale,
                position: "relative",
              }}
            >
              <div
                style={{
                  width: CERT_W,
                  height: CERT_H,
                  transform: `scale(${scale})`,
                  transformOrigin: "top left",
                }}
              >
                <CertificateCanvas
                  setup={setup}
                  participant={participant}
                  scale={scale}
                  selectedKey={selectedKey}
                  onSelectElement={setSelectedKey}
                  onMoveElement={(key, x, y) => onUpdateElement(key, { x, y })}
                />
              </div>
            </div>
          </div>
          <div className="px-3 py-2 border-t border-border text-xs text-muted-foreground bg-muted/30">
            Preview pakai{" "}
            <span className="font-medium text-foreground">
              {participant.nama}
            </span>{" "}
            (peserta pertama)
          </div>
        </div>

        {/* Editor panel */}
        <div className="lg:sticky lg:top-20 lg:self-start">
          <ElementEditor
            elementKey={selectedKey}
            style={selectedStyle}
            onUpdate={(patch) => selectedKey && onUpdateElement(selectedKey, patch)}
            onReset={() => selectedKey && onResetElement(selectedKey)}
            onResetAll={onResetAllElements}
          />
        </div>
      </div>
    </div>
  );
}

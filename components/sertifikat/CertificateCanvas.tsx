"use client";

import { forwardRef, useEffect, useMemo, useRef, useState } from "react";
import {
  CERT_H,
  CERT_W,
  type ElementKey,
  type ElementStyle,
  type Participant,
  type SertifikatSetup,
} from "@/lib/sertifikat-types";
import { getEffectiveStyle } from "@/lib/sertifikat-templates";
import { cn } from "@/lib/utils";

// Background style per built-in template.
const bgStyle = (setup: SertifikatSetup): React.CSSProperties => {
  if (setup.templateId === "custom" && setup.customBackground) {
    return {
      backgroundImage: `url(${setup.customBackground})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
    };
  }
  switch (setup.templateId) {
    case "klasik":
      return {
        background: "#fefce8",
        boxShadow: `inset 0 0 0 8px ${setup.accent}, inset 0 0 0 9px #fefce8, inset 0 0 0 12px ${setup.accent}40`,
      };
    case "modern":
      return {
        background:
          "linear-gradient(180deg, #ffffff 0%, #ffffff 96%, " +
          setup.accent +
          "10 100%)",
        borderTop: `12px solid ${setup.accent}`,
      };
    case "elegan":
      return {
        background: "#f8fafc",
        borderLeft: `4px solid ${setup.accent}`,
      };
    case "ceria":
      return {
        background: `linear-gradient(135deg, ${setup.accent} 0%, ${setup.accent} 38%, #dbeafe 38%, #fff 100%)`,
      };
    case "custom":
      return { background: "#ffffff" };
  }
};

const fontFamilyMap: Record<string, string> = {
  poppins: '"Poppins", system-ui, sans-serif',
  playfair: '"Playfair Display", Georgia, serif',
  "great-vibes": '"Great Vibes", cursive',
};

type ElementText = string;

function buildElementContent(
  setup: SertifikatSetup,
  p: Participant
): Partial<Record<ElementKey, ElementText>> {
  const narrative = setup.acara.narrative.replace(/{keterangan}/gi, p.keterangan);
  const issuingInfo = [setup.acara.issuingPlace, setup.acara.issuingDate]
    .filter(Boolean)
    .join(", ");
  const sig1 = setup.signatories[0];
  const sig2 = setup.signatories.length === 2 ? setup.signatories[1] : undefined;
  return {
    organization: setup.organization,
    heading: setup.acara.heading,
    subheading: setup.acara.subheading,
    intro: setup.acara.intro,
    nama: p.nama,
    narasi: narrative,
    eventName: setup.acara.eventName,
    eventDate: setup.acara.eventDate,
    eventLocation: setup.acara.eventLocation,
    penutup: setup.acara.penutup,
    issuingInfo,
    sig1Name: sig1?.name,
    sig1Role: sig1?.role,
    sig2Name: sig2?.name,
    sig2Role: sig2?.role,
  };
}

type Props = {
  setup: SertifikatSetup;
  participant: Participant;
  scale?: number;
  /** Selected element key for editor (only relevant in editor mode). */
  selectedKey?: ElementKey | null;
  /** Called when a draggable element is clicked. */
  onSelectElement?: (key: ElementKey | null) => void;
  /** Called with new x/y (% of canvas) when dragging stops. */
  onMoveElement?: (key: ElementKey, x: number, y: number) => void;
  /** Read-only render (used for export capture). */
  readOnly?: boolean;
  className?: string;
};

const KEYS_TO_RENDER: ElementKey[] = [
  "organization",
  "heading",
  "subheading",
  "intro",
  "nama",
  "narasi",
  "eventName",
  "eventDate",
  "eventLocation",
  "penutup",
  "issuingInfo",
  "sig1Name",
  "sig1Role",
  "sig2Name",
  "sig2Role",
];

export const CertificateCanvas = forwardRef<HTMLDivElement, Props>(
  function CertificateCanvas(
    {
      setup,
      participant,
      scale = 1,
      selectedKey = null,
      onSelectElement,
      onMoveElement,
      readOnly = false,
      className,
    },
    ref
  ) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [dragKey, setDragKey] = useState<ElementKey | null>(null);
    const dragStartRef = useRef<{
      mouseX: number;
      mouseY: number;
      elX: number;
      elY: number;
    } | null>(null);

    const content = useMemo(
      () => buildElementContent(setup, participant),
      [setup, participant]
    );

    // Drag handlers — coordinates in canvas-space percentages.
    useEffect(() => {
      if (readOnly || !dragKey) return;

      const onMove = (e: MouseEvent | TouchEvent) => {
        const start = dragStartRef.current;
        if (!start) return;
        const pt =
          "touches" in e ? e.touches[0] : (e as MouseEvent);
        const dxPx = pt.clientX - start.mouseX;
        const dyPx = pt.clientY - start.mouseY;
        // Scale screen px → canvas px → percentage
        const dxPct = (dxPx / scale / CERT_W) * 100;
        const dyPct = (dyPx / scale / CERT_H) * 100;
        const nextX = Math.max(0, Math.min(100, start.elX + dxPct));
        const nextY = Math.max(0, Math.min(100, start.elY + dyPct));
        // Apply preview optimistically by emitting move; parent handles state
        onMoveElement?.(dragKey, nextX, nextY);
      };
      const onUp = () => {
        setDragKey(null);
        dragStartRef.current = null;
      };
      window.addEventListener("mousemove", onMove);
      window.addEventListener("mouseup", onUp);
      window.addEventListener("touchmove", onMove);
      window.addEventListener("touchend", onUp);
      return () => {
        window.removeEventListener("mousemove", onMove);
        window.removeEventListener("mouseup", onUp);
        window.removeEventListener("touchmove", onMove);
        window.removeEventListener("touchend", onUp);
      };
    }, [dragKey, onMoveElement, readOnly, scale]);

    const startDrag = (
      key: ElementKey,
      style: ElementStyle,
      e: React.MouseEvent | React.TouchEvent
    ) => {
      if (readOnly) return;
      e.preventDefault();
      onSelectElement?.(key);
      const pt =
        "touches" in e ? e.touches[0] : (e as React.MouseEvent);
      dragStartRef.current = {
        mouseX: pt.clientX,
        mouseY: pt.clientY,
        elX: style.x,
        elY: style.y,
      };
      setDragKey(key);
    };

    // Helper merge ref
    const mergedRef = (node: HTMLDivElement | null) => {
      containerRef.current = node;
      if (typeof ref === "function") ref(node);
      else if (ref) (ref as React.MutableRefObject<HTMLDivElement | null>).current = node;
    };

    const logoStyle = getEffectiveStyle(setup.templateId, "logo", setup.elements);

    return (
      <div
        ref={mergedRef}
        onClick={(e) => {
          if (e.target === containerRef.current && !readOnly) {
            onSelectElement?.(null);
          }
        }}
        className={cn(
          "relative select-none",
          !readOnly && "cursor-default",
          className
        )}
        style={{
          width: CERT_W,
          height: CERT_H,
          ...bgStyle(setup),
          overflow: "hidden",
          fontFamily: '"Poppins", system-ui, sans-serif',
          color: "#1a1f1a",
        }}
      >
        {/* Logo */}
        {setup.logo && logoStyle.visible && (
          <DraggableImage
            keyName="logo"
            src={setup.logo}
            style={logoStyle}
            isSelected={selectedKey === "logo"}
            readOnly={readOnly}
            onSelect={() => onSelectElement?.("logo")}
            onDragStart={(e) => startDrag("logo", logoStyle, e)}
          />
        )}

        {/* Text elements */}
        {KEYS_TO_RENDER.map((key) => {
          const style = getEffectiveStyle(setup.templateId, key, setup.elements);
          if (!style.visible) return null;
          const text = content[key];
          if (!text) return null;
          return (
            <DraggableText
              key={key}
              keyName={key}
              text={text}
              style={style}
              isSelected={selectedKey === key}
              readOnly={readOnly}
              onSelect={() => onSelectElement?.(key)}
              onDragStart={(e) => startDrag(key, style, e)}
            />
          );
        })}

        {/* Signatures + stamps as separate fixed positions above sig1Name/sig2Name */}
        <SignatureMarkup
          setup={setup}
          which={1}
          readOnly={readOnly}
        />
        {setup.signatories.length === 2 && (
          <SignatureMarkup setup={setup} which={2} readOnly={readOnly} />
        )}
      </div>
    );
  }
);

// ─── Individual draggable elements ───────────────────────────────

function DraggableText({
  keyName,
  text,
  style,
  isSelected,
  readOnly,
  onSelect,
  onDragStart,
}: {
  keyName: ElementKey;
  text: string;
  style: ElementStyle;
  isSelected: boolean;
  readOnly: boolean;
  onSelect: () => void;
  onDragStart: (e: React.MouseEvent | React.TouchEvent) => void;
}) {
  // Translate the element so its "anchor" matches alignment.
  const translate =
    style.align === "center"
      ? "translate(-50%, -50%)"
      : style.align === "right"
      ? "translate(-100%, -50%)"
      : "translate(0, -50%)";

  return (
    <div
      onMouseDown={onDragStart}
      onTouchStart={onDragStart}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      style={{
        position: "absolute",
        left: `${style.x}%`,
        top: `${style.y}%`,
        transform: translate,
        fontFamily: fontFamilyMap[style.fontFamily],
        fontSize: style.fontSize,
        fontWeight: style.fontWeight === "bold" ? 700 : 400,
        fontStyle: style.italic ? "italic" : "normal",
        color: style.color,
        textAlign: style.align,
        whiteSpace: "pre-line",
        lineHeight: 1.3,
        maxWidth:
          style.align === "left"
            ? `${100 - style.x - 2}%`
            : style.align === "right"
            ? `${style.x - 2}%`
            : "90%",
        cursor: readOnly ? "default" : "grab",
        userSelect: "none",
        outline: isSelected && !readOnly ? `2px dashed #2d5016` : "none",
        outlineOffset: 4,
        padding: "2px 4px",
        borderRadius: 4,
        // Tag for export pipeline to find/skip if needed
      }}
      data-element-key={keyName}
    >
      {text}
    </div>
  );
}

function DraggableImage({
  keyName,
  src,
  style,
  isSelected,
  readOnly,
  onSelect,
  onDragStart,
}: {
  keyName: ElementKey;
  src: string;
  style: ElementStyle;
  isSelected: boolean;
  readOnly: boolean;
  onSelect: () => void;
  onDragStart: (e: React.MouseEvent | React.TouchEvent) => void;
}) {
  const translate =
    style.align === "center"
      ? "translate(-50%, -50%)"
      : style.align === "right"
      ? "translate(-100%, -50%)"
      : "translate(0, -50%)";

  // Logo size proportional to fontSize so user can resize via the same control.
  const dim = Math.max(30, style.fontSize * 4);

  return (
    <div
      onMouseDown={onDragStart}
      onTouchStart={onDragStart}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
      style={{
        position: "absolute",
        left: `${style.x}%`,
        top: `${style.y}%`,
        transform: translate,
        cursor: readOnly ? "default" : "grab",
        outline: isSelected && !readOnly ? `2px dashed #2d5016` : "none",
        outlineOffset: 4,
        borderRadius: 6,
      }}
      data-element-key={keyName}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt=""
        draggable={false}
        style={{
          width: dim,
          height: dim,
          objectFit: "contain",
          display: "block",
          pointerEvents: "none",
        }}
      />
    </div>
  );
}

// ─── Signature + stamp images positioned just above their name labels ───
function SignatureMarkup({
  setup,
  which,
  readOnly,
}: {
  setup: SertifikatSetup;
  which: 1 | 2;
  readOnly: boolean;
}) {
  const sig = setup.signatories[which - 1];
  if (!sig) return null;

  const nameStyle = getEffectiveStyle(
    setup.templateId,
    which === 1 ? "sig1Name" : "sig2Name",
    setup.elements
  );
  if (!nameStyle.visible) return null;

  return (
    <>
      {sig.signature && (
        <div
          style={{
            position: "absolute",
            left: `${nameStyle.x}%`,
            top: `${nameStyle.y - 7}%`,
            transform:
              nameStyle.align === "center"
                ? "translate(-50%, -100%)"
                : nameStyle.align === "right"
                ? "translate(-100%, -100%)"
                : "translate(0, -100%)",
            pointerEvents: "none",
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sig.signature}
            alt=""
            style={{ height: 40, objectFit: "contain", display: "block" }}
            draggable={false}
          />
        </div>
      )}
      {sig.stamp && (
        <div
          style={{
            position: "absolute",
            left: `${nameStyle.x - (nameStyle.align === "left" ? -3 : 6)}%`,
            top: `${nameStyle.y - 8}%`,
            transform:
              nameStyle.align === "center"
                ? "translate(-50%, -100%)"
                : nameStyle.align === "right"
                ? "translate(-100%, -100%)"
                : "translate(0, -100%)",
            pointerEvents: "none",
            opacity: 0.78,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={sig.stamp}
            alt=""
            style={{ height: 50, objectFit: "contain", display: "block" }}
            draggable={false}
          />
        </div>
      )}
    </>
  );
}

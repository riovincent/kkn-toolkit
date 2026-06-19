"use client";

import { forwardRef, useEffect, useRef, useState } from "react";
import type { PosterContent, PosterTemplateId } from "@/lib/poster-types";
import { PosterTemplate } from "./templates";

type Props = {
  templateId: PosterTemplateId;
  data: PosterContent;
};

// The poster renders at fixed 794×1123 internal size; the wrapper measures
// available width and applies a CSS scale so it fits.
export const PosterCanvas = forwardRef<HTMLDivElement, Props>(
  function PosterCanvas({ templateId, data }, ref) {
    const containerRef = useRef<HTMLDivElement | null>(null);
    const [scale, setScale] = useState(0.4);

    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      const update = () => {
        const width = el.clientWidth;
        if (!width) return;
        setScale(Math.min(width / 794, 1));
      };

      update();
      const ro = new ResizeObserver(update);
      ro.observe(el);
      return () => ro.disconnect();
    }, []);

    return (
      <div ref={containerRef} className="w-full">
        <div
          className="relative mx-auto rounded-xl overflow-hidden shadow-2xl shadow-black/10 border border-border"
          style={{
            width: 794 * scale,
            height: 1123 * scale,
            maxWidth: "100%",
          }}
        >
          <div
            style={{
              width: 794,
              height: 1123,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
          >
            {/* This is the node we capture — keeps 794×1123 dimensions in DOM */}
            <div ref={ref}>
              <PosterTemplate templateId={templateId} data={data} />
            </div>
          </div>
        </div>
      </div>
    );
  }
);

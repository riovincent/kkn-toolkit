import type { PosterContent, PosterTemplateId } from "@/lib/poster-types";
import { HijauDaunPoster } from "./HijauDaun";
import { BiruSehatPoster } from "./BiruSehat";
import { KuningCeriaPoster } from "./KuningCeria";
import { OrangeUmkmPoster } from "./OrangeUmkm";
import { EarthTonePoster } from "./EarthTone";
import { ModernMinimalisPoster } from "./ModernMinimalis";

export function PosterTemplate({
  templateId,
  data,
}: {
  templateId: PosterTemplateId;
  data: PosterContent;
}) {
  switch (templateId) {
    case "hijau-daun":
      return <HijauDaunPoster data={data} />;
    case "biru-sehat":
      return <BiruSehatPoster data={data} />;
    case "kuning-ceria":
      return <KuningCeriaPoster data={data} />;
    case "orange-umkm":
      return <OrangeUmkmPoster data={data} />;
    case "earth-tone":
      return <EarthTonePoster data={data} />;
    case "modern-minimalis":
      return <ModernMinimalisPoster data={data} />;
  }
}

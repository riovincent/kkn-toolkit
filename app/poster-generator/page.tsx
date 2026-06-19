import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { PosterBuilder } from "@/components/poster/PosterBuilder";

export const metadata = {
  title: "Poster Penyuluhan",
  description:
    "Bikin poster penyuluhan, sosialisasi, dan pengumuman dari 6 template. Export PNG 1080×1350 atau PDF A4 siap cetak.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <PosterBuilder />
      <Footer />
    </>
  );
}

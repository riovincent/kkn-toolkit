import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { SertifikatBuilder } from "@/components/sertifikat/SertifikatBuilder";

export const metadata = {
  title: "Sertifikat Bulk",
  description:
    "Generate 200+ sertifikat sekali klik. Upload CSV peserta, pilih template, dapat ZIP berisi 1 PDF per peserta.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <SertifikatBuilder />
      <Footer />
    </>
  );
}

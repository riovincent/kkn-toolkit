import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { ProkerGenerator } from "@/components/proker/ProkerGenerator";

export const metadata = {
  title: "Proker Generator",
  description:
    "Pilih bidang & potensi desa, dapat 6-8 rekomendasi proker yang paling pas dari 42 template kurasi. Output PDF siap pakai.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <ProkerGenerator />
      <Footer />
    </>
  );
}

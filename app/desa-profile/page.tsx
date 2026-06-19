import { Navbar } from "@/components/shared/Navbar";
import { Footer } from "@/components/shared/Footer";
import { DesaBuilder } from "@/components/desa/DesaBuilder";

export const metadata = {
  title: "Desa Profile Maker",
  description:
    "Generate website profil desa siap upload dari form sederhana. Output HTML self-contained, mobile-friendly.",
};

export default function Page() {
  return (
    <>
      <Navbar />
      <DesaBuilder />
      <Footer />
    </>
  );
}

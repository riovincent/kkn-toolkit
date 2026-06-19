import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center max-w-md">
        <div className="text-7xl md:text-8xl font-bold font-mono text-primary/30 mb-4">404</div>
        <h1 className="text-2xl md:text-3xl font-semibold tracking-tight">
          Halaman gak ketemu
        </h1>
        <p className="mt-3 text-muted-foreground">
          URL-nya salah ketik, atau halaman ini emang gak ada.
        </p>
        <Button asChild className="mt-8">
          <Link href="/">
            <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
          </Link>
        </Button>
      </div>
    </main>
  );
}

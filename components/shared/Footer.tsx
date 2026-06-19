import Link from "next/link";
import { Github, Heart } from "lucide-react";
import { TOOLS } from "@/lib/tools";

export function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="container max-w-6xl py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="flex items-center gap-2">
              <span className="font-semibold tracking-tight text-lg">KKN Toolkit</span>
              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground leading-relaxed max-w-xs">
              Open-source toolkit untuk mahasiswa KKN Indonesia. Gratis, offline, privacy-first.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Tools</h4>
            <ul className="space-y-3">
              {TOOLS.map((t) => (
                <li key={t.slug}>
                  <Link
                    href={t.href}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {t.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">Resources</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="h-3.5 w-3.5" /> GitHub
                </a>
              </li>
              <li>
                <Link
                  href="/about#docs"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Dokumentasi
                </Link>
              </li>
              <li>
                <Link
                  href="/about#contribute"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Kontribusi
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-medium mb-4">About</h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/about"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Tentang Proyek
                </Link>
              </li>
              <li>
                <Link
                  href="/about#license"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Lisensi
                </Link>
              </li>
              <li>
                <Link
                  href="/about#privacy"
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  Privasi
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-border flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} KKN Toolkit. MIT License.
          </p>
          <p className="inline-flex items-center gap-1.5 text-sm text-muted-foreground">
            Dibuat dengan <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> untuk mahasiswa Indonesia.
          </p>
        </div>
      </div>
    </footer>
  );
}

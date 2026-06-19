"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronDown, Github, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { TOOLS } from "@/lib/tools";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-all duration-300",
        scrolled ? "glass" : "bg-transparent"
      )}
    >
      <div className="container max-w-7xl flex h-16 md:h-18 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-semibold tracking-tight text-lg">KKN Toolkit</span>
          <span className="h-1.5 w-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform" />
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          <Link
            href="/"
            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Beranda
          </Link>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="inline-flex items-center gap-1 px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors focus-visible:outline-none">
                Tools <ChevronDown className="h-3.5 w-3.5" />
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {TOOLS.map((t) => (
                <DropdownMenuItem key={t.slug} asChild>
                  <Link href={t.href} className="flex">
                    <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                      <t.icon className="h-4 w-4" />
                    </span>
                    <span className="flex flex-col">
                      <span className="font-medium text-foreground">{t.name}</span>
                      <span className="text-xs text-muted-foreground">{t.tagline}</span>
                    </span>
                  </Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Link
            href="/about"
            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            Tentang
          </Link>

          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer noopener"
            className="px-3 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            aria-label="GitHub"
          >
            <Github className="h-4 w-4" />
          </a>
        </nav>

        <div className="hidden md:flex items-center gap-2">
          <ThemeToggle />
          <Button asChild size="sm">
            <Link href="#tools">Coba Sekarang</Link>
          </Button>
        </div>

        <div className="md:hidden flex items-center gap-1">
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            aria-label="Menu"
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        className={cn(
          "md:hidden fixed inset-x-0 top-16 bottom-0 z-30 bg-background border-t border-border transition-all duration-300",
          mobileOpen ? "opacity-100 translate-y-0" : "pointer-events-none opacity-0 -translate-y-2"
        )}
      >
        <div className="container py-6 flex flex-col gap-1">
          <Link
            href="/"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-3 rounded-lg hover:bg-muted text-base"
          >
            Beranda
          </Link>
          <div className="px-3 py-2 text-xs font-mono uppercase tracking-wider text-muted-foreground">
            Tools
          </div>
          {TOOLS.map((t) => (
            <Link
              key={t.slug}
              href={t.href}
              onClick={() => setMobileOpen(false)}
              className="flex items-start gap-3 px-3 py-3 rounded-lg hover:bg-muted"
            >
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                <t.icon className="h-4 w-4" />
              </span>
              <span className="flex flex-col">
                <span className="font-medium">{t.name}</span>
                <span className="text-sm text-muted-foreground">{t.tagline}</span>
              </span>
            </Link>
          ))}
          <Link
            href="/about"
            onClick={() => setMobileOpen(false)}
            className="px-3 py-3 rounded-lg hover:bg-muted text-base"
          >
            Tentang
          </Link>
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer noopener"
            className="flex items-center gap-2 px-3 py-3 rounded-lg hover:bg-muted text-base"
          >
            <Github className="h-4 w-4" /> GitHub
          </a>
          <Button asChild size="lg" className="mt-4">
            <Link href="#tools" onClick={() => setMobileOpen(false)}>
              Coba Sekarang
            </Link>
          </Button>
        </div>
      </div>
    </header>
  );
}

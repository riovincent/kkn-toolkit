import Link from "next/link";
import { ArrowLeft, Sparkles, type LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

type Props = {
  number: string;
  name: string;
  tagline: string;
  description: string;
  features: string[];
  icon: LucideIcon;
};

export function ToolPlaceholder({
  number,
  name,
  tagline,
  description,
  features,
  icon: Icon,
}: Props) {
  return (
    <main className="container max-w-3xl py-16 md:py-24">
      <Button asChild variant="ghost" size="sm" className="mb-8 -ml-2 text-muted-foreground">
        <Link href="/">
          <ArrowLeft className="h-4 w-4" /> Kembali ke beranda
        </Link>
      </Button>

      <div className="text-xs font-mono uppercase tracking-wider text-primary mb-4">
        Tool {number}
      </div>
      <div className="flex items-start gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          <Icon className="h-6 w-6" />
        </span>
        <div>
          <h1 className="text-3xl md:text-5xl font-semibold tracking-tight leading-tight">
            {name}
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">{tagline}</p>
        </div>
      </div>

      <p className="mt-8 text-base md:text-lg text-muted-foreground leading-relaxed">
        {description}
      </p>

      <div className="mt-12 rounded-xl border border-dashed border-primary/40 bg-primary/[0.03] p-6 md:p-8">
        <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary mb-4">
          <Sparkles className="h-3.5 w-3.5" />
          Dalam pengembangan
        </div>
        <h2 className="text-xl font-semibold">Tool ini lagi dibangun</h2>
        <p className="mt-2 text-muted-foreground leading-relaxed">
          Landing page udah siap, sebentar lagi interaktif. Yang udah direncanakan:
        </p>
        <ul className="mt-5 space-y-2">
          {features.map((f) => (
            <li key={f} className="flex items-start gap-2 text-sm">
              <span className="mt-1.5 h-1 w-1 rounded-full bg-primary shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}

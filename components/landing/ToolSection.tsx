"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { TOOLS } from "@/lib/tools";

type Props = {
  slug: string;
  reverse?: boolean;
  mockup: React.ReactNode;
};

const ease = [0.16, 1, 0.3, 1] as const;

export function ToolSection({ slug, reverse, mockup }: Props) {
  const tool = TOOLS.find((t) => t.slug === slug);
  if (!tool) return null;
  const Icon = tool.icon;
  return (
    <section className="container max-w-6xl py-24 md:py-32">
      <div className={`grid md:grid-cols-2 gap-12 md:gap-20 items-center ${reverse ? "md:[direction:rtl]" : ""}`}>
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6, ease }}
          className="[direction:ltr]"
        >
          <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-primary mb-5">
            <span className="h-1 w-1 rounded-full bg-primary" />
            Tool {tool.number}
          </div>
          <h2 className="text-3xl md:text-5xl font-semibold tracking-tight leading-[1.1] text-balance">
            {tool.name}
            <span className="block text-muted-foreground font-normal mt-2 text-2xl md:text-3xl">
              {tool.tagline}
            </span>
          </h2>
          <p className="mt-6 text-base md:text-lg text-muted-foreground leading-relaxed">
            {tool.description}
          </p>
          <ul className="mt-8 space-y-3">
            {tool.features.map((f) => (
              <li key={f} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Check className="h-3 w-3" />
                </span>
                <span className="text-base text-foreground/90">{f}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button asChild size="lg" variant="outline">
              <Link href={tool.href}>
                <Icon className="h-4 w-4" /> Buka {tool.shortName}
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.7, delay: 0.1, ease }}
          className={`[direction:ltr] relative ${reverse ? "md:-rotate-2" : "md:rotate-2"}`}
        >
          {mockup}
        </motion.div>
      </div>
    </section>
  );
}

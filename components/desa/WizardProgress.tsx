"use client";

import { Check, type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export type WizardStep = {
  n: number;
  label: string;
  icon: LucideIcon;
};

type Props = {
  steps: WizardStep[];
  current: number;
  onStepClick?: (n: number) => void;
};

export function WizardProgress({ steps, current, onStepClick }: Props) {
  const pct = Math.round(((current - 1) / (steps.length - 1)) * 100);

  return (
    <div>
      {/* Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-1 rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-primary transition-all duration-500 ease-out"
            style={{ width: `${pct}%` }}
          />
        </div>
        <ol className="relative flex items-center justify-between">
          {steps.map((step) => {
            const isDone = current > step.n;
            const isActive = current === step.n;
            const Icon = step.icon;
            const clickable = onStepClick && step.n <= current;
            return (
              <li key={step.n}>
                <button
                  type="button"
                  disabled={!clickable}
                  onClick={() => clickable && onStepClick?.(step.n)}
                  className={cn(
                    "flex h-10 w-10 items-center justify-center rounded-full font-mono text-xs font-semibold transition-all",
                    isDone &&
                      "bg-primary text-primary-foreground ring-4 ring-primary/15",
                    isActive &&
                      "bg-primary text-primary-foreground ring-4 ring-primary/30 scale-110",
                    !isDone &&
                      !isActive &&
                      "bg-background border-2 border-border text-muted-foreground",
                    clickable && !isActive && "hover:scale-105 cursor-pointer",
                    !clickable && !isActive && "cursor-default"
                  )}
                  aria-current={isActive ? "step" : undefined}
                  aria-label={`Step ${step.n}: ${step.label}`}
                >
                  {isDone ? <Check className="h-4 w-4" /> : <Icon className="h-4 w-4" />}
                </button>
              </li>
            );
          })}
        </ol>
      </div>

      {/* Labels (hidden on mobile) */}
      <div className="hidden sm:flex items-start justify-between text-center">
        {steps.map((step) => {
          const isActive = current === step.n;
          return (
            <div key={step.n} style={{ width: `${100 / steps.length}%` }}>
              <div
                className={cn(
                  "text-xs font-medium transition-colors",
                  isActive ? "text-foreground" : "text-muted-foreground"
                )}
              >
                {step.label}
              </div>
            </div>
          );
        })}
      </div>

      {/* Mobile: just current step */}
      <div className="sm:hidden text-center text-sm font-medium">
        Langkah {current} dari {steps.length}: {steps[current - 1]?.label}
      </div>
    </div>
  );
}

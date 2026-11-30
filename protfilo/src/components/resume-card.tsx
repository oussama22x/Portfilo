"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { TimelineItem } from "@/data/resume";

interface ResumeCardProps {
  item: TimelineItem;
}

export function ResumeCard({ item }: ResumeCardProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <article className="relative pl-6">
      {/* Vertical timeline track */}
      <span
        aria-hidden="true"
        className="absolute bottom-0 left-[5px] top-2 w-px bg-border"
      />
      <motion.span
        aria-hidden="true"
        initial={shouldReduceMotion ? false : { scale: 0 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ type: "spring", stiffness: 350, damping: 24 }}
        className="absolute left-0 top-2 size-[11px] rounded-full border-2 border-primary bg-background"
      />

      <div className="rounded-xl border border-border/80 bg-card/60 p-5 sm:p-6 transition-colors hover:border-border">
        <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
          <div className="min-w-0 space-y-1">
            <h4 className="text-base font-semibold leading-snug text-foreground">
              {item.href ? (
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 transition-colors hover:text-primary"
                >
                  <span>{item.organization}</span>
                  <ArrowUpRight className="size-3.5 shrink-0" aria-hidden="true" />
                </a>
              ) : (
                item.organization
              )}
            </h4>
            <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
              {item.role}
            </p>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-muted-foreground sm:flex-col sm:items-end sm:text-right">
            <span className="font-mono">{item.period}</span>
            <span>{item.location}</span>
          </div>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          {item.summary}
        </p>

        {item.highlights.length > 0 && (
          <ul className="mt-4 space-y-2 border-t border-border/50 pt-4 text-sm leading-relaxed text-muted-foreground">
            {item.highlights.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5">
                <span
                  aria-hidden="true"
                  className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                />
                <span>{bullet}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </article>
  );
}

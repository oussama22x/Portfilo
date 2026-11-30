"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  Globe,
  Layers,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { ProjectItem } from "@/data/resume";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  variant?: "default" | "spotlight";
  className?: string;
}

function SecurityAuditPreview() {
  const shouldReduceMotion = useReducedMotion();
  const checks = [
    { label: "165+ Supabase Edge Functions & Migrations", status: "Audited" },
    { label: "MCP OAuth 2.1 (14 Tools) & Prompt Risks", status: "Hardened" },
    { label: "P0 Unauthenticated Admin IDOR & Auth Bypass", status: "Resolved" },
    { label: "Fail-Open Webhooks & Platform CSP", status: "Enforced" },
  ];

  return (
    <div className="flex h-full min-h-[230px] w-full flex-col justify-between bg-zinc-950 p-5 font-mono text-xs text-zinc-200">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3">
        <span className="inline-flex items-center gap-2 text-emerald-400">
          <Terminal className="size-3.5 shrink-0" aria-hidden="true" />
          <span>vettedai-audit.log</span>
        </span>
        <span className="rounded bg-emerald-500/15 px-2 py-0.5 text-[11px] font-medium text-emerald-400">
          HARDENED
        </span>
      </div>

      <ul className="my-4 space-y-2.5">
        {checks.map((item, idx) => (
          <motion.li
            key={item.label}
            initial={shouldReduceMotion ? false : { opacity: 0, x: -8 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.3, delay: idx * 0.08 }}
            className="flex items-center justify-between gap-3 text-xs"
          >
            <span className="flex min-w-0 items-center gap-2 text-zinc-300">
              <CheckCircle2
                className="size-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="shrink-0 text-[11px] text-emerald-400/90">
              {item.status}
            </span>
          </motion.li>
        ))}
      </ul>

      <div className="flex items-center justify-between border-t border-zinc-800 pt-3 text-[11px] text-zinc-400">
        <span>OAuth 2.1 · Supabase RLS · CSP</span>
        <ShieldCheck
          className="size-4 shrink-0 text-emerald-400"
          aria-hidden="true"
        />
      </div>
    </div>
  );
}

function VettedAIPreview() {
  return (
    <div className="flex h-full min-h-[220px] w-full flex-col justify-between bg-gradient-to-br from-zinc-950 via-zinc-900 to-emerald-950/60 p-5 text-zinc-100">
      <div className="flex items-center justify-between border-b border-white/10 pb-3">
        <span className="inline-flex items-center gap-2 font-mono text-xs text-emerald-400">
          <Globe className="size-3.5 shrink-0" aria-hidden="true" />
          <span>talent.vettedai.app</span>
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] text-emerald-300">
          <span className="size-1.5 rounded-full bg-emerald-400" />
          LIVE
        </span>
      </div>

      <div className="my-4 space-y-2.5">
        <div className="flex items-center gap-2 text-sm font-semibold text-white">
          <Layers className="size-4 text-emerald-400" aria-hidden="true" />
          <span>Two-Sided Recruiter &amp; Candidate Marketplace</span>
        </div>
        <p className="text-xs leading-relaxed text-zinc-300">
          Role-specific work-sample auditions, automated candidate ranking, and
          employer shortlists built from scratch on Next.js &amp; Supabase.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-400">
        <span>Next.js · Supabase · Edge Functions</span>
        <span>vettedai.app</span>
      </div>
    </div>
  );
}

export function ProjectCard({
  project,
  variant = "default",
  className,
}: ProjectCardProps) {
  const shouldReduceMotion = useReducedMotion();
  const isSpotlight = variant === "spotlight";

  return (
    <motion.div
      layout
      whileHover={shouldReduceMotion ? undefined : { y: -4 }}
      transition={{ type: "spring", stiffness: 320, damping: 26 }}
      className={cn("h-full", className)}
    >
      <Card
        className={cn(
          "group flex h-full overflow-hidden border-border/80 bg-card/75 transition-colors duration-200 hover:border-primary/45 hover:shadow-lg",
          isSpotlight ? "flex-col lg:flex-row" : "flex-col"
        )}
      >
        {/* Visual Preview (clean, zero overlapping text badges) */}
        <div
          className={cn(
            "relative overflow-hidden bg-muted",
            isSpotlight
              ? "min-h-[230px] w-full border-b border-border/60 lg:w-[46%] lg:shrink-0 lg:border-b-0 lg:border-r"
              : "aspect-[16/10] w-full border-b border-border/60"
          )}
        >
          {project.image ? (
            <Image
              src={project.image}
              alt={project.imageAlt ?? `${project.title} preview`}
              fill
              sizes={
                isSpotlight
                  ? "(max-width: 1024px) 100vw, 460px"
                  : "(max-width: 768px) 100vw, 480px"
              }
              className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          ) : project.previewType === "vettedai" ? (
            <VettedAIPreview />
          ) : (
            <SecurityAuditPreview />
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div className="space-y-3">
            {/* Clean non-overlapping meta row */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <Badge variant="secondary">{project.category}</Badge>
                {project.featured && <Badge variant="accent">Featured</Badge>}
              </div>
              <Badge variant="outline" className="font-mono text-[11px]">
                {project.status}
              </Badge>
            </div>

            <div className="space-y-2">
              <h3 className="text-lg font-semibold leading-snug tracking-tight text-foreground transition-colors group-hover:text-primary sm:text-xl">
                {project.title}
              </h3>
              <p className="text-sm font-medium leading-relaxed text-emerald-700 dark:text-emerald-400">
                {project.impact}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tags.map((tag) => (
                <Badge key={tag} variant="secondary" className="font-normal">
                  {tag}
                </Badge>
              ))}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-border/60 pt-4">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group/link inline-flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-2 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                <span>{project.liveLabel ?? "Live Demo"}</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <Github className="size-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}

            {!project.liveUrl && !project.githubUrl && (
              <Link
                href="#contact"
                className="group/link inline-flex items-center gap-1.5 rounded-lg border border-border bg-background px-3.5 py-2 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
              >
                <span>Request Audit Summary</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            )}
          </div>
        </div>
      </Card>
    </motion.div>
  );
}

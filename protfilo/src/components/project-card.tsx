"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowUpRight,
  CheckCircle2,
  Github,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import type { ProjectItem } from "@/data/resume";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: ProjectItem;
  className?: string;
}

function SecurityAuditPreview() {
  const checks = [
    { label: "Supabase RLS & Tenant Isolation", status: "Audited" },
    { label: "Edge Function AuthZ Boundaries", status: "Hardened" },
    { label: "JWT / Session Lifecycle & CSRF", status: "Verified" },
    { label: "OWASP Top 10 & Input Validation", status: "Remediated" },
  ];

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-zinc-950 p-4 font-mono text-xs text-zinc-200">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-2.5">
        <span className="inline-flex items-center gap-1.5 text-emerald-400">
          <Terminal className="size-3.5" aria-hidden="true" />
          <span>security-audit.log</span>
        </span>
        <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[10px] font-medium text-emerald-400">
          PASS
        </span>
      </div>
      <ul className="my-2 space-y-1.5">
        {checks.map((item) => (
          <li
            key={item.label}
            className="flex items-center justify-between gap-2 text-[11px] sm:text-xs"
          >
            <span className="flex items-center gap-1.5 truncate text-zinc-300">
              <CheckCircle2
                className="size-3.5 shrink-0 text-emerald-400"
                aria-hidden="true"
              />
              <span className="truncate">{item.label}</span>
            </span>
            <span className="shrink-0 text-emerald-400/90">{item.status}</span>
          </li>
        ))}
      </ul>
      <div className="flex items-center justify-between border-t border-zinc-800 pt-2 text-[11px] text-zinc-400">
        <span>Next.js · PostgreSQL · Supabase</span>
        <ShieldCheck className="size-3.5 text-emerald-400" aria-hidden="true" />
      </div>
    </div>
  );
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  return (
    <Card
      className={cn(
        "group flex h-full flex-col overflow-hidden border-border/80 bg-card/70 transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md",
        className
      )}
    >
      {/* Visual Preview */}
      <div className="relative h-48 w-full overflow-hidden border-b border-border/60 bg-muted sm:h-52">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.imageAlt ?? `${project.title} preview`}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 480px"
            className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <SecurityAuditPreview />
        )}

        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge
            variant="secondary"
            className="bg-background/85 text-[11px] backdrop-blur-sm"
          >
            {project.category}
          </Badge>
          {project.featured && (
            <Badge
              variant="accent"
              className="bg-background/85 text-[11px] backdrop-blur-sm"
            >
              Featured
            </Badge>
          )}
        </div>

        <Badge
          variant="outline"
          className="absolute right-3 top-3 bg-background/85 text-[11px] backdrop-blur-sm"
        >
          {project.status}
        </Badge>
      </div>

      <CardHeader className="pb-3">
        <CardTitle className="text-lg group-hover:text-primary transition-colors">
          {project.title}
        </CardTitle>
        <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
          {project.impact}
        </p>
      </CardHeader>

      <CardContent className="flex-1 space-y-4">
        <p className="text-sm leading-relaxed text-muted-foreground">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="font-normal">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="flex flex-wrap items-center gap-2 border-t border-border/50 pt-4">
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            <span>{project.liveLabel ?? "Live Demo"}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
        )}

        {project.githubUrl && (
          <a
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <Github className="size-3.5" aria-hidden="true" />
            <span>GitHub</span>
          </a>
        )}

        {!project.liveUrl && !project.githubUrl && (
          <Link
            href="#contact"
            className="inline-flex items-center gap-1.5 rounded-md border border-border bg-background px-3 py-1.5 text-xs font-medium text-foreground transition-colors hover:bg-secondary"
          >
            <span>Request Audit Sample</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </Link>
        )}
      </CardFooter>
    </Card>
  );
}

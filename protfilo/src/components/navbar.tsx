"use client";

import React from "react";
import Link from "next/link";
import { FileText, FolderGit2, Github, Home, Linkedin, Mail } from "lucide-react";
import { DATA } from "@/data/resume";
import { ModeToggle } from "@/components/mode-toggle";
import { Dock, DockIcon } from "@/components/magicui/dock";
import { buttonVariants } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
] as const;

export function Navbar() {
  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border/60 bg-background/80 backdrop-blur-md supports-[backdrop-filter]:bg-background/65">
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
          <Link
            href="#hero"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-foreground transition-colors hover:text-primary"
          >
            <span className="inline-flex size-7 items-center justify-center rounded-md border border-primary/30 bg-primary/10 font-mono text-xs font-bold text-emerald-700 dark:text-emerald-400">
              {DATA.initials}
            </span>
            <span className="hidden sm:inline">{DATA.name}</span>
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-1 md:flex"
          >
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-md px-3 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={DATA.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "outline", size: "sm" }),
                "gap-1.5 text-xs"
              )}
            >
              <FileText className="size-3.5" aria-hidden="true" />
              <span>Resume</span>
            </a>
            <ModeToggle />
          </div>
        </div>
      </header>

      {/* Floating bottom dock (dillionverma/portfolio pattern) */}
      <nav
        aria-label="Quick dock navigation"
        className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
      >
        <Dock className="pointer-events-auto">
          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="#hero"
                aria-label="Back to top"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-10 rounded-full"
                )}
              >
                <Home className="size-4" aria-hidden="true" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>Top</TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <Link
                href="#projects"
                aria-label="Jump to projects"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "icon" }),
                  "size-10 rounded-full"
                )}
              >
                <FolderGit2 className="size-4" aria-hidden="true" />
              </Link>
            </TooltipTrigger>
            <TooltipContent>Projects</TooltipContent>
          </Tooltip>

          <Separator orientation="vertical" className="mx-1 h-6" />

          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-10 rounded-full"
                  )}
                >
                  <Github className="size-4" aria-hidden="true" />
                </a>
              </TooltipTrigger>
              <TooltipContent>GitHub</TooltipContent>
            </Tooltip>
          </DockIcon>

          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-10 rounded-full"
                  )}
                >
                  <Linkedin className="size-4" aria-hidden="true" />
                </a>
              </TooltipTrigger>
              <TooltipContent>LinkedIn</TooltipContent>
            </Tooltip>
          </DockIcon>

          <DockIcon>
            <Tooltip>
              <TooltipTrigger asChild>
                <Link
                  href="#contact"
                  aria-label="Contact section"
                  className={cn(
                    buttonVariants({ variant: "ghost", size: "icon" }),
                    "size-10 rounded-full"
                  )}
                >
                  <Mail className="size-4" aria-hidden="true" />
                </Link>
              </TooltipTrigger>
              <TooltipContent>Contact</TooltipContent>
            </Tooltip>
          </DockIcon>
        </Dock>
      </nav>
    </>
  );
}

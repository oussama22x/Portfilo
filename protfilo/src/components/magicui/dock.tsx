"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface DockProps {
  children: React.ReactNode;
  className?: string;
}

export function Dock({ children, className }: DockProps) {
  return (
    <div
      className={cn(
        "flex h-14 items-center gap-1 rounded-full border border-border/80 bg-background/85 px-2.5 shadow-lg backdrop-blur-xl supports-[backdrop-filter]:bg-background/70",
        className
      )}
    >
      {children}
    </div>
  );
}

interface DockIconProps {
  children: React.ReactNode;
  className?: string;
}

export function DockIcon({ children, className }: DockIconProps) {
  return (
    <div
      className={cn(
        "flex size-10 items-center justify-center rounded-full transition-transform duration-200 hover:scale-110",
        className
      )}
    >
      {children}
    </div>
  );
}

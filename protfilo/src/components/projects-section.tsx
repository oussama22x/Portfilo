"use client";

import * as React from "react";
import { AnimatePresence, motion } from "framer-motion";
import { DATA, type ProjectItem } from "@/data/resume";
import { ProjectCard } from "@/components/project-card";
import { cn } from "@/lib/utils";

const CATEGORIES = [
  "All",
  "Security",
  "Full-Stack",
  "Systems",
  "DevOps",
  "Frontend",
] as const;

type CategoryFilter = (typeof CATEGORIES)[number];

export function ProjectsSection() {
  const [activeCategory, setActiveCategory] =
    React.useState<CategoryFilter>("All");

  const filteredProjects: readonly ProjectItem[] = React.useMemo(() => {
    if (activeCategory === "All") return DATA.projects;
    return DATA.projects.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="space-y-8">
      {/* Category Filter Pills */}
      <div
        role="tablist"
        aria-label="Filter projects by category"
        className="flex flex-wrap gap-2"
      >
        {CATEGORIES.map((category) => {
          const isActive = activeCategory === category;
          return (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category)}
              className={cn(
                "relative rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                isActive
                  ? "text-primary-foreground"
                  : "border border-border bg-card/60 text-muted-foreground hover:text-foreground"
              )}
            >
              {isActive && (
                <motion.span
                  layoutId="project-filter-pill"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  className="absolute inset-0 -z-10 rounded-full bg-primary"
                />
              )}
              {category}
            </button>
          );
        })}
      </div>

      {/* Balanced 2-Column Bento Grid */}
      <motion.div layout className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project, index) => {
            const nonSpotlightCount = filteredProjects.filter(
              (p) => p.id !== "security-audits"
            ).length;
            const isSpotlight =
              project.id === "security-audits" ||
              (nonSpotlightCount % 2 === 1 &&
                index === filteredProjects.length - 1);

            return (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className={cn(isSpotlight && "md:col-span-2")}
              >
                <ProjectCard
                  project={project}
                  variant={isSpotlight ? "spotlight" : "default"}
                />
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

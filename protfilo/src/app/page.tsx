import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { DATA } from "@/data/resume";
import { BlurFade } from "@/components/magicui/blur-fade";
import { HeroBackground } from "@/components/hero-background";
import { ProjectCard } from "@/components/project-card";
import { ResumeCard } from "@/components/resume-card";
import { ContactSection } from "@/components/contact-section";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";

const BLUR_FADE_DELAY = 0.05;

function getBentoSpanClass(index: number): string {
  // Asymmetric bento layout across md (2-col) and lg (6-col) with zero orphan gaps
  switch (index) {
    case 0:
      return "md:col-span-2 lg:col-span-4";
    case 1:
      return "md:col-span-1 lg:col-span-2";
    case 2:
      return "md:col-span-1 lg:col-span-3";
    case 3:
      return "md:col-span-1 lg:col-span-3";
    case 4:
      return "md:col-span-1 lg:col-span-3";
    case 5:
      return "md:col-span-2 lg:col-span-3";
    default:
      return "md:col-span-1 lg:col-span-3";
  }
}

export default function HomePage() {
  return (
    <main id="main-content" className="relative mx-auto max-w-5xl px-4 pb-28 sm:px-6">
      {/* 1. HERO */}
      <section
        id="hero"
        className="relative flex flex-col justify-center py-16 sm:py-24"
      >
        <HeroBackground />

        <div className="flex flex-col-reverse items-start justify-between gap-8 sm:flex-row sm:items-center">
          <div className="max-w-2xl space-y-5">
            <BlurFade delay={BLUR_FADE_DELAY}>
              <div className="inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                <ShieldCheck className="size-3.5" aria-hidden="true" />
                <span>1337 School (42 Network / UM6P) · {DATA.location}</span>
              </div>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 2}>
              <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
                {DATA.name}
              </h1>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 3}>
              <p className="text-lg font-medium text-emerald-700 dark:text-emerald-400 sm:text-xl">
                {DATA.role}
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 4}>
              <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
                {DATA.tagline}
              </p>
            </BlurFade>

            <BlurFade delay={BLUR_FADE_DELAY * 5}>
              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={DATA.contact.social.GitHub.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "default", size: "lg" }),
                    "gap-2"
                  )}
                >
                  <Github className="size-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>

                <a
                  href={DATA.contact.social.LinkedIn.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2"
                  )}
                >
                  <Linkedin className="size-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>

                <Link
                  href="#contact"
                  className={cn(
                    buttonVariants({ variant: "outline", size: "lg" }),
                    "gap-2"
                  )}
                >
                  <Mail className="size-4" aria-hidden="true" />
                  <span>Contact</span>
                  <ArrowRight className="size-3.5" aria-hidden="true" />
                </Link>
              </div>
            </BlurFade>
          </div>

          <BlurFade delay={BLUR_FADE_DELAY * 2} className="shrink-0">
            <div className="relative size-24 overflow-hidden rounded-2xl border border-border bg-card shadow-sm sm:size-32">
              <Image
                src={DATA.avatarUrl}
                alt={DATA.name}
                fill
                priority
                sizes="(max-width: 640px) 96px, 128px"
                className="object-cover"
              />
            </div>
          </BlurFade>
        </div>
      </section>

      {/* 2. ABOUT */}
      <section id="about" className="scroll-mt-20 border-t border-border/60 py-14 sm:py-16">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="grid gap-6 md:grid-cols-3">
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                About
              </h2>
              <p className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                <MapPin className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{DATA.location}</span>
              </p>
            </div>

            <div className="space-y-4 text-base leading-relaxed text-muted-foreground md:col-span-2">
              {DATA.about.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        </BlurFade>
      </section>

      {/* 3. PROJECTS */}
      <section id="projects" className="scroll-mt-20 border-t border-border/60 py-14 sm:py-16">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
                Projects
              </h2>
              <p className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
                Selected engineering &amp; security work
              </p>
            </div>
            <a
              href={DATA.contact.social.GitHub.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              <span>All repositories</span>
              <ArrowRight className="size-3.5" aria-hidden="true" />
            </a>
          </div>
        </BlurFade>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {DATA.projects.map((project, index) => (
            <BlurFade
              key={project.id}
              delay={BLUR_FADE_DELAY * (index + 1)}
              className={getBentoSpanClass(index)}
            >
              <ProjectCard project={project} />
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 4. SKILLS */}
      <section id="skills" className="scroll-mt-20 border-t border-border/60 py-14 sm:py-16">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="mb-8">
            <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Skills
            </h2>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Core stack &amp; security domains
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-5 sm:grid-cols-2">
          {DATA.skills.map((group, index) => (
            <BlurFade key={group.name} delay={BLUR_FADE_DELAY * (index + 1)}>
              <Card className="h-full border-border/80 bg-card/60">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{group.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{group.summary}</p>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </BlurFade>
          ))}
        </div>
      </section>

      {/* 5. EXPERIENCE & EDUCATION */}
      <section id="experience" className="scroll-mt-20 border-t border-border/60 py-14 sm:py-16">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="mb-8">
            <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Experience &amp; Education
            </h2>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Where I&apos;ve built &amp; trained
            </p>
          </div>
        </BlurFade>

        <div className="grid gap-8 md:grid-cols-2">
          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <Briefcase className="size-4 text-primary" aria-hidden="true" />
              <span>Experience</span>
            </h3>
            {DATA.experience.map((item, index) => (
              <BlurFade
                key={item.organization}
                delay={BLUR_FADE_DELAY * (index + 1)}
              >
                <ResumeCard item={item} />
              </BlurFade>
            ))}
          </div>

          <div className="space-y-4">
            <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground">
              <GraduationCap className="size-4 text-primary" aria-hidden="true" />
              <span>Education</span>
            </h3>
            {DATA.education.map((item, index) => (
              <BlurFade
                key={item.organization}
                delay={BLUR_FADE_DELAY * (index + 1)}
              >
                <ResumeCard item={item} />
              </BlurFade>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CONTACT */}
      <section id="contact" className="scroll-mt-20 border-t border-border/60 py-14 sm:py-16">
        <BlurFade delay={BLUR_FADE_DELAY}>
          <div className="mb-8">
            <h2 className="text-sm font-mono uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Contact
            </h2>
            <p className="mt-2 text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
              Let&apos;s work together
            </p>
          </div>
        </BlurFade>

        <BlurFade delay={BLUR_FADE_DELAY * 2}>
          <ContactSection />
        </BlurFade>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border/60 pt-8 text-xs text-muted-foreground">
        <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {DATA.name}. Built with Next.js,
            TypeScript &amp; Tailwind CSS.
          </p>
          <p className="font-mono">{DATA.location}</p>
        </div>
      </footer>
    </main>
  );
}

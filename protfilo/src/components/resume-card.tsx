import { ArrowUpRight } from "lucide-react";
import type { TimelineItem } from "@/data/resume";

interface ResumeCardProps {
  item: TimelineItem;
}

export function ResumeCard({ item }: ResumeCardProps) {
  return (
    <article className="rounded-xl border border-border/80 bg-card/60 p-5 transition-colors hover:border-border">
      <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h3 className="text-base font-semibold text-foreground">
            {item.href ? (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 hover:text-primary transition-colors"
              >
                <span>{item.organization}</span>
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ) : (
              item.organization
            )}
          </h3>
          <p className="text-sm font-medium text-emerald-700 dark:text-emerald-400">
            {item.role}
          </p>
        </div>

        <div className="text-xs text-muted-foreground sm:text-right">
          <div className="font-mono">{item.period}</div>
          <div>{item.location}</div>
        </div>
      </div>

      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        {item.summary}
      </p>

      {item.highlights.length > 0 && (
        <ul className="mt-3 space-y-1.5 border-t border-border/50 pt-3 text-sm text-muted-foreground">
          {item.highlights.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2">
              <span
                aria-hidden="true"
                className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
              />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      )}
    </article>
  );
}

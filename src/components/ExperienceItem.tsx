import { ChevronDown } from "lucide-react";
import type { Role } from "../data/resume";

interface ExperienceItemProps extends Role {
  /** The current job gets a pulsing marker. */
  isCurrent?: boolean;
}

export function ExperienceItem({
  company,
  href,
  title,
  dates,
  summary,
  details,
  isCurrent = false,
}: ExperienceItemProps) {
  return (
    <div className="relative pb-9">
      <span
        aria-hidden
        className={`absolute -left-8 top-[7px] size-3 rounded-full border-2 bg-background ${
          isCurrent ? "border-accent" : "timeline-dot border-border"
        }`}
      >
        {isCurrent && <span className="absolute inset-0 animate-ping rounded-full bg-accent motion-reduce:hidden" />}
        {isCurrent && <span className="absolute inset-0 rounded-full bg-accent" />}
      </span>

      <details className="group">
        <summary className="cursor-pointer list-none rounded-sm [&::-webkit-details-marker]:hidden">
          <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="text-lg font-semibold tracking-tight">{company}</h3>
            <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{dates}</span>
          </div>
          <p className="text-sm text-muted-foreground">{title}</p>
          <p className="mt-2 text-pretty leading-relaxed">{summary}</p>
          <span className="mt-2 inline-flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground">
            <span className="group-open:hidden">Show details</span>
            <span className="hidden group-open:inline">Hide details</span>
            <ChevronDown aria-hidden className="size-4 transition-transform duration-300 group-open:rotate-180" />
          </span>
        </summary>

        <ul className="list-disc space-y-1.5 pl-5 pt-3 text-sm leading-relaxed text-muted-foreground marker:text-muted-foreground">
          {details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="link mt-3 inline-block pb-1 text-sm"
          >
            Visit {company}
          </a>
        )}
      </details>
    </div>
  );
}

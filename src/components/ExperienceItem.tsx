import { ChevronDown } from "lucide-react";
import type { Role } from "../data/resume";

export function ExperienceItem({
  company,
  href,
  title,
  dates,
  summary,
  details,
  defaultOpen = false,
}: Role & { defaultOpen?: boolean }) {
  return (
    <details open={defaultOpen} className="group border-b border-border py-5 first:pt-0 last:border-b-0">
      <summary className="cursor-pointer list-none rounded-sm [&::-webkit-details-marker]:hidden">
        <div className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
          <h3 className="flex items-center gap-1.5 font-semibold">
            {company}
            <ChevronDown
              aria-hidden
              className="size-4 shrink-0 text-muted-foreground transition-transform group-open:rotate-180"
            />
          </h3>
          <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{dates}</span>
        </div>
        <p className="text-sm text-muted-foreground">{title}</p>
        <p className="mt-2 leading-relaxed">{summary}</p>
      </summary>

      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-muted-foreground marker:text-muted-foreground">
        {details.map((detail) => (
          <li key={detail}>{detail}</li>
        ))}
      </ul>
      {href && (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="link mt-3 inline-block text-sm"
        >
          Visit {company}
        </a>
      )}
    </details>
  );
}

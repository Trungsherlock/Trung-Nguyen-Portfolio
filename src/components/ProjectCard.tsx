import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/resume";
import { ProjectMedia } from "./ProjectMedia";

export function ProjectCard({
  title,
  description,
  result,
  tags,
  href,
  linkLabel,
  image,
  video,
}: Project) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-xl border border-border transition-colors hover:border-muted-foreground/50">
      <ProjectMedia title={title} image={image} video={video} />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-semibold">
            {href ? (
              // The ::after makes the whole card clickable.
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:rounded-xl"
              >
                {title}
              </a>
            ) : (
              title
            )}
          </h3>
          {href && (
            <span className="flex items-center gap-1 text-sm text-muted-foreground transition-colors group-hover:text-foreground">
              {linkLabel}
              <ArrowUpRight aria-hidden className="size-3.5" />
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        <p className="text-sm font-medium leading-relaxed">{result}</p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md border border-border px-2 py-0.5 text-xs text-muted-foreground"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

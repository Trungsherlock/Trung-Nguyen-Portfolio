import type { PointerEvent } from "react";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "../data/resume";
import { ProjectMedia } from "./ProjectMedia";

/** Tells the .spotlight styles where the cursor is. */
function trackPointer(event: PointerEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--x", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--y", `${event.clientY - box.top}px`);
}

export function ProjectCard({ title, description, result, tags, href, linkLabel, image, video, demo, art }: Project) {
  return (
    <article
      onPointerMove={trackPointer}
      className="spotlight group relative flex h-full flex-col rounded-2xl border border-border bg-card"
    >
      <ProjectMedia
        title={title}
        href={href}
        linkLabel={linkLabel}
        image={image}
        video={video}
        demo={demo}
        art={art}
      />

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="text-lg font-semibold tracking-tight">
            {href ? (
              // The ::after makes the whole card clickable (a demo clip sits above it).
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="after:absolute after:inset-0 after:rounded-2xl"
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
              <ArrowUpRight
                aria-hidden
                className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          )}
        </div>

        <p className="text-sm leading-relaxed text-muted-foreground">{description}</p>
        <p className="text-sm font-medium leading-relaxed">{result}</p>

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-1">
          {tags.map((tag) => (
            <li key={tag} className="rounded-md bg-muted px-2 py-0.5 text-xs text-muted-foreground">
              {tag}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}

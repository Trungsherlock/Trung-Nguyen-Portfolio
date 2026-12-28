import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import { ArrowUpRight } from "lucide-react";
import { Contact } from "./components/Contact";
import { Dock } from "./components/Dock";
import { DotField } from "./components/DotField";
import { ExperienceItem } from "./components/ExperienceItem";
import { Hero } from "./components/Hero";
import { ProjectCard } from "./components/ProjectCard";
import { Reveal } from "./components/Reveal";
import { education, experience, moreProjects, projects, skills } from "./data/resume";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <Reveal>
        <h2 id={`${id}-title`} className="mb-7 text-2xl font-semibold tracking-tight">
          {title}
        </h2>
      </Reveal>
      {children}
    </section>
  );
}

function MoreProjects() {
  return (
    <ul className="mt-10 border-t border-border">
      {moreProjects.map(({ title, description, stack, href }) => (
        <Reveal as="li" key={title} className="border-b border-border">
          <div className="group relative -mx-3 flex flex-col gap-x-6 gap-y-0.5 rounded-lg px-3 py-3 text-sm transition-colors hover:bg-muted sm:flex-row sm:items-baseline">
            <span className="font-medium sm:w-52 sm:shrink-0">
              {href ? (
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 after:absolute after:inset-0"
                >
                  {title}
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 text-muted-foreground transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                </a>
              ) : (
                title
              )}
            </span>
            <span className="flex-1 text-muted-foreground">{description}</span>
            <span className="shrink-0 text-xs text-muted-foreground">{stack}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <div className="relative isolate overflow-x-clip">
      <DotField />
      <main className="mx-auto flex max-w-3xl flex-col gap-20 px-6 pb-36 pt-20 sm:gap-28 sm:pt-32">
        <Hero />

        <Section id="experience" title="Experience">
          <div className="relative pl-8">
            <span aria-hidden className="absolute bottom-0 left-[5.5px] top-3 w-px bg-border" />
            <span aria-hidden className="timeline-progress absolute bottom-0 left-[5.5px] top-3 w-px bg-accent" />
            {experience.map((role, index) => (
              <Reveal key={role.company}>
                <ExperienceItem {...role} isCurrent={index === 0} />
              </Reveal>
            ))}
          </div>
        </Section>

        <Section id="projects" title="Projects">
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project, index) => (
              <Reveal key={project.title} delay={(index % 2) * 90}>
                <ProjectCard {...project} />
              </Reveal>
            ))}
          </div>
          <MoreProjects />
        </Section>

        <Section id="education" title="Education">
          <ul className="space-y-5">
            {education.map(({ title, place, date }, index) => (
              <Reveal
                as="li"
                key={title}
                delay={index * 60}
                className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between"
              >
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{place}</p>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{date}</span>
              </Reveal>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <dl className="space-y-3">
            {skills.map(({ label, items }, index) => (
              <Reveal key={label} delay={index * 60} className="flex flex-col gap-x-6 sm:flex-row">
                <dt className="shrink-0 text-muted-foreground sm:w-28">{label}</dt>
                <dd className="font-medium">{items.join(", ")}</dd>
              </Reveal>
            ))}
          </dl>
        </Section>

        <Section id="contact" title="Contact">
          <Reveal>
            <Contact />
          </Reveal>
        </Section>
      </main>
      <Dock />
      <Analytics />
    </div>
  );
}

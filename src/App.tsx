import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/react";
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from "lucide-react";
import { Dock } from "./components/Dock";
import { ExperienceItem } from "./components/ExperienceItem";
import { ProjectCard } from "./components/ProjectCard";
import {
  education,
  experience,
  moreProjects,
  profile,
  projects,
  skills,
} from "./data/resume";

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`} className="mb-6 text-xl font-semibold tracking-tight">
        {title}
      </h2>
      {children}
    </section>
  );
}

const heroLinks = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

function Hero() {
  return (
    <header className="flex flex-col-reverse items-start justify-between gap-6 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-4xl font-semibold tracking-tighter sm:text-5xl">{profile.name}</h1>
        <p className="mt-3 text-lg sm:text-xl">{profile.headline}</p>
        <p className="mt-1 max-w-lg text-muted-foreground">{profile.now}</p>

        <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm sm:gap-x-5">
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center gap-2 rounded-lg bg-foreground px-4 font-medium text-background transition-opacity hover:opacity-85"
          >
            <FileText aria-hidden className="size-4" />
            Resume
          </a>
          {heroLinks.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
              className="flex h-10 items-center gap-1.5 text-muted-foreground transition-colors hover:text-foreground"
            >
              <Icon aria-hidden className="hidden size-4 sm:block" />
              {label}
            </a>
          ))}
        </div>
      </div>

      <img
        src={profile.avatar}
        alt={profile.name}
        width={320}
        height={320}
        className="size-24 shrink-0 rounded-full border border-border sm:size-32"
      />
    </header>
  );
}

function MoreProjects() {
  return (
    <ul className="mt-10 divide-y divide-border border-y border-border">
      {moreProjects.map(({ title, description, stack, href }) => (
        <li
          key={title}
          className="flex flex-col gap-x-6 gap-y-0.5 py-3 text-sm sm:flex-row sm:items-baseline"
        >
          <span className="font-medium sm:w-52 sm:shrink-0">
            {href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="link inline-flex items-center gap-1"
              >
                {title}
                <ArrowUpRight aria-hidden className="size-3.5 text-muted-foreground" />
              </a>
            ) : (
              title
            )}
          </span>
          <span className="flex-1 text-muted-foreground">{description}</span>
          <span className="shrink-0 text-xs text-muted-foreground">{stack}</span>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  return (
    <>
      <main className="fade-in mx-auto flex max-w-3xl flex-col gap-16 px-6 pb-32 pt-16 sm:gap-20 sm:pt-24">
        <Hero />

        <Section id="projects" title="Projects">
          <div className="grid gap-5 sm:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </div>
          <MoreProjects />
        </Section>

        <Section id="experience" title="Experience">
          <div>
            {experience.map((role, index) => (
              <ExperienceItem key={role.company} {...role} defaultOpen={index === 0} />
            ))}
          </div>
        </Section>

        <Section id="education" title="Education">
          <ul className="space-y-4">
            {education.map(({ title, place, date }) => (
              <li key={title} className="flex flex-col gap-x-4 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <p className="font-medium">{title}</p>
                  <p className="text-sm text-muted-foreground">{place}</p>
                </div>
                <span className="shrink-0 text-sm tabular-nums text-muted-foreground">{date}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="skills" title="Skills">
          <ul className="flex flex-wrap gap-2">
            {skills.map((skill) => (
              <li key={skill} className="rounded-lg border border-border px-3 py-1 text-sm">
                {skill}
              </li>
            ))}
          </ul>
        </Section>

        <Section id="contact" title="Contact">
          <p className="text-muted-foreground">
            The best way to reach me is email:{" "}
            <a href={`mailto:${profile.email}`} className="link inline-block text-foreground">
              {profile.email}
            </a>
          </p>
        </Section>
      </main>
      <Dock />
      <Analytics />
    </>
  );
}

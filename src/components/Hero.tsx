import type { CSSProperties } from "react";
import { FileText, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/resume";

const links = [
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

function delay(ms: number) {
  return { "--delay": `${ms}ms` } as CSSProperties;
}

/** Brings text in one word at a time. */
function Words({ text, start }: { text: string; start: number }) {
  return text.split(" ").map((word, index) => (
    <span key={index}>
      {index > 0 && " "}
      <span className="rise inline-block" style={delay(start + index * 55)}>
        {word}
      </span>
    </span>
  ));
}

export function Hero() {
  return (
    <header className="flex flex-col-reverse items-start justify-between gap-7 sm:flex-row sm:items-center">
      <div>
        <h1 className="text-5xl font-semibold tracking-tighter sm:text-6xl">
          <Words text={profile.name} start={0} />
        </h1>
        <p className="mt-4 max-w-md text-balance text-xl leading-snug tracking-tight sm:text-2xl">
          <Words text={profile.headline} start={160} />
        </p>
        <p className="rise mt-3 max-w-md text-muted-foreground" style={delay(700)}>
          {profile.now}
        </p>

        <div className="rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 text-sm sm:gap-x-5" style={delay(820)}>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="flex h-10 items-center gap-2 rounded-full bg-foreground px-5 font-medium text-background transition duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-accent/25 active:translate-y-0"
          >
            <FileText aria-hidden className="size-4" />
            Resume
          </a>
          {links.map(({ label, href, icon: Icon }) => (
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
        style={delay(120)}
        className="rise size-24 shrink-0 rounded-full border border-border ring-4 ring-background sm:size-36"
      />
    </header>
  );
}

import type { ReactNode } from "react";
import { Briefcase, Github, LayoutGrid, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { profile } from "../data/resume";
import { useTheme } from "../hooks/useTheme";

const ITEM =
  "group/item relative flex size-11 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground";

function Tooltip({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-9 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-opacity group-hover/item:opacity-100 group-focus-visible/item:opacity-100"
    >
      {children}
    </span>
  );
}

const links = [
  { label: "Projects", href: "#projects", icon: LayoutGrid },
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

export function Dock() {
  const { isDark, toggleTheme } = useTheme();
  const themeLabel = isDark ? "Light mode" : "Dark mode";

  return (
    <nav
      aria-label="Main"
      className="fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-0.5 rounded-full border border-border bg-background/90 p-1 shadow-lg shadow-black/5 backdrop-blur-md"
    >
      {links.map(({ label, href, icon: Icon }) => {
        const external = href.startsWith("http");
        return (
          <a
            key={label}
            href={href}
            aria-label={label}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={ITEM}
          >
            <Icon aria-hidden className="size-[18px]" />
            <Tooltip>{label}</Tooltip>
          </a>
        );
      })}
      <span aria-hidden className="mx-1 h-6 w-px bg-border" />
      <button type="button" onClick={toggleTheme} aria-label={themeLabel} className={`${ITEM} cursor-pointer`}>
        {isDark ? <Sun aria-hidden className="size-[18px]" /> : <Moon aria-hidden className="size-[18px]" />}
        <Tooltip>{themeLabel}</Tooltip>
      </button>
    </nav>
  );
}

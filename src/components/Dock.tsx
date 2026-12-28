import { useRef, type PointerEvent, type ReactNode } from "react";
import { Briefcase, Github, LayoutGrid, Linkedin, Mail, Moon, Sun } from "lucide-react";
import { profile } from "../data/resume";
import { useActiveSection } from "../hooks/useActiveSection";
import { useTheme } from "../hooks/useTheme";
import { prefersReducedMotion } from "../lib/motion";

const BASE_SIZE = 44;
const MAX_SIZE = 62;
const REACH = 120;

const ITEM =
  "group/item relative flex size-[var(--size,44px)] shrink-0 items-center justify-center rounded-full text-muted-foreground transition-[width,height,color,background-color] duration-150 ease-out hover:bg-muted hover:text-foreground";
const ICON = "size-[42%]";

const SECTIONS = ["experience", "projects"] as const;

const links = [
  { label: "Experience", href: "#experience", icon: Briefcase },
  { label: "Projects", href: "#projects", icon: LayoutGrid },
  { label: "GitHub", href: profile.github, icon: Github },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
];

function Tooltip({ children }: { children: ReactNode }) {
  return (
    <span
      aria-hidden
      className="pointer-events-none absolute -top-9 translate-y-1 whitespace-nowrap rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition duration-200 group-hover/item:translate-y-0 group-hover/item:opacity-100 group-focus-visible/item:translate-y-0 group-focus-visible/item:opacity-100"
    >
      {children}
    </span>
  );
}

export function Dock() {
  const navRef = useRef<HTMLElement>(null);
  const activeSection = useActiveSection(SECTIONS);
  const { isDark, toggleTheme } = useTheme();
  const themeLabel = isDark ? "Light mode" : "Dark mode";

  const getItems = () => navRef.current?.querySelectorAll<HTMLElement>("[data-dock-item]") ?? [];

  const magnify = (event: PointerEvent) => {
    if (event.pointerType !== "mouse" || prefersReducedMotion()) return;
    for (const item of getItems()) {
      const box = item.getBoundingClientRect();
      const distance = Math.abs(event.clientX - (box.left + box.width / 2));
      const closeness = Math.max(0, 1 - distance / REACH);
      item.style.setProperty("--size", `${BASE_SIZE + (MAX_SIZE - BASE_SIZE) * closeness}px`);
    }
  };

  const settle = () => {
    for (const item of getItems()) item.style.removeProperty("--size");
  };

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      onPointerMove={magnify}
      onPointerLeave={settle}
      className="dock fixed bottom-4 left-1/2 z-30 flex h-[54px] -translate-x-1/2 items-end gap-0.5 rounded-full border border-border bg-background/85 p-1 shadow-lg shadow-black/10 backdrop-blur-md"
    >
      {links.map(({ label, href, icon: Icon }) => {
        const external = href.startsWith("http");
        const active = activeSection !== null && href === `#${activeSection}`;
        return (
          <a
            key={label}
            data-dock-item
            href={href}
            aria-label={label}
            aria-current={active ? "location" : undefined}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className={`${ITEM} ${active ? "text-foreground" : ""}`}
          >
            <Icon aria-hidden className={ICON} />
            <span
              aria-hidden
              className={`absolute bottom-1 size-1 rounded-full bg-accent transition-transform duration-300 ${
                active ? "scale-100" : "scale-0"
              }`}
            />
            <Tooltip>{label}</Tooltip>
          </a>
        );
      })}
      <span aria-hidden className="mx-1 h-6 w-px self-center bg-border" />
      <button
        type="button"
        data-dock-item
        onClick={(event) => toggleTheme(event.currentTarget)}
        aria-label={themeLabel}
        className={`${ITEM} cursor-pointer`}
      >
        {isDark ? <Sun aria-hidden className={ICON} /> : <Moon aria-hidden className={ICON} />}
        <Tooltip>{themeLabel}</Tooltip>
      </button>
    </nav>
  );
}

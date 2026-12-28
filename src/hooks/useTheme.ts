import { useCallback, useState } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "../lib/motion";

// index.html sets the initial class before first paint, so the DOM is the source of truth.
export function useTheme() {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  /** Switches theme. The new one spreads out in a circle from `origin` where supported. */
  const toggleTheme = useCallback((origin: Element) => {
    const root = document.documentElement;
    const apply = () => {
      const next = !root.classList.contains("dark");
      root.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      setIsDark(next);
    };

    if (!document.startViewTransition || prefersReducedMotion()) {
      apply();
      return;
    }

    const box = origin.getBoundingClientRect();
    const x = box.left + box.width / 2;
    const y = box.top + box.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    document
      .startViewTransition(() => flushSync(apply))
      .ready.then(() => {
        root.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 550,
            easing: "cubic-bezier(0.4, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        );
      })
      // A second click can cancel the first transition; the theme has still changed.
      .catch(() => {});
  }, []);

  return { isDark, toggleTheme };
}

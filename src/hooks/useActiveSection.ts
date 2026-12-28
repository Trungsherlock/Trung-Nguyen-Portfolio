import { useEffect, useState } from "react";

/** The id of the section crossing the middle of the screen, if any. */
export function useActiveSection(ids: readonly string[]) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          setActive((current) => {
            if (isIntersecting) return target.id;
            return current === target.id ? null : current;
          });
        }
      },
      { rootMargin: "-45% 0px -54% 0px" }
    );
    for (const id of ids) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [ids]);

  return active;
}

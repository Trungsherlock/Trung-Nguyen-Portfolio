import { useEffect, useRef } from "react";
import type { Project } from "../data/resume";

const FRAME = "aspect-video w-full border-b border-border bg-muted";

/** Plays only while on screen, and never on its own for reduced-motion users. */
function ProjectVideo({ src, poster, title }: { src: string; poster?: string; title: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      video.controls = true;
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          // Browsers may refuse autoplay (e.g. battery saver); the poster stays up.
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      src={src}
      poster={poster}
      aria-label={`${title} demo`}
      preload="none"
      loop
      muted
      playsInline
      className={`${FRAME} object-cover object-top motion-reduce:relative motion-reduce:z-10`}
    />
  );
}

export function ProjectMedia({ title, image, video }: Pick<Project, "title" | "image" | "video">) {
  if (video) return <ProjectVideo src={video} poster={image} title={title} />;

  if (image) {
    return (
      <img
        src={image}
        alt={`${title} screenshot`}
        width={1280}
        height={720}
        loading="lazy"
        className={`${FRAME} object-cover object-top`}
      />
    );
  }

  return (
    <div aria-hidden className={`${FRAME} dot-grid flex items-center justify-center`}>
      <span className="text-2xl font-semibold tracking-tight text-muted-foreground">
        {title}
      </span>
    </div>
  );
}

import { useEffect, useRef, useState } from "react";
import { Play } from "lucide-react";
import type { Project } from "../data/resume";
import { prefersReducedMotion } from "../lib/motion";
import { DemoDialog } from "./DemoDialog";
import { ProjectArt } from "./ProjectArt";

const FRAME = "aspect-video w-full overflow-hidden rounded-t-[15px] border-b border-border bg-muted";

interface ProjectVideoProps {
  src: string;
  poster?: string;
  title: string;
  /** Inside the demo button the clip can't have controls of its own. */
  inButton?: boolean;
  paused?: boolean;
}

/** Plays only while on screen, and never on its own for reduced-motion users. */
function ProjectVideo({ src, poster, title, inButton = false, paused = false }: ProjectVideoProps) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || paused) return;

    if (prefersReducedMotion()) {
      video.controls = !inButton;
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
    return () => {
      observer.disconnect();
      video.pause();
    };
  }, [inButton, paused]);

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
      className={`${FRAME} object-cover object-top motion-reduce:relative motion-reduce:z-1`}
    />
  );
}

type ProjectMediaProps = Pick<
  Project,
  "title" | "href" | "linkLabel" | "image" | "video" | "demo" | "art"
>;

export function ProjectMedia({ title, href, linkLabel, image, video, demo, art }: ProjectMediaProps) {
  const [demoOpen, setDemoOpen] = useState(false);

  if (video && demo) {
    return (
      <>
        {/* z-1 keeps this above the link that covers the rest of the card. */}
        <button
          type="button"
          onClick={() => setDemoOpen(true)}
          aria-label={`Watch the ${title} demo`}
          className="group/demo relative z-1 block w-full cursor-pointer rounded-t-[15px]"
        >
          <ProjectVideo src={video} poster={image} title={title} inButton paused={demoOpen} />
          <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium shadow-sm transition-transform duration-300 group-hover/demo:scale-105">
            <Play aria-hidden className="size-3 fill-accent text-accent" />
            Watch demo
          </span>
        </button>
        {demoOpen && (
          <DemoDialog
            title={title}
            src={demo}
            href={href}
            linkLabel={linkLabel}
            onClose={() => setDemoOpen(false)}
          />
        )}
      </>
    );
  }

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

  if (art) return <ProjectArt art={art} className={FRAME} />;

  return (
    <div aria-hidden className={`${FRAME} dot-grid flex items-center justify-center`}>
      <span className="text-2xl font-semibold tracking-tight text-muted-foreground">
        {title}
      </span>
    </div>
  );
}

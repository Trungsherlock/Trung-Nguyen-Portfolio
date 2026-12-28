import { useEffect, useRef } from "react";
import { ArrowUpRight, X } from "lucide-react";

interface DemoDialogProps {
  title: string;
  src: string;
  href?: string;
  linkLabel?: string;
  onClose: () => void;
}

/** Full-length demo in a large player. Closes with the button, Esc, or a click outside. */
export function DemoDialog({ title, src, href, linkLabel, onClose }: DemoDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    // So the space bar plays and pauses right away.
    videoRef.current?.focus();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label={`${title} demo`}
      onClose={onClose}
      onClick={(event) => {
        // The content fills the dialog, so only the backdrop hits the element itself.
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="demo-dialog m-auto w-[min(94vw,68rem,calc((100dvh-7rem)*16/9))] max-w-none overflow-hidden rounded-2xl border border-border bg-card p-0 text-foreground"
    >
      <div className="flex items-center gap-4 py-2 pl-5 pr-2">
        <p className="flex-1 font-semibold tracking-tight">{title}</p>
        {href && (
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {linkLabel}
            <ArrowUpRight aria-hidden className="size-3.5" />
          </a>
        )}
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close demo"
          className="flex size-10 cursor-pointer items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
        >
          <X aria-hidden className="size-5" />
        </button>
      </div>
      <video
        ref={videoRef}
        src={src}
        aria-label={`${title} demo`}
        autoPlay
        muted
        controls
        playsInline
        className="block aspect-video w-full bg-muted -outline-offset-2"
      />
    </dialog>
  );
}

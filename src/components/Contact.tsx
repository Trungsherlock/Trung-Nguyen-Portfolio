import { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";
import { profile } from "../data/resume";

export function Contact() {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
    } catch {
      // Clipboard blocked: the address is still there to select or click.
    }
  };

  return (
    <div>
      <p className="text-muted-foreground">The best way to reach me is email.</p>
      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-3">
        <a
          href={`mailto:${profile.email}`}
          className="link-draw text-[clamp(1rem,4.6vw,1.75rem)] font-medium tracking-tight"
        >
          {profile.email}
        </a>
        <button
          type="button"
          onClick={copyEmail}
          className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-border px-3.5 text-sm text-muted-foreground transition-colors hover:border-muted-foreground/50 hover:text-foreground"
        >
          {copied ? (
            <Check key="check" aria-hidden className="pop size-3.5 text-accent" />
          ) : (
            <Copy key="copy" aria-hidden className="size-3.5" />
          )}
          <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
        </button>
      </div>
    </div>
  );
}

import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../lib/motion";

const GAP = 22;
const LENS_RADIUS = 150;

/** Dot grid behind the intro. Dots near the cursor light up, like a lamp passing over them. */
export function DotField() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const context = canvas?.getContext("2d");
    if (!canvas || !context) return;

    const still = prefersReducedMotion();
    const target = { x: 0, y: 0, strength: 0 };
    const lens = { x: 0, y: 0, strength: 0 };
    let dotColor = "";
    let accentColor = "";
    let frame = 0;

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      dotColor = styles.getPropertyValue("--foreground");
      accentColor = styles.getPropertyValue("--accent");
    };

    const draw = (time: number) => {
      const { clientWidth: width, clientHeight: height } = canvas;
      lens.x += (target.x - lens.x) * 0.12;
      lens.y += (target.y - lens.y) * 0.12;
      lens.strength += (target.strength - lens.strength) * 0.08;

      context.clearRect(0, 0, width, height);
      for (let x = (width % GAP) / 2; x < width; x += GAP) {
        for (let y = GAP / 2; y < height; y += GAP) {
          const wave = Math.sin(x * 0.012 + y * 0.02 + time * 0.0007);
          const distance = Math.hypot(x - lens.x, y - lens.y);
          const glow = Math.max(0, 1 - distance / LENS_RADIUS) ** 1.5 * lens.strength;

          context.globalAlpha = 0.13 + wave * 0.05 + glow * 0.75;
          context.fillStyle = glow > 0.04 ? accentColor : dotColor;
          context.beginPath();
          context.arc(x, y, 1 + glow * 1.4, 0, Math.PI * 2);
          context.fill();
        }
      }
    };

    const loop = (time: number) => {
      draw(time);
      frame = requestAnimationFrame(loop);
    };

    const resize = () => {
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      context.setTransform(ratio, 0, 0, ratio, 0, 0);
      if (still) draw(0);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const box = canvas.getBoundingClientRect();
      target.x = event.clientX - box.left;
      target.y = event.clientY - box.top;
      if (lens.strength < 0.01) {
        lens.x = target.x;
        lens.y = target.y;
      }
      target.strength = target.y < box.height ? 1 : 0;
    };
    const onPointerLeave = () => {
      target.strength = 0;
    };

    readColors();
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const themeObserver = new MutationObserver(() => {
      readColors();
      if (still) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributeFilter: ["class"] });

    // Only animate while the intro is on screen.
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(loop);
    });
    visibility.observe(canvas);

    if (!still) {
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    }

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      themeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden
      className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[30rem] w-full [mask-image:linear-gradient(to_bottom,black_35%,transparent)]"
    />
  );
}

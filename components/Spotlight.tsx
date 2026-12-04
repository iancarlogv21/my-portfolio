// components/Spotlight.tsx
"use client";

import { useEffect, useRef } from "react";

/**
 * Brightens the dot grid in a soft circle that follows the mouse.
 * Only runs on devices with a real pointer, and not for reduced-motion users.
 */
export default function Spotlight() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const canHover = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!canHover.matches || reduce.matches) return;

    let frame = 0;
    let x = 0;
    let y = 0;

    const parent = el.parentElement;
    const update = () => {
      frame = 0;
      const rect = parent ? parent.getBoundingClientRect() : { left: 0, top: 0 };
      const px = Math.round(x - rect.left - 220);
      const py = Math.round(y - rect.top - 220);
      el.style.transform = `translate3d(${px}px, ${py}px, 0)`;
      el.style.backgroundPosition = `${-px}px ${-py}px, 0 0`;
    };

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      el.dataset.active = "true";
      if (!frame) frame = requestAnimationFrame(update);
    };

    const onLeave = () => {
      el.dataset.active = "false";
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);

    return () => {
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={ref} className="bg-spotlight absolute left-0 top-0" />;
}

// components/GuideCursor.tsx
"use client";

import { useEffect, useRef, useState, type RefObject } from "react";
import { motion, useAnimate } from "framer-motion";

const SEEN_KEY = "guide-cursor-seen";
const glide = [0.22, 1, 0.36, 1] as const;

/**
 * A one-time "guide" cursor for desktop visitors: it glides in from the right, points at
 * a preview, types a short hint in a name tag, then slips away to the left.
 * Only transforms and opacity animate, so it stays on the compositor and never stutters.
 * Skipped on touch screens, narrow windows, reduced motion, and after it has played once this visit.
 */
export default function GuideCursor({
  areaRef,
  target,
  name = "Ian",
  text = "Hover to preview",
}: {
  /** Positioned (relative) element the cursor moves within. */
  areaRef: RefObject<HTMLElement | null>;
  /** Finds the element to point at, inside the area. */
  target: (area: HTMLElement) => HTMLElement | null;
  name?: string;
  text?: string;
}) {
  const [scope, animate] = useAnimate<HTMLDivElement>();
  const [run, setRun] = useState(false);
  const [bubble, setBubble] = useState(false);
  const [typed, setTyped] = useState(0);
  const targetRef = useRef(target);

  // Wait until the target is well into view, then play once
  useEffect(() => {
    const area = areaRef.current;
    const el = area && targetRef.current(area);
    if (!el) return;
    if (!window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (sessionStorage.getItem(SEEN_KEY)) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.6) {
          io.disconnect();
          sessionStorage.setItem(SEEN_KEY, "1");
          setRun(true);
        }
      },
      { threshold: [0.6] }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [areaRef]);

  useEffect(() => {
    if (!run) return;
    const area = areaRef.current;
    const el = area && targetRef.current(area);
    const cursor = scope.current;
    if (!area || !el || !cursor) return;
    let alive = true;
    const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

    (async () => {
      const a = area.getBoundingClientRect();
      const t = el.getBoundingClientRect();
      // Point a little right of the target's centre; enter low from the right, leave high to the left
      const tx = t.left - a.left + t.width * 0.56;
      const ty = t.top - a.top + t.height * 0.42;
      const sx = a.width + 40;
      const sy = ty + 110;

      await wait(1200);
      if (!alive) return;
      // x and y ease differently, so the path curves like a real hand instead of a straight line
      await Promise.all([
        animate(cursor, { x: [sx, tx] }, { duration: 1.5, ease: glide }),
        animate(cursor, { y: [sy, ty] }, { duration: 1.5, ease: [0.45, 0, 0.2, 1] }),
        animate(cursor, { opacity: [0, 1] }, { duration: 0.35 }),
      ]);
      if (!alive) return;

      // A small "press", then the name tag types its hint
      await animate(cursor, { scale: 0.88 }, { duration: 0.12 });
      animate(cursor, { scale: 1 }, { type: "spring", stiffness: 500, damping: 18 });
      setBubble(true);
      for (let i = 1; i <= text.length; i++) {
        await wait(45);
        if (!alive) return;
        setTyped(i);
      }
      await wait(1500);
      if (!alive) return;

      // Off it goes to the left, speeding up as it leaves
      setBubble(false);
      await wait(180);
      await Promise.all([
        animate(cursor, { x: -140 }, { duration: 1.05, ease: [0.55, 0, 0.8, 0.35] }),
        animate(cursor, { y: ty - 70 }, { duration: 1.05, ease: [0.3, 0, 0.6, 1] }),
        animate(cursor, { opacity: 0 }, { duration: 0.45, delay: 0.6 }),
      ]);
      if (alive) setRun(false);
    })();

    return () => {
      alive = false;
    };
  }, [run, animate, scope, areaRef, text]);

  if (!run) return <div ref={scope} hidden />;

  return (
    <div
      ref={scope}
      aria-hidden="true"
      className="pointer-events-none absolute left-0 top-0 z-30 opacity-0 will-change-transform"
    >
      {/* Arrow */}
      <svg width="22" height="24" viewBox="0 0 22 24" className="drop-shadow-[0_3px_6px_rgba(0,0,0,0.35)]">
        <path
          d="M2.2 1.6 19.4 12.1c.9.6.6 2-.5 2.1l-7.3.8-3.9 6.4c-.6 1-2.1.7-2.2-.5L2.2 1.6Z"
          className="fill-zinc-900 stroke-white dark:fill-white dark:stroke-zinc-900"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
      </svg>

      {/* Name tag with the typed hint */}
      <motion.div
        initial={false}
        animate={bubble ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: -4 }}
        transition={{ duration: 0.22, ease: glide }}
        style={{ transformOrigin: "0% 0%" }}
        className="absolute left-4 top-6 whitespace-nowrap rounded-xl bg-zinc-900 px-3 py-2 shadow-[0_12px_28px_-10px_rgba(0,0,0,0.5)] ring-1 ring-white/10 dark:bg-white dark:ring-black/10"
      >
        <span className="block text-[10px] font-medium leading-none text-zinc-400 dark:text-zinc-500">{name}</span>
        <span className="mt-1 block text-[13px] font-semibold leading-tight text-white dark:text-zinc-900">
          {text.slice(0, typed)}
          <span className="ml-px inline-block h-[1em] w-px translate-y-[2px] animate-pulse bg-current" />
        </span>
      </motion.div>
    </div>
  );
}

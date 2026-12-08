// components/SmoothScroll.tsx
"use client";

import { useEffect } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let instance: Lenis | null = null;

/** Smooth-scrolls the page to a position or element (falls back to native smooth scroll). */
export function smoothScrollTo(target: number | HTMLElement) {
  if (instance) {
    instance.scrollTo(target, { duration: 1.1 });
    return;
  }
  if (typeof target === "number") window.scrollTo({ top: target, behavior: "smooth" });
  else target.scrollIntoView({ behavior: "smooth" });
}

/**
 * Smooth mouse-wheel and trackpad scrolling for the page and every panel that scrolls on its own
 * (Projects, Experience and the other full-page views). Touch keeps the phone's native scrolling,
 * and it switches itself off when the device asks for reduced motion.
 * Add `data-lenis-prevent` to anything that must keep plain native scrolling (the chats do).
 */
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      autoRaf: true,
      lerp: 0.1,
      smoothWheel: true,
      syncTouch: false,
      // Scrollable panels inside the page get their own smooth scroller when you scroll over them
      allowNestedScroll: "smooth",
      respectReducedMotion: true,
    });
    instance = lenis;
    return () => {
      lenis.destroy();
      instance = null;
    };
  }, []);

  return null;
}

// components/MomentsSection.tsx
"use client";

import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2, X } from "lucide-react";
import SectionLabel from "./SectionLabel";

const moments = [
  { src: "/carlo.jpg", title: "Portrait" },
  { src: "/personal-2.webp", title: "Workspace" },
  { src: "/personal-3.webp", title: "Out & About" },
  { src: "/personal-4.webp", title: "Memories" },
];

const ease = [0.22, 1, 0.36, 1] as const;

function Lightbox({
  index,
  onClose,
  onIndex,
}: {
  index: number | null;
  onClose: () => void;
  onIndex: (i: number) => void;
}) {
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const n = moments.length;
  const next = useCallback(() => index !== null && onIndex((index + 1) % n), [index, n, onIndex]);
  const prev = useCallback(() => index !== null && onIndex((index - 1 + n) % n), [index, n, onIndex]);

  useEffect(() => {
    if (index === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [index, onClose, next, prev]);

  if (!mounted) return null;

  return createPortal(
    <MotionConfig reducedMotion="user">
      <AnimatePresence>
        {index !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={moments[index].title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease }}
            onClick={onClose}
            className="fixed inset-0 z-[100002] flex flex-col bg-zinc-950/95 md:backdrop-blur-sm"
          >
            {/* Top bar */}
            <div className="flex items-center justify-between px-5 py-4 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
              <span>
                <span className="text-zinc-100">{String(index + 1).padStart(2, "0")}</span> / {String(n).padStart(2, "0")}
                <span className="mx-3 text-zinc-700">|</span>
                {moments[index].title}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Image */}
            <div className="relative flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-20">
              <AnimatePresence mode="wait" initial={false}>
                <motion.img
                  key={index}
                  src={moments[index].src}
                  alt={moments[index].title}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3, ease }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x < -60) next();
                    else if (info.offset.x > 60) prev();
                  }}
                  onClick={(e) => e.stopPropagation()}
                  draggable={false}
                  className="max-h-full max-w-full rounded-lg object-contain grayscale"
                />
              </AnimatePresence>

              <button
                type="button"
                aria-label="Previous photo"
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                className="absolute left-5 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white sm:flex"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next photo"
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                className="absolute right-5 hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-zinc-800 text-zinc-300 transition-colors hover:border-zinc-600 hover:text-white sm:flex"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            {/* Thumbnails */}
            <div className="flex justify-center gap-2 px-5 pb-6" onClick={(e) => e.stopPropagation()}>
              {moments.map((m, i) => (
                <button
                  key={m.src}
                  type="button"
                  aria-label={`Show ${m.title}`}
                  onClick={() => onIndex(i)}
                  className={`h-12 w-12 cursor-pointer overflow-hidden rounded-md border transition-all duration-300 ${
                    i === index ? "border-zinc-100 opacity-100" : "border-transparent opacity-40 hover:opacity-80"
                  }`}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.src} alt="" className="h-full w-full object-cover grayscale" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>,
    document.body
  );
}

/** `compact`: no header; square photos on phones, a short strip of four on wider screens (for a bento tile). */
export default function MomentsSection({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <MotionConfig reducedMotion="user">
      <div className={compact ? "" : "space-y-6"}>
        <div className={`flex items-center justify-between ${compact ? "hidden" : ""}`}>
          <SectionLabel index="08">personal &amp; moments</SectionLabel>
          <span className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
            {String(moments.length).padStart(2, "0")} photos
          </span>
        </div>

        <div className={compact ? "grid grid-cols-2 gap-2.5 md:grid-cols-4" : "-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] md:mx-0 md:grid md:grid-cols-4 md:gap-4 md:overflow-visible md:px-0 [&::-webkit-scrollbar]:hidden"}>
          {moments.map((m, i) => (
            <motion.button
              key={m.src}
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${m.title}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: i * 0.08, ease }}
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-zinc-100 text-left outline-none focus-visible:ring-2 focus-visible:ring-zinc-400 dark:border-zinc-800 dark:bg-zinc-900 ${compact ? "aspect-square rounded-xl md:aspect-[4/3] xl:aspect-[16/10]" : "aspect-[4/5] w-[42%] shrink-0 snap-start sm:w-[30%] md:w-auto"}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={m.src}
                alt={m.title}
                loading="lazy"
                className="h-full w-full object-cover grayscale transition-[transform,filter] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] group-hover:contrast-[1.1]"
              />

              {/* Soft gradient + caption */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-black/0 to-black/0 opacity-70 transition-opacity duration-500 group-hover:opacity-100" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between p-3 sm:p-4">
                <div className="translate-y-1 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0">
                  <p className="font-mono text-[10px] text-white/60">{String(i + 1).padStart(2, "0")}</p>
                  <p className="font-mono text-xs uppercase tracking-wider text-white">{m.title}</p>
                </div>
                <span className="flex h-8 w-8 translate-y-2 items-center justify-center rounded-full bg-white/15 text-white opacity-0 backdrop-blur transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-hover:opacity-100">
                  <Maximize2 aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <Lightbox index={open} onClose={() => setOpen(null)} onIndex={setOpen} />
    </MotionConfig>
  );
}

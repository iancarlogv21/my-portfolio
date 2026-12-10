// components/CertCards.tsx
"use client";

import { useId } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { CertLogo, Certification } from "@/data/certifications";
import { featuredCert } from "@/data/certifications";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/** Issuer logo in its original colors (sits on a white tile in both themes). */
function Logo({ type }: { type: CertLogo }) {
  if (type === "harvard") {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src="/harvard-white-removebg-preview.png"
        alt="Harvard University"
        className="h-full w-full object-contain"
      />
    );
  }
  if (type === "google") {
    return (
      <svg viewBox="0 0 24 24" aria-label="Google" className="h-full w-full">
        <path fill="#4285F4" d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z" />
        <path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.13 0-5.78-2.11-6.73-4.96H1.19v3.15C3.18 21.31 7.27 24 12 24z" />
        <path fill="#FBBC05" d="M5.27 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.6H1.19C.43 8.15 0 9.92 0 12s.43 3.85 1.19 5.4l4.08-3.16z" />
        <path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.27 0 3.18 2.69 1.19 6.6l4.08 3.16c.95-2.85 3.6-4.96 6.73-4.96z" />
      </svg>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src="/nav_logo.svg" alt="IBM" className="h-full w-full object-contain" />
  );
}

/** Light "diploma" card for the headline certificate: guilloche rings, a rotating seal, a double frame.
 *  `home`: a slightly shorter card for the home page, with a gentle tilt and a seal that stamps in. */
export function FeaturedCert({ home = false }: { home?: boolean }) {
  const c = featuredCert;
  const pathId = useId();
  // A gentle 3D tilt that follows the pointer (home page only, and never with reduced motion)
  const reduce = useReducedMotion();
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const tilt = home && !reduce;
  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!tilt) return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 5);
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 5);
  };
  const onLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

  return (
    <motion.a
      href={c.link}
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={onMove}
      onMouseLeave={onLeave}
      // Same style on the server and in the browser (no hydration mismatch); onMove simply never tilts with reduced motion
      style={home ? { rotateX: tiltX, rotateY: tiltY, transformPerspective: 1000 } : undefined}
      className={`group relative block overflow-hidden rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm transition-[border-color,box-shadow] duration-300 ease-out hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:shadow-black/30 ${home ? "px-6 pb-8 pt-6 sm:px-8 sm:py-7" : "p-6 sm:p-8"}`}
    >
      {/* Certificate frame: double inner border */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-zinc-200 dark:border-zinc-700/70" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-3.5 rounded-lg border border-dashed border-zinc-300/80 dark:border-zinc-700/60" />

      {/* Corner ornaments */}
      {[
        "left-5 top-5 border-l border-t",
        "right-5 top-5 border-r border-t",
        "left-5 bottom-5 border-l border-b",
        "right-5 bottom-5 border-r border-b",
      ].map((pos) => (
        <span
          key={pos}
          aria-hidden="true"
          className={`pointer-events-none absolute h-3 w-3 border-zinc-400 dark:border-zinc-500 ${pos}`}
        />
      ))}

      {/* Guilloche-style rings: on hover they turn and swell a little, very slowly */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-zinc-300 transition-[rotate,scale] duration-[2800ms] ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:rotate-[38deg] group-hover:scale-[1.04] dark:text-zinc-700"
      >
        {Array.from({ length: 14 }).map((_, i) => (
          <ellipse
            key={i}
            cx="100"
            cy="100"
            rx={30 + i * 5}
            ry={90 - i * 4}
            transform={`rotate(${i * 13} 100 100)`}
            fill="none"
            stroke="currentColor"
            strokeWidth="0.7"
          />
        ))}
      </svg>

      {/* Microprint along the bottom of the frame, like the fine print on a real certificate (hidden on phones, where it would crowd the button) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 bottom-[19px] hidden overflow-hidden whitespace-nowrap text-center font-mono text-[6px] leading-none uppercase tracking-[0.3em] text-zinc-300 sm:block dark:text-zinc-700"
      >
        CS50 · Harvard University · CS50 · Harvard University · CS50 · Harvard University · CS50 · Harvard University
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-12 bottom-[17px] text-center font-mono text-[6px] leading-none uppercase tracking-[0.3em] text-zinc-300 sm:hidden dark:text-zinc-700"
      >
        CS50 · Harvard University
      </span>

      <div className="relative flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
        <div className={`sm:max-w-[65%] ${home ? "space-y-3" : "space-y-4"}`}>
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Featured credential · {c.course}
          </p>
          <h3 className={`font-serif italic leading-tight ${home ? "text-2xl sm:text-[26px]" : "text-2xl sm:text-[28px]"}`}>
            {c.title}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {c.issuer} <span aria-hidden="true">·</span> No. {c.serial} <span aria-hidden="true">·</span> 2026
          </p>
          <p className="-mt-1.5 font-serif text-[13px] italic text-zinc-500 dark:text-zinc-400">
            Awarded from Cambridge, Massachusetts
          </p>
          <div className="pt-1">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-50 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-900 transition-colors group-hover:border-zinc-400 group-hover:bg-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:border-zinc-500 dark:group-hover:bg-zinc-700">
              Verify certificate
              <ArrowUpRight
                aria-hidden="true"
                className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </span>
          </div>
        </div>

        {/* Rotating seal around the crest; on the home page it stamps in when it scrolls into view */}
        <motion.div
          aria-hidden="true"
          // Not based on reduced motion: the server cannot know it, so the page would not match. Reduced motion just skips the stamp.
          initial={home ? { scale: 1.35, rotate: -12, opacity: 0 } : false}
          whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.35 }}
          className="relative h-28 w-28 shrink-0 self-end sm:h-36 sm:w-36 sm:self-auto"
        >
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full text-zinc-500 motion-safe:animate-[spin_24s_linear_infinite] dark:text-zinc-400"
          >
            <defs>
              <path id={pathId} d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
            </defs>
            <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 2" />
            <text className="fill-current font-mono text-[6.6px] uppercase">
              {/* textLength = the circle's length (2π × 41), so the words go around exactly once */}
              <textPath href={`#${pathId}`} textLength="257" lengthAdjust="spacing">
                Verified credential • Harvard CS50 • Verified credential • Harvard CS50 •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-[22%] flex items-center justify-center rounded-full bg-white p-2.5 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700">
            <Logo type="harvard" />
          </div>
        </motion.div>
      </div>

    </motion.a>
  );
}

/** Ticket-style card with a perforated edge and a gentle hover. */
export function CertCard({ cert }: { cert: Certification }) {
  return (
    <a
      href={cert.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative flex flex-col rounded-2xl border border-zinc-200 bg-white text-zinc-900 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:shadow-black/30"
    >
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-zinc-200 dark:ring-zinc-700">
            <Logo type={cert.logo} />
          </div>
          {cert.isNew ? (
            <span className="rounded-full border border-zinc-300 bg-zinc-50 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
              New
            </span>
          ) : (
            <BadgeCheck
              aria-hidden="true"
              className="h-5 w-5 text-zinc-400 transition-all duration-500 group-hover:rotate-[360deg] group-hover:text-zinc-700 dark:text-zinc-500 dark:group-hover:text-zinc-300"
            />
          )}
        </div>

        <div className="space-y-1">
          <h4 className="text-sm font-semibold leading-snug tracking-tight">{cert.title}</h4>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {cert.issuer}
          </p>
        </div>
      </div>

      {/* Perforation with side notches */}
      <div aria-hidden="true" className="relative">
        <span className="absolute -left-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-zinc-200 bg-white [clip-path:inset(0_0_0_50%)] dark:border-zinc-800 dark:bg-zinc-950" />
        <span className="absolute -right-[7px] top-1/2 h-3.5 w-3.5 -translate-y-1/2 rounded-full border border-zinc-200 bg-white [clip-path:inset(0_50%_0_0)] dark:border-zinc-800 dark:bg-zinc-950" />
        <div className="mx-4 border-t border-dashed border-zinc-300 dark:border-zinc-700" />
      </div>

      <div className="flex items-center justify-between px-5 py-3 font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
        <span>{cert.platform} · verified</span>
        <ArrowUpRight
          aria-hidden="true"
          className="h-3.5 w-3.5 transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-zinc-900 dark:group-hover:text-zinc-100"
        />
      </div>
    </a>
  );
}

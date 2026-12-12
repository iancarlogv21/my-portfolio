// components/CertCards.tsx
"use client";

import { useId } from "react";
import { ArrowUpRight } from "lucide-react";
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
  if (type === "cisco") {
    // Cisco's bridge bars in its brand blue
    const bars = [3, 6, 10, 6, 3, 6, 10, 6, 3];
    return (
      <svg viewBox="0 0 36 22" aria-label="Cisco" className="h-full w-full">
        {bars.map((h, i) => (
          <rect key={i} x={1 + i * 4} y={(22 - 2 * h) / 2 + 1} width="2" height={2 * h - 2} rx="1" fill="#049FD9" />
        ))}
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
      id={home ? undefined : `cert-${c.id}`}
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
            {c.issuer} <span aria-hidden="true">·</span> No. {c.serial} <span aria-hidden="true">·</span> {c.issued}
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

/* ---------- Grid cards: one design per issuer ---------- */

/** Cisco: a field of "bridge" bars like its logo. On hover they ripple like a signal and turn Cisco blue. */
function CiscoArt() {
  const bars = [2, 4, 7, 4, 2, 4, 7, 4, 2, 4, 7, 4, 2, 4, 7];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute -right-1 top-0 flex h-[70%] max-w-[136px] items-center justify-end gap-[7px] overflow-hidden sm:max-w-none">
      {bars.map((h, i) => (
        <span
          key={i}
          className="cert-wave w-[5px] rounded-full bg-zinc-200/80 transition-colors duration-700 group-hover:bg-[#049FD9]/30 dark:bg-zinc-800 dark:group-hover:bg-[#049FD9]/35"
          style={{ height: h * 14, animationDelay: `${i * -0.13}s`, transitionDelay: `${i * 30}ms` }}
        />
      ))}
    </div>
  );
}

/** IBM: horizontal stripes like its 8-bar logo, which slide to new lengths on hover. */
function IbmArt() {
  const stripes: [number, number][] = [
    [0.55, 0.85], [0.8, 0.5], [1, 0.7], [0.65, 1], [0.9, 0.6], [0.5, 0.9], [0.85, 0.55], [0.6, 0.95],
  ];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-40">
      <div className="absolute right-0 top-1/2 flex w-full -translate-y-1/2 flex-col items-end gap-[7px]">
        {stripes.map(([w, to], i) => (
          <span
            key={i}
            className="h-[6px] origin-right bg-zinc-200/80 transition-[scale,background-color] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[scale:var(--to)_1] group-hover:bg-zinc-300 dark:bg-zinc-800 dark:group-hover:bg-zinc-700"
            style={{ width: `${w * 100}%`, transitionDelay: `${i * 45}ms`, ["--to" as string]: String(to / w) }}
          />
        ))}
      </div>
    </div>
  );
}

/** Google Analytics: a small dashboard chart, bars and a trend line that redraws itself on hover. */
function GoogleArt() {
  const pts = [
    [10, 92], [38, 78], [66, 84], [94, 58], [122, 64], [150, 38], [178, 26],
  ];
  const line = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 190 120"
      className="pointer-events-none absolute right-0 top-3 h-28 w-56 text-zinc-200 dark:text-zinc-800"
    >
      {[24, 48, 72, 96].map((y) => (
        <line key={y} x1="0" x2="190" y1={y} y2={y} stroke="currentColor" strokeWidth="0.6" strokeDasharray="2 3" />
      ))}
      {pts.map(([x, y], i) => (
        <rect
          key={i}
          x={x - 7}
          y={y + 8}
          width="14"
          height={112 - y - 8}
          rx="2"
          className="cert-bar fill-zinc-100 transition-[scale] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] dark:fill-zinc-800/60"
          style={{ transitionDelay: `${i * 50}ms` }}
        />
      ))}
      <path
        d={line}
        pathLength={1}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="cert-draw text-zinc-300 dark:text-zinc-700"
      />
      {pts.map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="2.4" className="fill-white stroke-zinc-300 dark:fill-zinc-900 dark:stroke-zinc-700" strokeWidth="1.2" />
      ))}
      <circle cx="178" cy="26" r="6" className="cert-ping fill-zinc-300/60 dark:fill-zinc-600/50" />
    </svg>
  );
}

/** The issuer's mark, in a shape that suits each one. Stamps in when it scrolls into view. */
function Emblem({ cert, delay }: { cert: Certification; delay: number }) {
  const shape =
    cert.logo === "cisco"
      ? "rounded-2xl p-3"
      : cert.logo === "ibm"
        ? "rounded-[4px] p-2.5 shadow-[5px_5px_0_0] shadow-zinc-200 dark:shadow-zinc-800"
        : "rounded-full p-3.5";
  return (
    <motion.div
      aria-hidden="true"
      initial={{ scale: 1.3, rotate: -10, opacity: 0 }}
      whileInView={{ scale: 1, rotate: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ type: "spring", stiffness: 260, damping: 16, delay: delay + 0.25 }}
      className="relative mr-2 mt-1 h-16 w-16 shrink-0 sm:mr-4 sm:h-[72px] sm:w-[72px]"
    >
      {cert.logo === "cisco" && (
        // Signal ripples that spread out from the logo on hover
        <>
          <span className="cert-ripple absolute inset-0 rounded-2xl border border-[#049FD9]/50" />
          <span className="cert-ripple absolute inset-0 rounded-2xl border border-[#049FD9]/50 [animation-delay:0.8s]" />
        </>
      )}
      {cert.logo === "google" && (
        // A dashed ring that turns slowly around the G
        <svg viewBox="0 0 100 100" className="cert-spin absolute -inset-2.5 text-zinc-300 dark:text-zinc-600">
          <circle cx="50" cy="50" r="48" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 5" />
        </svg>
      )}
      <div
        className={`relative flex h-full w-full items-center justify-center bg-white ring-1 ring-zinc-200 transition-transform duration-500 ease-out group-hover:-translate-y-0.5 dark:ring-zinc-700 ${shape}`}
      >
        <Logo type={cert.logo} />
      </div>
      {cert.logo === "cisco" && (
        // JS Institute, the course partner: a little JS tag that pops in after the stamp and tilts on hover
        <motion.span
          initial={{ scale: 0, rotate: -30 }}
          whileInView={{ scale: 1, rotate: -8 }}
          viewport={{ once: true }}
          transition={{ type: "spring", stiffness: 380, damping: 14, delay: delay + 0.6 }}
          className="absolute -bottom-2 -right-2.5 flex h-6 w-6 items-center justify-center rounded-md bg-[#F7DF1E] font-mono text-[10px] font-bold text-zinc-900 shadow-sm ring-2 ring-white transition-[rotate] duration-300 group-hover:rotate-6 dark:ring-zinc-900"
        >
          JS
        </motion.span>
      )}
    </motion.div>
  );
}

/** A small diploma for every other certificate, in the same family as the CS50 card (double frame, corner marks,
 *  a stamped emblem, a gentle tilt and a light sheen), with a background drawn from each issuer's own look.
 *  Clicking opens the certificate PDF (or the online credential when there is no PDF). */
export function CertCard({ cert, index = 0 }: { cert: Certification; index?: number }) {
  const reduce = useReducedMotion();
  const tiltX = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const tiltY = useSpring(useMotionValue(0), { stiffness: 150, damping: 18 });
  const onMove = (e: React.PointerEvent<HTMLAnchorElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    tiltY.set(((e.clientX - r.left) / r.width - 0.5) * 6);
    tiltX.set(-((e.clientY - r.top) / r.height - 0.5) * 6);
  };
  const onLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };
  const delay = (index % 3) * 0.08;

  return (
    <motion.a
      id={`cert-${cert.id}`}
      href={cert.pdf ?? cert.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${cert.title}, ${cert.issuer}, ${cert.issued}. Verify certificate`}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ rotateX: tiltX, rotateY: tiltY, transformPerspective: 900 }}
      className="group relative flex min-h-59 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 contain-[paint] sm:min-h-55 text-zinc-900 shadow-sm transition-[border-color,box-shadow] duration-300 ease-out hover:border-zinc-300 hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:shadow-black/30"
    >
      {/* Background drawn from the issuer's own look */}
      {cert.logo === "cisco" ? <CiscoArt /> : cert.logo === "google" ? <GoogleArt /> : <IbmArt />}

      {/* Certificate frame: double inner border */}
      <span aria-hidden="true" className="pointer-events-none absolute inset-1.5 rounded-[13px] border border-zinc-200 dark:border-zinc-700/70" />
      <span aria-hidden="true" className="pointer-events-none absolute inset-2.5 rounded-[10px] border border-dashed border-zinc-300/70 dark:border-zinc-700/60" />

      {/* Corner ornaments */}
      {[
        "left-4 top-4 border-l border-t",
        "right-4 top-4 border-r border-t",
        "left-4 bottom-4 border-l border-b",
        "right-4 bottom-4 border-r border-b",
      ].map((pos) => (
        <span key={pos} aria-hidden="true" className={`pointer-events-none absolute h-2.5 w-2.5 border-zinc-400 dark:border-zinc-500 ${pos}`} />
      ))}

      {/* A soft sheen that crosses the paper on hover */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 -left-2/3 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/80 to-transparent opacity-0 transition-[translate,opacity] duration-[1200ms] ease-out group-hover:translate-x-[420%] group-hover:opacity-100 dark:via-white/[0.05]"
      />

      <div className="relative flex items-start justify-between gap-4">
        <div className="min-w-0 space-y-2.5 pt-1">
          <p className="flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-500 sm:tracking-[0.25em] dark:text-zinc-400">
            <span className="whitespace-nowrap">Credential · {cert.issued}</span>
            {cert.isNew && (
              <span className="rounded-full border border-zinc-300 bg-zinc-50 px-1.5 py-px text-[8px] tracking-widest text-zinc-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300">
                New
              </span>
            )}
          </p>
          <h4 className="font-serif text-[19px] italic leading-snug sm:text-xl">{cert.title}</h4>
          <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">{cert.issuer}</p>
        </div>
        <Emblem cert={cert} delay={delay} />
      </div>

      <div className="relative mt-auto flex items-center justify-between gap-3 pt-6">
        <span aria-hidden="true" className="hidden truncate font-mono text-[9px] uppercase tracking-[0.2em] text-zinc-400 sm:block dark:text-zinc-500">
          Ian Carlo Ventura
        </span>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-50 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-zinc-900 transition-colors group-hover:border-zinc-400 group-hover:bg-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:border-zinc-500 dark:group-hover:bg-zinc-700">
          Verify certificate
          <ArrowUpRight
            aria-hidden="true"
            className="h-3 w-3 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </span>
      </div>
    </motion.a>
  );
}

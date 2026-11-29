// components/CertCards.tsx
"use client";

import { useId } from "react";
import { ArrowUpRight, BadgeCheck } from "lucide-react";
import type { CertLogo, Certification } from "@/data/certifications";
import { featuredCert } from "@/data/certifications";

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

/** Light "diploma" card for the headline certificate. */
export function FeaturedCert() {
  const c = featuredCert;
  const pathId = useId();

  return (
    <a
      href={c.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group relative block overflow-hidden rounded-2xl border border-zinc-200 bg-white p-6 text-zinc-900 shadow-sm transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-zinc-300 hover:shadow-md sm:p-8 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:shadow-black/30"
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

      {/* Guilloche-style rings */}
      <svg
        aria-hidden="true"
        viewBox="0 0 200 200"
        className="pointer-events-none absolute -right-16 -top-16 h-72 w-72 text-zinc-300 transition-transform duration-[2s] ease-out group-hover:rotate-45 dark:text-zinc-700"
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

      <div className="relative flex flex-col-reverse gap-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-4 sm:max-w-[65%]">
          <p className="font-mono text-[10px] uppercase tracking-[0.25em] text-zinc-500 dark:text-zinc-400">
            Featured credential · {c.course}
          </p>
          <h3 className="font-serif text-2xl italic leading-tight sm:text-[28px]">
            {c.title}
          </h3>
          <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
            {c.issuer} <span aria-hidden="true">·</span> No. {c.serial}
          </p>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 bg-zinc-50 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-900 transition-colors group-hover:border-zinc-400 group-hover:bg-white dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100 dark:group-hover:border-zinc-500 dark:group-hover:bg-zinc-700">
            Verify certificate
            <ArrowUpRight
              aria-hidden="true"
              className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </span>
        </div>

        {/* Rotating seal around the crest */}
        <div aria-hidden="true" className="relative h-28 w-28 shrink-0 self-end sm:h-36 sm:w-36 sm:self-auto">
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full text-zinc-500 motion-safe:animate-[spin_24s_linear_infinite] dark:text-zinc-400"
          >
            <defs>
              <path id={pathId} d="M50,50 m-41,0 a41,41 0 1,1 82,0 a41,41 0 1,1 -82,0" />
            </defs>
            <circle cx="50" cy="50" r="47" fill="none" stroke="currentColor" strokeWidth="0.4" strokeDasharray="1 2" />
            <text className="fill-current font-mono text-[7.2px] uppercase tracking-[0.18em]">
              <textPath href={`#${pathId}`}>
                Verified credential • Harvard CS50 • Verified credential • Harvard CS50 •
              </textPath>
            </text>
          </svg>
          <div className="absolute inset-[22%] flex items-center justify-center rounded-full bg-white p-2.5 shadow-sm ring-1 ring-zinc-200 dark:ring-zinc-700">
            <Logo type="harvard" />
          </div>
        </div>
      </div>
    </a>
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

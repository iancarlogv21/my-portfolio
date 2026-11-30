// components/HeroAbout.tsx
"use client";

import {
  useEffect,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import {
  AnimatePresence,
  MotionConfig,
  motion,
  useReducedMotion,
  type Variants,
} from "framer-motion";
import { ArrowUpRight, GraduationCap, MapPin, Rocket } from "lucide-react";
import { aiBrands } from "./ai-brands";
import TechIcon from "./TechIcon";
import { getTech } from "@/data/tech-stack";

const links = [
  { label: "github", href: "https://github.com/Iancarlogv21" },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/ian-carlo-ventura-18b8a6296/",
  },
  { label: "email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=iancarlogv21@gmail.com" },
];

const buildingWords = [
  "our capstone project",
  "LLM-powered features",
  "smart automations",
];

/** Tech chip with the real brand logo, always grayscale; lifts slightly on hover. */
function TechPill({ name }: { name: string }) {
  return (
    <span className="group inline-flex -translate-y-px items-center gap-1.5 whitespace-nowrap rounded-full bg-zinc-100 px-2 align-middle text-[12px] font-medium leading-6 sm:px-2.5 sm:text-[13px] sm:leading-7 text-zinc-900 transition-all duration-300 ease-out hover:-translate-y-0.5 hover:bg-white hover:shadow-sm hover:ring-1 hover:ring-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800 dark:hover:ring-zinc-700">
      <span
        aria-hidden="true"
        className="flex grayscale transition-transform duration-300 group-hover:scale-110"
      >
        <TechIcon item={getTech(name)} className="h-3.5 w-3.5" />
      </span>
      {name}
    </span>
  );
}

/** Inline chip that sits inside a sentence. */
function Pill({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex -translate-y-px items-center gap-1.5 whitespace-nowrap rounded-full bg-zinc-100 px-2 align-middle text-[12px] font-medium leading-6 sm:px-2.5 sm:text-[13px] sm:leading-7 text-zinc-900 transition-colors duration-200 hover:bg-zinc-200 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800">
      <span aria-hidden="true" className="flex">
        {icon}
      </span>
      {children}
    </span>
  );
}

/** Overlapping AI logos, like stacked stickers. They fan out on hover / tap. */
function AiStack() {
  const [spread, setSpread] = useState(false);
  const tilt = [-8, 6, -5, 8];

  return (
    <button
      type="button"
      aria-label="Gemini, GitHub Copilot, Claude and ChatGPT"
      aria-pressed={spread}
      onClick={() => setSpread((v) => !v)}
      onMouseEnter={() => setSpread(true)}
      onMouseLeave={() => setSpread(false)}
      className="mx-1 inline-flex -translate-y-px cursor-pointer items-center align-middle"
    >
      {aiBrands.map(({ name, viewBox, paths }, i) => (
        <span
          key={name}
          title={name}
          style={{
            marginLeft: i === 0 ? 0 : spread ? 6 : -10,
            transform: `rotate(${spread ? 0 : tilt[i]}deg) translateY(${spread ? -2 : 0}px)`,
            zIndex: i + 1,
          }}
          className="relative flex h-7 w-7 items-center justify-center rounded-[9px] sm:h-8 sm:w-8 sm:rounded-[10px] bg-white text-zinc-950 shadow-[0_1px_3px_rgba(0,0,0,0.25)] ring-1 ring-zinc-200 transition-all duration-300 ease-out dark:ring-zinc-950"
        >
          <svg
            viewBox={viewBox}
            aria-hidden="true"
            className="h-4 w-4 sm:h-[18px] sm:w-[18px]"
            fill="currentColor"
          >
            {paths.map((d, j) => (
              <path key={j} d={d} />
            ))}
          </svg>
        </span>
      ))}
    </button>
  );
}

/** Cycles through what I'm currently building. */
function RotatingWord() {
  const reduceMotion = useReducedMotion();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (reduceMotion) return;
    const id = setInterval(
      () => setIndex((i) => (i + 1) % buildingWords.length),
      2400
    );
    return () => clearInterval(id);
  }, [reduceMotion]);

  return (
    <span className="relative inline-grid overflow-hidden">
      {/* Reserve width for the longest word so the line does not jump */}
      <span className="invisible col-start-1 row-start-1">
        {buildingWords.reduce((a, b) => (b.length > a.length ? b : a))}
      </span>
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={buildingWords[index]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="col-start-1 row-start-1"
        >
          {buildingWords[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

/** Current time in the Philippines, refreshed every 30s. Empty on the server. */
function subscribeClock(onChange: () => void) {
  const id = setInterval(onChange, 30_000);
  return () => clearInterval(id);
}

function getManilaTime() {
  return new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Manila",
  }).format(new Date());
}

function LocalTime() {
  const time = useSyncExternalStore(subscribeClock, getManilaTime, () => "");
  return (
    <span className="inline-flex items-center gap-1.5">
      <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
      Pampanga, PH
      {time && (
        <>
          <span aria-hidden="true">·</span>
          <time className="tabular-nums">{time}</time>
        </>
      )}
    </span>
  );
}

const NAME = "Ian Carlo G. Ventura";

/** Name fades in letter by letter on load. */
function AnimatedName() {
  return (
    <h1
      aria-label={NAME}
      className="font-mono text-[26px] font-bold leading-tight tracking-tight sm:text-3xl"
    >
      {/* Letters animate one by one; each word stays together so lines break between words */}
      {NAME.split(" ").map((word, w, words) => {
        const offset = words.slice(0, w).join(" ").length + (w > 0 ? 1 : 0);
        return (
          <span key={w} aria-hidden="true" className="inline-block whitespace-nowrap">
            {word.split("").map((char, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                transition={{ delay: 0.15 + (offset + i) * 0.03, duration: 0.4, ease: "easeOut" }}
                className="inline-block"
              >
                {char}
              </motion.span>
            ))}
            {w < words.length - 1 && <span className="inline-block w-[0.6ch]" />}
          </span>
        );
      })}
    </h1>
  );
}

const stagger: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.05 } },
};

const rise: Variants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function HeroAbout() {
  return (
    <MotionConfig reducedMotion="user">
      <motion.section
        id="about"
        variants={stagger}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 gap-y-5 border-b border-zinc-100 pb-12 lg:grid-cols-[260px_1fr] lg:items-start lg:gap-x-10 lg:gap-y-4 xl:grid-cols-[300px_1fr] dark:border-zinc-900"
      >
        {/* Profile photo: black-and-white dithered cutout (white dots in dark mode) */}
        <motion.div
          variants={rise}
          role="img"
          aria-label="Ian Carlo G. Ventura"
          className="col-start-1 row-start-1 w-[min(78vw,300px)] justify-self-center select-none lg:row-span-2 lg:mt-[42px] lg:w-full lg:self-start"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/carlo-dither-light-1x.png"
            srcSet="/carlo-dither-light-1x.png 1x, /carlo-dither-light.png 2x, /carlo-dither-light-3x.png 3x"
            alt=""
            width={300}
            height={286}
            draggable={false}
            fetchPriority="high"
            className="h-auto w-full dark:hidden"
          />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/carlo-dither-dark-1x.png"
            srcSet="/carlo-dither-dark-1x.png 1x, /carlo-dither-dark.png 2x, /carlo-dither-dark-3x.png 3x"
            alt=""
            width={300}
            height={286}
            draggable={false}
            className="hidden h-auto w-full dark:block"
          />
        </motion.div>

        {/* Header: badge + name */}
        <motion.div variants={stagger} className="col-start-1 row-start-2 min-w-0 space-y-3 lg:col-start-2 lg:row-start-1 lg:space-y-4">
          <motion.div variants={rise}>
            <div className="glow-border inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-100 px-2 py-1 font-mono text-[10px] text-zinc-600 sm:px-2.5 sm:text-xs dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400">
              <span aria-hidden="true" className="relative flex h-2 w-2">
                <span className="status-pulse absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100" />
                <span className="relative h-2 w-2 rounded-full bg-zinc-900 dark:bg-zinc-100" />
              </span>
              Open to Full-Stack &amp; AI Roles
            </div>
          </motion.div>

          <motion.div variants={rise}>
            <AnimatedName />
          </motion.div>
        </motion.div>

        {/* Body: bio, links, details (full width on mobile, right column on desktop) */}
        <motion.div variants={stagger} className="col-start-1 row-start-3 space-y-4 lg:col-start-2 lg:row-start-2">

          <motion.p
            variants={rise}
            className="text-[14px] leading-[2.15] text-zinc-600 max-[370px]:text-[13px] sm:text-[15px] sm:leading-[2.4] dark:text-zinc-400"
          >
            I&apos;m a full-stack developer who builds complete web apps end to end, from
            database to interface, mostly with <TechPill name="Next.js" />{" "}
            <TechPill name="TypeScript" /> and <TechPill name="Supabase" />.
          </motion.p>

          <motion.p
            variants={rise}
            className="text-[14px] leading-[2.15] text-zinc-600 max-[370px]:text-[13px] sm:text-[15px] sm:leading-[2.4] dark:text-zinc-400"
          >
            Lately I&apos;ve been building with AI <AiStack />: LLM features, assistants
            and automations in real products. Currently working on{" "}
            <Pill icon={<Rocket className="h-3.5 w-3.5" />}>
              <RotatingWord />
            </Pill>
            .
          </motion.p>

          <motion.div
            variants={rise}
            className="flex items-center gap-x-3 overflow-x-auto whitespace-nowrap pt-2 font-mono text-[11px] text-zinc-500 [scrollbar-width:none] sm:gap-x-5 sm:text-xs [&::-webkit-scrollbar]:hidden"
          >
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                {...(link.href.startsWith("http")
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                className="group/link inline-flex shrink-0 items-center gap-0.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-100"
              >
                {link.label}
                <ArrowUpRight
                  aria-hidden="true"
                  className="h-3 w-3 transition-transform group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </a>
            ))}
          </motion.div>

          <motion.div
            variants={rise}
            className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400"
          >
            <span className="inline-flex items-center gap-1.5">
              <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
              BS Information Technology · CCSF Pampanga
            </span>
            <LocalTime />
          </motion.div>
        </motion.div>
      </motion.section>
    </MotionConfig>
  );
}

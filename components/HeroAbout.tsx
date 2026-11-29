// components/HeroAbout.tsx
"use client";

import { useEffect, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowUpRight,
  Bot,
  BrainCircuit,
  Briefcase,
  CodeXml,
  GraduationCap,
  MapPin,
  Monitor,
  PencilLine,
  Rocket,
  Smartphone,
  Sparkles,
  WandSparkles,
} from "lucide-react";

const links = [
  { label: "github", href: "https://github.com/Iancarlogv21" },
  {
    label: "linkedin",
    href: "https://www.linkedin.com/in/ian-carlo-ventura-18b8a6296/",
  },
  { label: "email", href: "mailto:iancarlogventura@gmail.com" },
  { label: "facebook", href: "https://www.facebook.com/Iaaaaaannnnn" },
  { label: "instagram", href: "https://www.instagram.com/ianarchivesss/" },
];

const buildingWords = [
  "our capstone project",
  "LLM-powered apps",
  "smart automations",
  "cool new stuff",
];

/** Inline chip that sits inside a sentence. */
function Pill({ icon, children }: { icon: ReactNode; children: ReactNode }) {
  return (
    <span className="inline-flex translate-y-[-1px] items-center gap-1.5 whitespace-nowrap rounded-full border border-zinc-200 bg-zinc-100 px-2 py-0 align-middle text-xs font-medium leading-6 text-zinc-900 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-zinc-300 hover:bg-white hover:shadow-md dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:border-zinc-700 dark:hover:bg-zinc-800">
      <span aria-hidden="true" className="text-zinc-500 dark:text-zinc-400">
        {icon}
      </span>
      {children}
    </span>
  );
}

/** Overlapping AI icons that fan out on hover / tap. */
function AiStack() {
  const [spread, setSpread] = useState(false);
  const icons = [
    { Icon: Sparkles, color: "text-zinc-900 dark:text-zinc-100" },
    { Icon: BrainCircuit, color: "text-zinc-900 dark:text-zinc-100" },
    { Icon: Bot, color: "text-zinc-900 dark:text-zinc-100" },
    { Icon: WandSparkles, color: "text-zinc-900 dark:text-zinc-100" },
  ];

  return (
    <button
      type="button"
      aria-label="Generative AI tools"
      aria-pressed={spread}
      onClick={() => setSpread((v) => !v)}
      onMouseEnter={() => setSpread(true)}
      onMouseLeave={() => setSpread(false)}
      className="inline-flex translate-y-[-1px] cursor-pointer items-center align-middle"
    >
      {icons.map(({ Icon, color }, i) => (
        <span
          key={i}
          style={{
            marginLeft: i === 0 ? 0 : spread ? 4 : -8,
            transform: spread
              ? `translateY(${i % 2 ? 3 : -3}px) rotate(${(i - 1.5) * 8}deg)`
              : "none",
            zIndex: icons.length - i,
          }}
          className="relative flex h-6 w-6 items-center justify-center rounded-full border border-zinc-200 bg-white shadow-sm transition-all duration-300 ease-out dark:border-zinc-700 dark:bg-zinc-900"
        >
          <Icon aria-hidden="true" className={`h-3 w-3 ${color}`} />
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
      <span className="invisible col-start-1 row-start-1">our capstone project</span>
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

export default function HeroAbout() {
  const [imageError, setImageError] = useState(false);

  return (
    <section
      id="about"
      className="flex flex-col md:flex-row gap-8 items-start justify-between pb-12 border-b border-zinc-100 dark:border-zinc-900"
    >
      {/* Profile photo */}
      <div className="relative group w-44 h-56 md:w-48 md:h-60 shrink-0 overflow-hidden rounded-xl border-2 border-zinc-300 dark:border-zinc-700 bg-zinc-100 dark:bg-zinc-900 shadow-md hover:shadow-2xl active:shadow-2xl transition-all duration-300 cursor-pointer">
        {imageError ? (
          <div
            role="img"
            aria-label="Ian Carlo G. Ventura — photo unavailable"
            className="absolute inset-0 flex items-center justify-center font-mono text-xs text-zinc-400"
          >
            [Ian Carlo Photo]
          </div>
        ) : (
          <Image
            src="/carlo.png"
            alt="Ian Carlo G. Ventura"
            fill
            sizes="(min-width: 768px) 192px, 176px"
            loading="eager"
            fetchPriority="high"
            className="object-cover group-hover:scale-105 group-active:scale-105 transition-transform duration-300"
            onError={() => setImageError(true)}
          />
        )}
      </div>

      {/* About content */}
      <div className="flex-1 space-y-4">
        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-zinc-100 dark:bg-zinc-900 text-xs font-mono text-zinc-600 dark:text-zinc-400 border border-zinc-200 dark:border-zinc-800">
          <Briefcase
            aria-hidden="true"
            className="h-3.5 w-3.5 shrink-0 text-zinc-900 dark:text-zinc-100"
          />
          Open to Full-Stack &amp; AI Roles
        </div>

        <h1 className="text-3xl font-bold font-mono tracking-tight">
          Ian Carlo G. Ventura
        </h1>

        <p className="text-sm leading-9 text-zinc-600 dark:text-zinc-400">
          I&apos;m a{" "}
          <Pill icon={<CodeXml className="h-3 w-3" />}>full-stack</Pill>{" "}
          developer. I build modern{" "}
          <Pill icon={<Monitor className="h-3 w-3" />}>web</Pill> &amp;{" "}
          <Pill icon={<Smartphone className="h-3 w-3" />}>mobile apps</Pill>,
          and these days I&apos;m all-in on <AiStack />{" "}
          <span className="font-semibold text-zinc-900 underline decoration-zinc-300 decoration-dashed underline-offset-4 dark:text-zinc-100 dark:decoration-zinc-600">
            generative AI
          </span>
          .
        </p>

        <p className="text-sm leading-9 text-zinc-600 dark:text-zinc-400">
          Right now I&apos;m building{" "}
          <Pill icon={<Rocket className="h-3 w-3" />}>
            <RotatingWord />
          </Pill>{" "}
          every day. I love turning{" "}
          <Pill icon={<PencilLine className="h-3 w-3" />}>rough ideas</Pill>{" "}
          into things people actually use.
        </p>

        <div className="flex items-center gap-x-3 overflow-x-auto whitespace-nowrap pt-2 font-mono text-[11px] text-zinc-500 [scrollbar-width:none] sm:gap-x-5 sm:text-xs [&::-webkit-scrollbar]:hidden">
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
        </div>

        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[10px] uppercase tracking-wider text-zinc-400">
          <span className="inline-flex items-center gap-1.5">
            <GraduationCap aria-hidden="true" className="h-3.5 w-3.5" />
            BS Information Technology · CCSF Pampanga
          </span>
          <span className="inline-flex items-center gap-1.5">
            <MapPin aria-hidden="true" className="h-3.5 w-3.5" />
            Philippines
          </span>
        </div>
      </div>
    </section>
  );
}
// components/ProjectsSection.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight, Code2, Globe, PanelRightOpen } from "lucide-react";
import SectionLabel from "./SectionLabel";
import { BrowserPreview, ProjectCard, StatusBadge, useMediaQuery } from "./ProjectCards";
import ProjectDrawer from "./ProjectDrawer";
import TechIcon from "./TechIcon";
import { getTech } from "@/data/tech-stack";
import { portfolioItems, type ProjectItem } from "@/data/projects";

interface ProjectsProps {
  onOpenAllProjects: () => void;
}

const ease = [0.22, 1, 0.36, 1] as const;

const featured = portfolioItems.find((p) => p.featured) ?? portfolioItems[0];
const secondary = portfolioItems.filter((p) => p !== featured && p.category !== "design").slice(0, 2);
const designs = portfolioItems.filter((p) => p.category === "design");

/** Large AutoService showcase: preview on one side, the pitch on the other. */
function FeaturedProject({ project, onOpen }: { project: ProjectItem; onOpen: () => void }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease }}
      className="preview-host group grid gap-5 rounded-2xl border border-zinc-200 bg-white p-3 shadow-sm transition-shadow duration-300 hover:shadow-lg hover:shadow-zinc-900/5 md:grid-cols-5 md:gap-6 md:p-4 dark:border-zinc-800 dark:bg-zinc-900/60 dark:hover:shadow-black/30"
    >
      {/* Clickable preview (a div, not a button, so the preview can hold its own controls);
          keyboard users use the "Details" button next to it */}
      <div onClick={onOpen} className="cursor-pointer text-left md:col-span-3">
        <BrowserPreview project={project} autoPlay className="aspect-[16/10]" />
      </div>

      <div className="flex flex-col justify-between gap-5 px-1 pb-1 md:col-span-2 md:py-2">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={project.status} />
            <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">{project.tag}</span>
          </div>
          <h3 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">{project.title}</h3>
          <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">{project.desc}</p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.stack.map((name) => (
              <span
                key={name}
                className="inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1 font-mono text-[10px] text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
              >
                <TechIcon item={getTech(name)} className="h-3 w-3" />
                {name}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <a
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-2 rounded-xl bg-zinc-900 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            {project.linkType === "repo" ? <Code2 className="h-3.5 w-3.5" /> : <Globe className="h-3.5 w-3.5" />}
            {project.linkType === "repo" ? "View code" : "Visit live"}
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={onOpen}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-zinc-900 transition hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-100 dark:hover:border-zinc-600"
          >
            <PanelRightOpen className="h-3.5 w-3.5" />
            Details
          </button>
        </div>
      </div>
    </motion.article>
  );
}

/** 3D carousel of design work: the center design faces front and auto-previews its page. */
function DesignCoverflow({ onOpen }: { onOpen: (p: ProjectItem) => void }) {
  const [active, setActive] = useState(0);
  const isMobile = useMediaQuery("(max-width: 639px)");
  const n = designs.length;
  const go = (dir: number) => setActive((i) => (i + dir + n) % n);
  const current = designs[active];

  // Shortest signed distance from the active card (wraps around)
  const offsetOf = (i: number) => {
    let d = i - active;
    if (d > n / 2) d -= n;
    if (d < -n / 2) d += n;
    return d;
  };

  const spread = isMobile ? 62 : 58; // % of card width
  const cardWidth = isMobile ? "78%" : "56%";

  return (
    <div className="space-y-4">
      <div className="flex items-baseline justify-between">
        <h3 className="font-mono text-[10px] uppercase tracking-widest text-zinc-400">
          Design work · {String(active + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </h3>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label="Previous design"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label="Next design"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-zinc-200 text-zinc-500 transition hover:border-zinc-400 hover:text-zinc-900 dark:border-zinc-800 dark:hover:border-zinc-600 dark:hover:text-zinc-100"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Stage */}
      <motion.div
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) > 50 && Math.abs(info.offset.x) > Math.abs(info.offset.y)) go(info.offset.x < 0 ? 1 : -1);
        }}
        className="relative touch-pan-y select-none"
        style={{ perspective: 1400, height: isMobile ? 240 : 360 }}
      >
        {designs.map((p, i) => {
          const d = offsetOf(i);
          const abs = Math.abs(d);
          const visible = abs <= 1 || (!isMobile && abs <= 2);
          return (
            <motion.div
              key={p.id}
              initial={false}
              animate={{
                x: `${d * spread}%`,
                rotateY: d === 0 ? 0 : d < 0 ? 38 : -38,
                scale: d === 0 ? 1 : abs === 1 ? 0.86 : 0.72,
                opacity: visible ? (abs === 2 ? 0.35 : 1) : 0,
              }}
              transition={{ type: "spring", stiffness: 220, damping: 28 }}
              style={{ width: cardWidth, zIndex: 10 - abs, left: "50%", marginLeft: `calc(${cardWidth} / -2)`, transformStyle: "preserve-3d" }}
              className={`absolute top-0 ${visible ? "" : "pointer-events-none"}`}
            >
              <button
                type="button"
                onClick={() => (d === 0 ? onOpen(p) : setActive(i))}
                aria-label={d === 0 ? `Open details for ${p.title}` : `Show ${p.title}`}
                tabIndex={visible ? 0 : -1}
                className={`block w-full cursor-pointer text-left transition-[filter] duration-300 ${d === 0 ? "" : "brightness-[0.92] hover:brightness-100"}`}
              >
                <BrowserPreview project={p} autoPlay={d === 0} autoOnTouch={false} className="aspect-[16/11]" />
              </button>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Caption for the center design */}
      <div className="flex flex-col items-center gap-3 text-center">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.25, ease }}
            className="space-y-1"
          >
            <p className="text-base font-bold tracking-tight text-zinc-900 dark:text-zinc-100">{current.title}</p>
            <p className="mx-auto max-w-md text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{current.desc}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex items-center gap-2">
          <a
            href={current.link}
            target="_blank"
            rel="noopener noreferrer"
            className="group/btn inline-flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-white transition hover:bg-zinc-700 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-300"
          >
            <Globe className="h-3.5 w-3.5" />
            Visit live
            <ArrowUpRight className="h-3 w-3 transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
          </a>
          <button
            type="button"
            onClick={() => onOpen(current)}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-zinc-200 px-3.5 py-2 font-mono text-[10px] uppercase tracking-wider text-zinc-900 transition hover:border-zinc-400 dark:border-zinc-800 dark:text-zinc-100 dark:hover:border-zinc-600"
          >
            <PanelRightOpen className="h-3.5 w-3.5" />
            Details
          </button>
        </div>

        {/* Dots */}
        <div className="flex items-center gap-1.5">
          {designs.map((p, i) => (
            <button
              key={p.id}
              type="button"
              onClick={() => setActive(i)}
              aria-label={`Show ${p.title}`}
              className="cursor-pointer p-1"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  i === active ? "w-5 bg-zinc-900 dark:bg-zinc-100" : "w-1.5 bg-zinc-300 dark:bg-zinc-700"
                }`}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ProjectsSection({ onOpenAllProjects }: ProjectsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const open = (p: ProjectItem) => setOpenIndex(portfolioItems.indexOf(p));

  return (
    <section id="projects" className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionLabel index="01">projects</SectionLabel>
        <button
          onClick={onOpenAllProjects}
          className="cursor-pointer font-mono text-xs uppercase tracking-wider text-zinc-500 transition hover:text-zinc-900 dark:hover:text-zinc-100"
        >
          all {portfolioItems.length} →
        </button>
      </div>

      <FeaturedProject project={featured} onOpen={() => open(featured)} />

      {designs.length > 0 && <DesignCoverflow onOpen={open} />}

      <div className="grid gap-5 md:grid-cols-2">
        {secondary.map((p) => (
          <ProjectCard key={p.id} project={p} onOpen={() => open(p)} />
        ))}
      </div>

      <ProjectDrawer
        projects={portfolioItems}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}


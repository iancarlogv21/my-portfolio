// components/Bento.tsx
// Compact tiles for the one-page bento layout. They reuse the same data as the
// full sections and modals, so everything stays in one place.
"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import SectionLabel from "./SectionLabel";
import TechIcon, { brandColor } from "./TechIcon";
import { NowBadge, typeIcons } from "./ExperienceModal";
import { services } from "./WhatIDo";
import { stack } from "./TechStack";
import { recommendations } from "./RecommendationsSection";
import { DesignCoverflow } from "./ProjectsSection";
import ProjectDrawer from "./ProjectDrawer";
import { getTech } from "@/data/tech-stack";
import { timeline } from "@/data/experience";
import { blogs } from "@/data/blogs";
import { portfolioItems } from "@/data/projects";
import { reveal, revealEase } from "@/lib/reveal";

const ease = [0.22, 1, 0.36, 1] as const;

/** Small mono link in a tile header, e.g. "all posts →". */
export function TileAction({ onClick, children }: { onClick: () => void; children: ReactNode }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="cursor-pointer whitespace-nowrap font-mono text-[10px] uppercase tracking-wider text-zinc-400 transition-colors hover:text-zinc-900 sm:text-[11px] dark:hover:text-zinc-100"
    >
      {children}
    </button>
  );
}

/** A bento tile: soft bordered panel with a `// label` header and an optional action. */
export function Tile({
  id,
  label,
  action,
  className = "",
  bodyClassName = "",
  children,
}: {
  id?: string;
  label: string;
  action?: ReactNode;
  className?: string;
  bodyClassName?: string;
  children: ReactNode;
}) {
  return (
    <motion.section id={id} {...reveal()} className={`flex min-w-0 flex-col ${className}`}>
      {/* Label first, then its rule draws across, then the content settles in */}
      <div className="relative mb-4 flex items-center justify-between gap-3 pb-3">
        <SectionLabel>{label}</SectionLabel>
        {action}
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: revealEase, delay: 0.15 }}
          className="absolute inset-x-0 bottom-0 h-px origin-left bg-zinc-100 dark:bg-zinc-800/70"
        />
      </div>
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8, ease: revealEase, delay: 0.2 }}
        className={`min-h-0 flex-1 ${bodyClassName}`}
      >
        {children}
      </motion.div>
    </motion.section>
  );
}

/* ---------- Design work ---------- */

/** The 3D design carousel, sized for a tile, with its own details panel. */
export function DesignTile({ className = "" }: { className?: string }) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  return (
    <Tile label="design work" className={`overflow-hidden ${className}`} bodyClassName="flex flex-col justify-center">
      <DesignCoverflow compact onOpen={(p) => setOpenIndex(portfolioItems.indexOf(p))} />
      <ProjectDrawer
        projects={portfolioItems}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </Tile>
  );
}

/* ---------- What I do ---------- */

/** Services as a tight list: one row each, tap to read the one-line description. */
export function ServicesTile({
  className = "",
  onOpenProjects,
}: {
  className?: string;
  onOpenProjects: (category: string) => void;
}) {
  const [open, setOpen] = useState<string>(services.find((s) => s.featured)?.id ?? services[0].id);
  return (
    <Tile label="what i do" className={className}>
      <ul className="-mx-1.5 space-y-0.5">
        {services.map((s) => {
          const Icon = s.icon;
          const isOpen = open === s.id;
          return (
            <li key={s.id}>
              <button
                type="button"
                onClick={() => setOpen(s.id)}
                aria-expanded={isOpen}
                className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-1.5 py-2 text-left transition-colors ${
                  isOpen ? "bg-zinc-100/80 dark:bg-zinc-800/60" : "hover:bg-zinc-50 dark:hover:bg-zinc-800/30"
                }`}
              >
                <span
                  className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                    isOpen
                      ? "border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900"
                      : "border-zinc-200 bg-white text-zinc-500 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
                  }`}
                >
                  <Icon aria-hidden="true" className="h-3.5 w-3.5" />
                </span>
                <span className="min-w-0 flex-1 truncate text-sm font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">
                  {s.title}
                </span>
                {s.featured && (
                  <span className="shrink-0 rounded-full border border-zinc-200 px-1.5 py-px font-mono text-[9px] uppercase tracking-wider text-zinc-500 dark:border-zinc-700">
                    focus
                  </span>
                )}
              </button>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-2 pb-2 pl-[52px] pr-1.5 pt-1">
                      <p className="text-xs leading-relaxed text-zinc-500 dark:text-zinc-400">{s.desc}</p>
                      <div className="flex flex-wrap items-center gap-1">
                        {s.tags.slice(0, 4).map((t) => (
                          <span key={t} className="rounded-md bg-zinc-100 px-1.5 py-0.5 font-mono text-[10px] text-zinc-500 dark:bg-zinc-800 dark:text-zinc-400">
                            {t}
                          </span>
                        ))}
                        {s.category && (
                          <button
                            type="button"
                            onClick={() => onOpenProjects(s.category!)}
                            className="ml-auto inline-flex cursor-pointer items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
                          >
                            work <ArrowRight className="h-3 w-3" />
                          </button>
                        )}
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </li>
          );
        })}
      </ul>
    </Tile>
  );
}

/* ---------- Experience ---------- */

const milestones = timeline.filter((t) => t.type !== "credential").slice(0, 4);

export function ExperienceTile({ className = "", onOpen }: { className?: string; onOpen: () => void }) {
  return (
    <Tile id="experience" label="experience" className={className} action={<TileAction onClick={onOpen}>history →</TileAction>}>
      <ol className="relative space-y-3 before:absolute before:bottom-2 before:left-[13px] before:top-2 before:w-px before:bg-zinc-200 dark:before:bg-zinc-800">
        {milestones.map((item) => {
          const Icon = typeIcons[item.type];
          return (
            <li key={item.id}>
              <button type="button" onClick={onOpen} className="group relative flex w-full cursor-pointer items-start gap-3 text-left">
                <span className="relative flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-zinc-200 bg-white text-zinc-500 transition-colors group-hover:border-zinc-900 group-hover:text-zinc-900 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400 dark:group-hover:border-zinc-100 dark:group-hover:text-zinc-100">
                  <Icon aria-hidden="true" className="h-3 w-3" />
                </span>
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-1.5">
                    <span className="truncate text-[13px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{item.title}</span>
                    {item.current && <NowBadge />}
                  </span>
                  <span className="flex justify-between gap-2 font-mono text-[10px] text-zinc-400">
                    <span className="truncate">{item.org}</span>
                    <span className="shrink-0">{item.year}</span>
                  </span>
                </span>
              </button>
            </li>
          );
        })}
      </ol>
    </Tile>
  );
}

/* ---------- Stack ---------- */

export function StackTile({ className = "", onOpen }: { className?: string; onOpen: () => void }) {
  return (
    <Tile id="tech-stack" label="stack" className={className} action={<TileAction onClick={onOpen}>all →</TileAction>}>
      <div className="flex flex-wrap gap-1.5">
        {stack.map(([label, name]) => {
          const item = getTech(name);
          return (
            <span
              key={label}
              style={{ "--brand": brandColor(item) } as CSSProperties}
              className="group inline-flex cursor-default items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-50 px-2 py-1.5 font-mono text-[11px] text-zinc-700 transition-all duration-200 hover:-translate-y-0.5 hover:border-[color:var(--brand)] hover:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-[color:var(--brand)] dark:hover:bg-zinc-800 dark:hover:text-zinc-100"
            >
              <span className="grayscale transition group-hover:grayscale-0">
                <TechIcon item={item} className="h-3 w-3" />
              </span>
              {label}
            </span>
          );
        })}
      </div>
    </Tile>
  );
}

/* ---------- Recommendations ---------- */

/** One quote at a time, changing on its own; tap to see the next. */
export function QuoteTile({ className = "", onOpen }: { className?: string; onOpen: () => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = recommendations.length;
  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), 7000);
    return () => clearInterval(id);
  }, [paused, n]);
  const rec = recommendations[i];

  return (
    <Tile id="recommendations" label="kind words" className={className} action={<TileAction onClick={onOpen}>all →</TileAction>}>
      <button
        type="button"
        onClick={() => setI((x) => (x + 1) % n)}
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        aria-label="Next recommendation"
        className="flex h-full w-full cursor-pointer flex-col justify-between gap-4 text-left"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            className="space-y-4"
          >
            <p className="font-serif text-[16px] leading-relaxed text-zinc-700 dark:text-zinc-300">
              &ldquo;{rec.text}&rdquo;
            </p>
            <div className="flex items-center gap-2.5">
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-zinc-200 bg-zinc-100 font-mono text-[10px] font-bold text-zinc-900 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-100">
                {rec.initials}
              </span>
              <span>
                <span className="block text-xs font-bold text-zinc-900 dark:text-zinc-100">{rec.name}</span>
                <span className="block font-mono text-[10px] text-zinc-400">{rec.role}</span>
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
        <span className="font-mono text-[10px] tabular-nums text-zinc-400">
          {String(i + 1).padStart(2, "0")} / {String(n).padStart(2, "0")}
        </span>
      </button>
    </Tile>
  );
}

/* ---------- Blog ---------- */

export function BlogTile({ className = "", onOpen }: { className?: string; onOpen: () => void }) {
  return (
    <Tile id="blogs" label="blog" className={className} action={<TileAction onClick={onOpen}>all posts →</TileAction>}>
      {/* On wide screens the posts spread out to match the GitHub tile beside it (no empty space below) */}
      <ul className="-mx-2 divide-y divide-zinc-100 lg:flex lg:h-full lg:flex-col dark:divide-zinc-800/70">
        {blogs.slice(0, 4).map((post) => (
          <li key={post.slug} className="lg:flex lg:flex-1">
            <button
              type="button"
              onClick={onOpen}
              className="group flex w-full cursor-pointer items-start justify-between gap-3 rounded-lg px-2 py-3 text-left lg:items-center transition-colors hover:bg-zinc-50 dark:hover:bg-zinc-800/30"
            >
              <span className="min-w-0 space-y-0.5">
                <span className="block truncate text-[13px] font-semibold tracking-tight text-zinc-900 dark:text-zinc-100">{post.title}</span>
                <span className="line-clamp-1 block text-xs text-zinc-500 dark:text-zinc-400">{post.snippet}</span>
              </span>
              <span className="shrink-0 pt-0.5 font-mono text-[10px] text-zinc-400">{post.date}</span>
            </button>
          </li>
        ))}
      </ul>
    </Tile>
  );
}

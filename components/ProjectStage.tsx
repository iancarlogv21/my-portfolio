// components/ProjectStage.tsx
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import type { ProjectItem } from "@/data/projects";
import { FeaturedProject } from "./ProjectsSection";

const ease = [0.22, 1, 0.36, 1] as const;

/**
 * One stage for the big showcases: tabs on top, and only the chosen project's
 * showcase is on the page. Everything else stays unloaded until picked, so the
 * page holds one set of moving screens instead of five.
 */
export default function ProjectStage({
  projects,
  onOpen,
}: {
  projects: ProjectItem[];
  onOpen: (p: ProjectItem) => void;
}) {
  const [pick, setPick] = useState(0);
  const n = projects.length;
  // A filter change can leave fewer projects than the last pick
  const active = Math.min(pick, n - 1);
  const current = projects[active];
  if (!current) return null;

  const go = (dir: number) => setPick((active + dir + n) % n);

  return (
    <section aria-label="Featured projects" className="space-y-4">
      {/* Tabs: icon + name; scroll sideways on phones */}
      <div
        role="tablist"
        aria-label="Choose a project"
        className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {projects.map((p, i) => {
          const on = i === active;
          return (
            <button
              key={p.id}
              type="button"
              role="tab"
              aria-selected={on}
              onClick={() => setPick(i)}
              className={`relative flex shrink-0 cursor-pointer items-center gap-2 rounded-xl py-1.5 pl-1.5 pr-3 text-sm font-semibold transition-colors ${
                on
                  ? "text-zinc-900 dark:text-zinc-100"
                  : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
              }`}
            >
              {on && (
                <motion.span
                  layoutId="stage-tab"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 rounded-xl border border-zinc-200 bg-white shadow-sm dark:border-zinc-700 dark:bg-zinc-900"
                />
              )}
              {p.icon ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={p.icon}
                  alt=""
                  width={28}
                  height={28}
                  className={`relative h-7 w-7 rounded-lg ring-1 ring-black/5 transition-[filter,opacity] duration-300 ${on ? "" : "opacity-70 grayscale"}`}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className={`relative flex h-7 w-7 items-center justify-center rounded-lg bg-zinc-900 font-mono text-xs text-white transition-opacity dark:bg-zinc-100 dark:text-zinc-900 ${on ? "" : "opacity-60"}`}
                >
                  {p.title.charAt(0)}
                </span>
              )}
              <span className="relative">{p.title}</span>
            </button>
          );
        })}
      </div>

      {/* The stage: one showcase at a time; swipe sideways on touch screens */}
      <motion.div
        onPanEnd={(_, info) => {
          if (Math.abs(info.offset.x) < 50 || Math.abs(info.offset.x) < Math.abs(info.offset.y)) return;
          go(info.offset.x < 0 ? 1 : -1);
        }}
        className="touch-pan-y"
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            role="tabpanel"
            aria-label={current.title}
          >
            <FeaturedProject project={current} onOpen={() => onOpen(current)} reveal={false} />
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </section>
  );
}

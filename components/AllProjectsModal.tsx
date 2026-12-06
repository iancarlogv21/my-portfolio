// components/AllProjectsModal.tsx
"use client";

import React, { useMemo, useState } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { portfolioItems, projectCategories } from "@/data/projects";
import MobileHeader from "@/components/MobileHeader";
import { ProjectCard } from "@/components/ProjectCards";
import ProjectDrawer from "@/components/ProjectDrawer";
import { FeaturedProject } from "@/components/ProjectsSection";

interface AllProjectsModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  initialCategory?: string;
  onOpenMobileMenu?: () => void;
  onNavigate?: (sectionId: string) => void;
}

export default function AllProjectsModal({
  isOpen,
  initialCategory = "all",
  onOpenMobileMenu,
  onNavigate,
}: AllProjectsModalProps) {
  const [activeTab, setActiveTab] = useState<string>(initialCategory);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const filteredItems = useMemo(
    () =>
      activeTab === "all"
        ? portfolioItems
        : portfolioItems.filter((item) => item.category === activeTab),
    [activeTab]
  );

  // The highlighted project gets a large showcase above the grid
  // Featured and showcase projects get the large layout; the rest go in the grid
  const showcaseItems = filteredItems.filter((item) => item.featured || item.showcase);
  const gridItems = filteredItems.filter((item) => !showcaseItems.includes(item));

  if (!isOpen) return null;

  return (
    <MotionConfig reducedMotion="user">
    <div className="fixed inset-y-0 right-0 left-0 md:left-64 h-screen overflow-hidden z-[99999] bg-white dark:bg-zinc-950 flex flex-col animate-in fade-in duration-200">

      {/* Persistent Global Mobile Header */}
      {onOpenMobileMenu && onNavigate && (
        <div className="md:hidden shrink-0">
          <MobileHeader
            onOpenMobileMenu={onOpenMobileMenu}
            onNavigate={onNavigate}
          />
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-6 md:p-12 pb-24">
        <div className="max-w-5xl mx-auto space-y-8">

          {/* Page Title */}
          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider">
              Archive · tap a project for details
            </span>
            <h2 className="text-xl font-mono font-bold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              Projects <span className="text-xs text-zinc-400 font-normal">[{portfolioItems.length}]</span>
            </h2>
          </div>

          {/* Filter chips */}
          <div className="-mx-1 flex gap-1.5 overflow-x-auto px-1 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {projectCategories.map((tab) => {
              const count =
                tab.id === "all"
                  ? portfolioItems.length
                  : portfolioItems.filter((i) => i.category === tab.id).length;
              const active = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                    active
                      ? "text-white dark:text-zinc-900"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="projects-chip"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  <span className="relative">
                    {tab.label} <span className="opacity-50">{count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Bento grid */}
          {filteredItems.length === 0 ? (
            <div className="py-16 text-center text-xs font-mono text-zinc-400 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
              No items found in this category yet.
            </div>
          ) : (
            <div className="space-y-8">
            {/* Highlighted projects (AutoService, Pawi): large showcases, same design as the homepage */}
            {showcaseItems.map((item) => (
              // Off-screen showcases are skipped by the browser (no paint, no layers) until you scroll near them.
              // The padding leaves room for the hover shadow, which content-visibility would otherwise clip.
              <div key={item.id} className="-m-4 p-4 [contain-intrinsic-size:auto_760px] [content-visibility:auto]">
                <FeaturedProject
                  project={item}
                  onOpen={() => setOpenIndex(filteredItems.indexOf(item))}
                />
              </div>
            ))}

            <motion.div layout className="grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
              <AnimatePresence mode="popLayout" initial={false}>
                {gridItems.map((item, i) => {
                  return (
                    <motion.div
                      key={item.id}
                      layout
                      // Rise in as each row scrolls into view, a beat apart per column
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0, transition: { duration: 0.7, delay: (i % 3) * 0.08, ease: [0.16, 1, 0.3, 1] } }}
                      viewport={{ once: true, amount: 0.15 }}
                      exit={{ opacity: 0, scale: 0.96 }}
                      transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <ProjectCard
                        project={item}
                        onOpen={() => setOpenIndex(filteredItems.indexOf(item))}
                      />
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </motion.div>
            </div>
          )}

        </div>
      </div>

      {/* Detail panel browses the projects in the current filter */}
      <ProjectDrawer
        projects={filteredItems}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </div>
    </MotionConfig>
  );
}

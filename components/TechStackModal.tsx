// components/TechStackModal.tsx
"use client";

import React, { useEffect, useMemo, useRef, useState, type CSSProperties } from "react";
import { AnimatePresence, MotionConfig, motion } from "framer-motion";
import { Search, X } from "lucide-react";
import MobileHeader from "@/components/MobileHeader";
import TechIcon, { brandColor } from "@/components/TechIcon";
import { techCategories } from "@/data/tech-stack";
import { playSound } from "@/utils/sound";
import PageBackdrop from "./PageBackdrop";

interface TechModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenMobileMenu?: () => void;
  onNavigate?: (sectionId: string) => void;
}

const totalTools = techCategories.reduce((n, c) => n + c.items.length, 0);

export default function TechStackModal({
  isOpen,
  onOpenMobileMenu,
  onNavigate
}: TechModalProps) {
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<string>("All");
  const searchRef = useRef<HTMLInputElement>(null);

  // Press "/" to jump to search
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "/" && document.activeElement !== searchRef.current) {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return techCategories
      .filter((c) => active === "All" || c.name === active)
      .map((c) => ({
        ...c,
        items: q ? c.items.filter((i) => i.name.toLowerCase().includes(q)) : c.items,
      }))
      .filter((c) => c.items.length > 0);
  }, [query, active]);

  const shownCount = visible.reduce((n, c) => n + c.items.length, 0);

  if (!isOpen) return null;

  const chips = [{ name: "All", count: totalTools }, ...techCategories.map((c) => ({ name: c.name, count: c.items.length }))];

  return (
    <MotionConfig reducedMotion="user">
    <div className="fixed inset-y-0 right-0 left-0 md:left-64 h-screen overflow-hidden z-[99999] bg-white dark:bg-zinc-950 flex flex-col animate-in fade-in duration-200">
      <PageBackdrop />

      {/* Mobile Global Header inside Modal */}
      {onOpenMobileMenu && onNavigate && (
        <div className="md:hidden">
          <MobileHeader
            onOpenMobileMenu={onOpenMobileMenu}
            onNavigate={onNavigate}
          />
        </div>
      )}

      <div className="flex-1 overflow-y-auto p-6 md:p-12 pb-24 pt-4 md:pt-6">
        <div className="max-w-5xl mx-auto space-y-8">

          {/* Header */}
          <div className="flex flex-col gap-4 border-b border-zinc-200 pb-6 sm:flex-row sm:items-end sm:justify-between dark:border-zinc-800">
            <div>
              <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider dark:text-zinc-400">
                Archive · {totalTools} tools
              </span>
              <h2 className="text-lg font-mono font-bold text-zinc-900 dark:text-zinc-100">All Technical & Design Stack</h2>
            </div>

            {/* Search */}
            <label className="relative flex w-full items-center sm:w-64">
              <Search aria-hidden="true" className="pointer-events-none absolute left-3 h-3.5 w-3.5 text-zinc-500 dark:text-zinc-400" />
              <input
                ref={searchRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search tools…"
                aria-label="Search tools"
                className="w-full rounded-xl border border-zinc-200 bg-zinc-50 py-2 pl-9 pr-9 font-mono text-base text-zinc-900 outline-none transition placeholder:text-zinc-400 sm:text-xs focus:border-zinc-400 focus:bg-white dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:focus:border-zinc-600 dark:focus:bg-zinc-900"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="absolute right-2.5 cursor-pointer rounded p-0.5 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 dark:text-zinc-400"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              ) : (
                <kbd className="pointer-events-none absolute right-3 hidden rounded border border-zinc-200 px-1.5 font-mono text-[10px] text-zinc-500 sm:block dark:border-zinc-700 dark:text-zinc-400">
                  /
                </kbd>
              )}
            </label>
          </div>

          {/* Category filter chips */}
          {/* Phones: one row you can swipe; wider screens: chips wrap onto a second line so none is cut off */}
          <div className="-mx-1 flex gap-2 overflow-x-auto px-1 pb-1 [scrollbar-width:none] sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden">
            {chips.map((chip) => {
              const isActive = active === chip.name;
              return (
                <button
                  key={chip.name}
                  type="button"
                  onClick={(e) => {
                    setActive(chip.name);
                    e.currentTarget.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "nearest" });
                  }}
                  className={`relative shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 font-mono text-[11px] transition-colors ${
                    isActive
                      ? "text-white dark:text-zinc-900"
                      : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="stack-chip"
                      transition={{ type: "spring", stiffness: 400, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-zinc-900 dark:bg-zinc-100"
                    />
                  )}
                  <span className="relative">
                    {chip.name} <span className="opacity-50">{chip.count}</span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Categories */}
          <div className="space-y-10">
            <AnimatePresence mode="popLayout" initial={false}>
              {visible.map((cat) => (
                <motion.div
                  key={cat.name}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <h3 className="text-[11px] font-mono uppercase tracking-widest text-zinc-500 dark:text-zinc-400">{cat.name}</h3>
                    <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                    <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                      {String(cat.items.length).padStart(2, "0")}
                    </span>
                  </div>

                  <motion.div layout className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
                    <AnimatePresence mode="popLayout" initial={false}>
                      {cat.items.map((item, i) => (
                        <motion.button
                          key={item.name}
                          layout
                          type="button"
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1, transition: { delay: i * 0.02 } }}
                          exit={{ opacity: 0, scale: 0.9 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={() => playSound("click")}
                          style={{ "--brand": brandColor(item) } as CSSProperties}
                          className="group relative flex cursor-pointer items-center gap-3 overflow-hidden rounded-xl border border-zinc-200 bg-white p-3 text-left shadow-sm transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-[color:var(--brand)] hover:shadow-[0_10px_30px_-14px_var(--brand)] dark:border-zinc-800 dark:bg-zinc-900"
                        >
                          {/* Brand-tinted glow */}
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute -left-6 -top-6 h-20 w-20 rounded-full bg-[var(--brand)] opacity-0 blur-2xl transition-opacity duration-300 group-hover:opacity-15"
                          />
                          <span className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-zinc-50 ring-1 ring-zinc-200 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110 dark:bg-zinc-800 dark:ring-zinc-700">
                            <TechIcon item={item} className="h-[18px] w-[18px]" />
                          </span>
                          <span className="relative font-mono text-xs leading-tight text-zinc-700 dark:text-zinc-300">
                            {item.name}
                          </span>
                        </motion.button>
                      ))}
                    </AnimatePresence>
                  </motion.div>
                </motion.div>
              ))}
            </AnimatePresence>

            {shownCount === 0 && (
              <p className="py-12 text-center font-mono text-xs text-zinc-500 dark:text-zinc-400">
                No tools match &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>

        </div>
      </div>

    </div>
    </MotionConfig>
  );
}

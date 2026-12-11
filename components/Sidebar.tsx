// components/Sidebar.tsx
"use client";

import React, { useState, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { 
  Sun, 
  Moon, 
  Monitor,
  ArrowRight,
  Volume2,
  VolumeX,
  Mail
} from "lucide-react";
import { motion } from "framer-motion";
import Link from "next/link";
import { playSound, playSoundToggle } from "@/utils/sound";
import CommunityChat from "./CommunityChat";

export type ThemeMode = "system" | "light" | "dark";

interface SidebarProps {
  isDarkMode: boolean;
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  onNavigate: (sectionId: string) => void;
  activeSection?: string;
  /** Phones: the full-screen menu is showing (its items fade in one after another) */
  menuOpen?: boolean;
}

export default function Sidebar({
  isDarkMode,
  themeMode,
  setThemeMode,
  onNavigate,
  activeSection,
  menuOpen = false,
}: SidebarProps) {
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const [isMuted, setIsMuted] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return localStorage.getItem('portfolio_muted') === 'true';
    } catch {
      return false; // storage blocked: sound stays on, nothing is remembered
    }
  });

  const [isTransitioning, setIsTransitioning] = useState(false);

  // Coordinate-driven circular ripple view transition
  const transitionTheme = (mode: ThemeMode, event?: React.MouseEvent<HTMLButtonElement>) => {
    if (isTransitioning || mode === themeMode) return;
    const newDark =
      mode === "system" ? window.matchMedia("(prefers-color-scheme: dark)").matches : mode === "dark";

    // Colors don't change (e.g. picking System while already matching): no animation needed
    if (newDark === isDarkMode) {
      setThemeMode(mode);
      return;
    }

    const doc = document as Document & {
      startViewTransition?: (callback: () => void) => { ready: Promise<void>; finished: Promise<void> };
    };

    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setThemeMode(mode);
      return;
    }

    setIsTransitioning(true);

    const rect = event?.currentTarget.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
    const y = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;

    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const root = document.documentElement;
    // No per-element color transitions while the circle sweeps (hundreds of them made it stutter)
    root.classList.add("theme-switching");
    const finish = () => {
      root.classList.remove("theme-switching");
      setIsTransitioning(false);
    };

    try {
      const transition = doc.startViewTransition?.(() => {
        // Flip the colors right now, inside the callback, so the "after" snapshot is already
        // the new theme (React state alone updates a moment later and caused a flash/jump).
        root.classList.toggle("dark", newDark);
        flushSync(() => setThemeMode(mode));
      }) as { ready: Promise<void>; finished?: Promise<void> } | undefined;

      transition?.ready
        ?.then(() => {
          root.animate(
            {
              clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${endRadius}px at ${x}px ${y}px)`],
            },
            {
              duration: 850,
              easing: "cubic-bezier(0.33, 1, 0.68, 1)",
              pseudoElement: "::view-transition-new(root)",
            }
          );
        })
        .catch(() => {});

      if (transition?.finished) transition.finished.then(finish, finish);
      else setTimeout(finish, 700);
    } catch {
      root.classList.toggle("dark", newDark);
      setThemeMode(mode);
      finish();
    }
  };

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    try {
      localStorage.setItem('portfolio_muted', String(nextMuted));
    } catch {}
    playSoundToggle(!nextMuted);
  };

  // One list: every item opens its own page (the home page is the name/logo at the top)
  const navItems = [
    // href: each item is a real link to its own page, so search engines can list them under the site
    { label: "Projects", id: "projects", href: "/projects" },
    { label: "Experience", id: "experience", href: "/experience" },
    { label: "Stack", id: "tech-stack", href: "/stack" },
    { label: "Certifications", id: "certifications", href: "/certifications" },
    { label: "Recommendations", id: "recommendations", href: "/recommendations" },
    { label: "Blogs", id: "blogs", href: "/blog" },
  ];

  const reveal = (i: number, extra = "") => ({
    className: `${extra} transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:transition-none ${
      menuOpen ? "" : "max-md:translate-y-2 max-md:opacity-0"
    }`,
    style: { transitionDelay: menuOpen ? `${80 + i * 40}ms` : "0ms" },
  });

  return (
    <aside className="menu-type w-full md:w-64 md:border-r border-zinc-200 dark:border-zinc-800 px-6 pt-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] md:p-5 flex flex-col justify-between h-full md:h-screen md:sticky top-0 bg-white dark:bg-zinc-950 select-none z-50 overflow-y-auto">
      <div className="space-y-8">

        {/* Name: the home link */}
        <button
          type="button"
          onClick={() => onNavigate("about")}
          aria-label="Home"
          className="group -mx-2.5 -mt-1.5 hidden w-[calc(100%+1.25rem)] md:flex cursor-pointer items-center rounded-xl px-2.5 py-1.5 text-left transition-colors hover:bg-zinc-100/70 dark:hover:bg-zinc-900/70"
        >
          <span className="min-w-0">
            <span className="block truncate font-mono text-[13px] font-semibold text-zinc-900 dark:text-zinc-100">
              Ian Carlo G. Ventura
            </span>
            <span className="block font-mono text-[10px] text-zinc-500 dark:text-zinc-400">Full-Stack Web Developer</span>
          </span>
        </button>

        {/* Navigation: the open page gets a sliding highlight and an arrow */}
        <nav className="font-mono text-[0.94em] md:text-xs">
          {/* Section heading, not a button: lines up with the name and trails off in a hairline */}
          <p aria-hidden="true" className="mb-3 flex items-center gap-3 px-3 text-[0.65em] uppercase tracking-[0.2em] text-zinc-500 md:mb-2 md:px-0 md:text-[9px] dark:text-zinc-600">
            Explore
            <span className="hidden h-px flex-1 bg-zinc-200 md:block dark:bg-zinc-800/70" />
          </p>
          <ul className="space-y-1 md:space-y-0.5">
            {navItems.map((item, i) => {
              const isActive = activeSection === item.id;
              return (
                <li key={item.id} {...reveal(i)}>
                  <Link
                    href={item.href}
                    scroll={false}
                    onClick={(e) => {
                      // Ctrl/Cmd/middle click still opens the page in a new tab
                      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
                      e.preventDefault();
                      playSound("click");
                      onNavigate(item.id);
                    }}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-3 transition-colors duration-200 active:bg-zinc-100 md:rounded-lg md:px-2.5 md:py-2 md:active:bg-transparent dark:active:bg-zinc-900 ${
                      isActive
                        ? "text-zinc-900 dark:text-zinc-100"
                        : "text-zinc-500 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="sidebar-active"
                        transition={{ type: "spring", stiffness: 420, damping: 34 }}
                        className="absolute inset-0 rounded-lg bg-zinc-100 dark:bg-zinc-900"
                      />
                    )}
                    <span className={`relative transition-transform duration-200 ${isActive ? "font-semibold" : "group-hover:translate-x-0.5"}`}>
                      {item.label}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={`relative h-[0.9em] w-[0.9em] transition-all duration-200 md:h-3 md:w-3 ${
                        isActive ? "opacity-100" : "-translate-x-1 opacity-0"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Live viewers + community chat (hidden until Supabase is configured) */}
      <div {...reveal(navItems.length, "mt-auto")}>
        <div className="pb-4 pt-6 max-md:px-2 max-md:pb-6">
          <CommunityChat />
        </div>
      </div>

      {/* Footer Controls */}
      <div {...reveal(navItems.length + 1)}>
      <div className="space-y-4 md:pt-4 md:border-t border-zinc-200 dark:border-zinc-800">
        <div className="flex items-center justify-between max-md:justify-start max-md:gap-2">
          {/* Theme Pill Toggle */}
          <div className="flex items-center p-1 rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 gap-0.5">
            <button
              onClick={(e) => transitionTheme("system", e)}
              aria-pressed={mounted && themeMode === "system"}
              className={`p-2 md:p-1.5 rounded-full transition-all duration-200 ease-out cursor-pointer ${
                mounted && themeMode === "system"
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs" 
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
              title="System Theme (follows your device)"
            >
              <Monitor className="h-[0.95em] w-[0.95em] md:h-3.5 md:w-3.5" />
            </button>
            <button
              onClick={(e) => transitionTheme("light", e)}
              aria-pressed={mounted && themeMode === "light"}
              className={`p-2 md:p-1.5 rounded-full transition-all duration-200 ease-out cursor-pointer ${
                mounted && themeMode === "light" 
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs" 
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
              title="Light Mode"
            >
              <Sun className="h-[0.95em] w-[0.95em] md:h-3.5 md:w-3.5" />
            </button>
            <button
              onClick={(e) => transitionTheme("dark", e)}
              aria-pressed={mounted && themeMode === "dark"}
              className={`p-2 md:p-1.5 rounded-full transition-all duration-200 ease-out cursor-pointer ${
                mounted && themeMode === "dark" 
                  ? "bg-white dark:bg-zinc-800 text-zinc-900 dark:text-zinc-100 shadow-xs" 
                  : "text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
              }`}
              title="Dark Mode"
            >
              <Moon className="h-[0.95em] w-[0.95em] md:h-3.5 md:w-3.5" />
            </button>
          </div>

          {/* Circular Mute/Unmute Button */}
          <button
            onClick={handleToggleMute}
            data-sound-silent
            className="w-10 h-10 md:w-9 md:h-9 flex items-center justify-center rounded-full border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 hover:border-zinc-400 dark:hover:border-zinc-600 active:scale-95 transition-all duration-200 ease-out cursor-pointer"
            title={mounted && isMuted ? "Unmute Sounds" : "Mute Sounds"}
          >
            {/* Saved mute state is only known in the browser: wait for mount to avoid a hydration mismatch */}
            {mounted && isMuted ? <VolumeX className="h-4 w-4 text-zinc-900 dark:text-zinc-100" /> : <Volume2 className="h-4 w-4" />}
          </button>
        </div>

        {/* Contact Info */}
        <div className="space-y-1.5 text-[0.78em] md:text-[10px] font-mono text-zinc-500 leading-relaxed">
          <p className="text-balance">For work, collabs & everything else, reach me at</p>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=iancarlogv21@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-zinc-900 dark:text-zinc-100 font-semibold hover:font-bold hover:text-black dark:hover:text-white transition-all duration-200 cursor-pointer"
          >
            <Mail className="h-[1.1em] w-[1.1em] md:h-3.5 md:w-3.5" />
            <span className="break-all">iancarlogv21@gmail.com</span>
          </a>
        </div>
      </div>
      </div>
    </aside>
  );
}
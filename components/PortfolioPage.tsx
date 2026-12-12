/* eslint-disable @typescript-eslint/no-explicit-any */
// components/PortfolioPage.tsx
// The whole portfolio. The home page and the section pages (/projects, /stack, ...) all render it;
// a section page just starts with that section's panel open.
"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import type { ThemeMode } from "@/components/Sidebar";
import Sidebar from "@/components/Sidebar";
import MenuToggleIcon from "@/components/MenuToggleIcon";
import MobileHeader from "@/components/MobileHeader";
import HeroAbout from "@/components/HeroAbout";
import { CommunityProvider } from "@/components/CommunityChat";
import ProjectsSection from "@/components/ProjectsSection";
import GithubSection from "@/components/GithubSection";

/* Full-Screen Modals with Dynamic Imports */
import ExperienceModal from "@/components/ExperienceModal";
import dynamic from "next/dynamic";

const CertificationsModal = dynamic(() => import("@/components/CertificationsModal"), { ssr: false });
const AllProjectsModal = dynamic(() => import("@/components/AllProjectsModal"), { ssr: false });
// Loaded only when needed, so the first visit downloads less JavaScript
const BlogsModal = dynamic(() => import("@/components/BlogsModal"), { ssr: false });
const RecommendationsModal = dynamic(() => import("@/components/RecommendationsModal"), { ssr: false });
const TechStackModal = dynamic(() => import("@/components/TechStackModal"), { ssr: false });
const AskAI = dynamic(() => import("@/components/AskAI"), { ssr: false });


import { playHover, playPress, playRelease, playSound, preloadSounds } from "@/utils/sound";
import MomentsSection from "@/components/MomentsSection";
import { FeaturedCert } from "@/components/CertCards";
import { totalCerts } from "@/data/certifications";
import { BlogTile, ExperienceTile, QuoteTile, ServicesTile, StackTile, Tile, TileAction } from "@/components/Bento";
import Spotlight from "@/components/Spotlight";
import { motion } from "framer-motion";
import { reveal } from "@/lib/reveal";

/* Safe Component Casts to completely bypass external prop type restrictions */
const SafeProjectsSection = ProjectsSection as any;
const SafeGithubSection = GithubSection as any;
const SafeAllProjectsModal = AllProjectsModal as any;
const SafeCertificationsModal = CertificationsModal as any;
const SafeBlogsModal = BlogsModal as any;
const SafeExperienceModal = ExperienceModal as any;
const SafeRecommendationsModal = RecommendationsModal as any;
const SafeTechStackModal = TechStackModal as any;

/** The address each full-screen panel lives at, so it can be found in search and shared. */
export const SECTION_PATHS = {
  projects: "/projects",
  experience: "/experience",
  "tech-stack": "/stack",
  certifications: "/certifications",
  recommendations: "/recommendations",
  blogs: "/blog",
} as const;
export type PanelSection = keyof typeof SECTION_PATHS;

export default function PortfolioPage({ initialSection }: { initialSection?: PanelSection } = {}) {
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [, setActiveSection] = useState("about");
  
  // Theme: "system" (default) follows the device's light/dark setting live;
  // "light" / "dark" are explicit choices from the sidebar and are remembered.
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "system";
    // Storage can be blocked (strict privacy settings, embedded views); fall back to the device setting
    let saved: string | null = null;
    try {
      saved = localStorage.getItem("theme_mode");
    } catch {}
    return saved === "light" || saved === "dark" ? saved : "system";
  });

  const systemDark = useSyncExternalStore(
    (onChange) => {
      const mql = window.matchMedia("(prefers-color-scheme: dark)");
      mql.addEventListener("change", onChange);
      return () => mql.removeEventListener("change", onChange);
    },
    () => window.matchMedia("(prefers-color-scheme: dark)").matches,
    () => false
  );

  const isDarkMode = themeMode === "system" ? systemDark : themeMode === "dark";
  
  const [isCertModalOpen, setIsCertModalOpen] = useState(initialSection === "certifications");
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(initialSection === "projects");
  const [projectModalTab, setProjectModalTab] = useState<string>("all");
  const [isTechModalOpen, setIsTechModalOpen] = useState(initialSection === "tech-stack");
  
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(initialSection === "blogs");
  const [isExpModalOpen, setIsExpModalOpen] = useState(initialSection === "experience");
  const [isRecModalOpen, setIsRecModalOpen] = useState(initialSection === "recommendations");

  const isAnyModalOpen = 
  
    isAllProjectsOpen || 
    isTechModalOpen || 
    isCertModalOpen || 
    isBlogModalOpen || 
    isExpModalOpen || 
    isRecModalOpen;

  // Keep the address bar in step with the open panel (/projects, /stack, ...; "/" when none is open),
  // so a panel can be shared or bookmarked. Replaces the entry, so Back still leaves the site as before.
  const openPath = isAllProjectsOpen
    ? SECTION_PATHS.projects
    : isExpModalOpen
      ? SECTION_PATHS.experience
      : isTechModalOpen
        ? SECTION_PATHS["tech-stack"]
        : isCertModalOpen
          ? SECTION_PATHS.certifications
          : isRecModalOpen
            ? SECTION_PATHS.recommendations
            : isBlogModalOpen
              ? SECTION_PATHS.blogs
              : "/";
  useEffect(() => {
    if (window.location.pathname !== openPath) window.history.replaceState(null, "", openPath + window.location.hash);
  }, [openPath]);

  useEffect(() => {
    if (isAnyModalOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isAnyModalOpen]);

  useEffect(() => {
    const sectionIds = [
      "about", "blogs", "projects", "experience", 
      "tech-stack", "certifications", "recommendations", "github", "gallery"
    ];

    const observers: IntersectionObserver[] = [];

    sectionIds.forEach((id) => {
      const element = document.getElementById(id);
      if (!element) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection((prev) => (prev !== id ? id : prev));
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(element);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  // Click sounds for interactive elements. Mouse: "press" on the way down and "release"
  // on the way up, like a real button. Touch/keyboard: both together on click, so
  // scrolling with a finger stays silent.
  useEffect(() => {
    preloadSounds();

    const CLICKABLE = 'button, a, [role="button"], .group, img, [class*="cursor-pointer"]';
    const isClickable = (target: EventTarget | null) => {
      const node = target as Node | null;
      const element = node?.nodeType === 3 ? node.parentElement : (node as Element | null);
      // The sound on/off button plays its own chime
      if (element?.closest?.("[data-sound-silent]")) return false;
      return Boolean(element?.closest?.(CLICKABLE));
    };

    let lastMousePress = 0;
    let pressed = false;
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !isClickable(e.target)) return;
      lastMousePress = Date.now();
      pressed = true;
      playPress();
    };
    const onPointerUp = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !pressed) return;
      pressed = false;
      playRelease();
    };
    const onClick = (e: MouseEvent) => {
      if (Date.now() - lastMousePress < 800) return; // already played on press
      if (isClickable(e.target)) playSound("click");
    };

    // Hover tick: once per button or link as the mouse enters it (never on phones)
    const HOVERABLE = 'button:not(:disabled), a[href], [role="button"], [role="tab"], summary';
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
    const onPointerOver = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || !finePointer.matches) return;
      const el = (e.target as Element | null)?.closest?.(HOVERABLE);
      if (!el || el.closest("[data-sound-silent]")) return;
      const from = e.relatedTarget as Node | null;
      if (from && el.contains(from)) return; // moving inside the same button
      playHover();
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("pointerup", onPointerUp);
    document.addEventListener("click", onClick);
    document.addEventListener("pointerover", onPointerOver);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("pointerup", onPointerUp);
      document.removeEventListener("click", onClick);
      document.removeEventListener("pointerover", onPointerOver);
    };
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    try {
      localStorage.setItem("theme_mode", themeMode);
      localStorage.removeItem("theme"); // old key: saved light/dark even without a choice
    } catch {}
  }, [themeMode]);

  // Tab title follows the open panel, worded like each page's own title (Google can read titles set here)
  useEffect(() => {
    const SITE = "Ian Carlo G. Ventura";
    let sectionTitle = `${SITE} — Full-Stack Web Developer`;

    if (isBlogModalOpen) sectionTitle = `Blog — ${SITE}`;
    else if (isAllProjectsOpen) sectionTitle = `Projects — ${SITE}`;
    else if (isExpModalOpen) sectionTitle = `Experience — ${SITE}`;
    else if (isTechModalOpen) sectionTitle = `Stack — ${SITE}`;
    else if (isCertModalOpen) sectionTitle = `Certifications — ${SITE}`;
    else if (isRecModalOpen) sectionTitle = `Recommendations — ${SITE}`;

    document.title = sectionTitle;
  }, [isBlogModalOpen, isAllProjectsOpen, isExpModalOpen, isTechModalOpen, isCertModalOpen, isRecModalOpen]);

  

  useEffect(() => {
    const handlePopState = () => {
      handleCloseAllModals();
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (isAnyModalOpen) {
      window.history.pushState({ modalOpen: true }, "");
    }
  }, [isAnyModalOpen]);

  

  

  function handleCloseAllModals() {
    setIsBlogModalOpen(false);
    setIsAllProjectsOpen(false);
    setIsExpModalOpen(false);
    setIsTechModalOpen(false);
    setIsCertModalOpen(false);
    setIsRecModalOpen(false);
  }

  function handleNavigate(sectionId: string) {
    setIsMobileMenuOpen(false);
    handleCloseAllModals();
    setActiveSection(sectionId);

    if (sectionId === "about") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (sectionId === "blogs") {
      setIsBlogModalOpen(true);
      return;
    }
    if (sectionId === "projects") {
      setProjectModalTab("all");
      setIsAllProjectsOpen(true);
      return;
    }
    if (sectionId === "experience") {
      setIsExpModalOpen(true);
      return;
    }
    if (sectionId === "tech-stack") {
      setIsTechModalOpen(true);
      return;
    }
    if (sectionId === "certifications") {
      setIsCertModalOpen(true);
      return;
    }
    if (sectionId === "recommendations") {
      setIsRecModalOpen(true);
      return;
    }
    if (sectionId === "github" || sectionId === "gallery") {
      const element = document.getElementById(sectionId);
      if (element) {
        element.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }
  };

  return (
    <CommunityProvider>
    <div suppressHydrationWarning className="min-h-screen bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 font-sans flex flex-col md:flex-row relative w-full">
      
      {/* Mobile Liquid Glass Header Bar */}
      <MobileHeader 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)} 
        onNavigate={handleNavigate} 
      />

      {/* Sidebar: sticky column on desktop; on phones a full-screen menu that fades down,
          with a top bar matching the mobile header whose menu icon turns into an X */}
      <aside
        className={`fixed inset-0 z-100001 flex h-[100dvh] w-full flex-col md:sticky md:inset-auto md:top-0 md:h-screen md:w-64 md:border-r md:border-zinc-200 md:pointer-events-auto md:dark:border-zinc-800 ${
          isMobileMenuOpen ? "" : "pointer-events-none"
        }`}
      >
        <div
          className={`flex h-16 shrink-0 select-none items-center justify-between border-b border-zinc-200 bg-white px-4 md:hidden dark:border-zinc-800 dark:bg-zinc-950 ${
            isMobileMenuOpen ? "visible" : "invisible transition-[visibility] delay-300"
          }`}
        >
          <button type="button" onClick={() => handleNavigate("about")} className="cursor-pointer text-left">
            <span className="block max-w-[240px] truncate font-mono text-base font-bold leading-tight text-zinc-900 dark:text-zinc-100">Ian Carlo G. Ventura</span>
            <span className="block font-mono text-[11px] text-zinc-500 dark:text-zinc-400">Full-Stack Developer</span>
          </button>
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Close Navigation Menu"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-700 active:scale-95 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
          >
            <MenuToggleIcon open={isMobileMenuOpen} />
          </button>
        </div>
        <div
          className={`min-h-0 flex-1 bg-white transition-[opacity,transform,visibility] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:visible md:translate-y-0 md:opacity-100 md:transition-none dark:bg-zinc-950 ${
            isMobileMenuOpen ? "visible translate-y-0 opacity-100" : "invisible -translate-y-3 opacity-0"
          }`}
        >
        <Sidebar 
          isDarkMode={isDarkMode}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
          onNavigate={handleNavigate}
          menuOpen={isMobileMenuOpen}
          activeSection={
            isBlogModalOpen ? "blogs" :
            isAllProjectsOpen ? "projects" :
            isExpModalOpen ? "experience" :
            isTechModalOpen ? "tech-stack" :
            isCertModalOpen ? "certifications" :
            isRecModalOpen ? "recommendations" :
            // Scrolling the home page doesn't move the arrow: it only marks the page you opened
            "about"
          }
        />
        </div>
      </aside>

      {/* Monochrome background details (grid, dots, grain).
          bg-layer: its own GPU layer, painted once, so scrolling never repaints it (app/globals.css). */}
      {/* While the Projects page covers everything, the home page behind it isn't rendered at all
          (content-visibility: hidden keeps its scroll spot but skips its paint and animations) */}
      <div aria-hidden="true" className={`bg-layer pointer-events-none fixed inset-0 z-0 md:left-64 ${isAnyModalOpen ? "[content-visibility:hidden]" : ""}`}>
        <div className="bg-detail absolute inset-0" />
        <Spotlight />
        <div className="bg-grain absolute inset-0" />
        <div className="bg-glow absolute -top-56 left-1/2 h-[34rem] w-[64rem] -translate-x-1/2" />
      </div>

      {/* Main Content Area. Under a full-screen page the browser skips it entirely (no style, layout,
          paint or animations), so it can't slow the page on top. It keeps its last size, so the
          home page's scroll position is still there when the page on top closes. */}
      <div className={`home-content relative z-10 flex-1 flex justify-center overflow-x-clip w-full ${isAnyModalOpen ? "home-covered" : ""}`}>
        <main className="w-full max-w-[1320px] space-y-10 px-4 py-8 md:space-y-12 md:px-8 md:py-12 xl:px-12">
          {/* Hero */}
          <div id="about" className="mx-auto max-w-5xl">
            <HeroAbout />
          </div>

          {/* Selected work: AutoService and Pawi side by side */}
          <div id="projects">
            <SafeProjectsSection
              onOpenAllProjects={() => { handleCloseAllModals(); setProjectModalTab("all"); setIsAllProjectsOpen(true); }}
              onOpenModal={() => { handleCloseAllModals(); setProjectModalTab("all"); setIsAllProjectsOpen(true); }}
            />
          </div>

          {/* Everything else as one compact bento grid */}
          <div className="grid grid-cols-1 gap-x-10 gap-y-12 md:grid-cols-6 lg:grid-cols-12">
            <ServicesTile
              className="md:col-span-6 lg:col-span-5"
              onOpenProjects={(category: string) => {
                handleCloseAllModals();
                setProjectModalTab(category);
                setIsAllProjectsOpen(true);
              }}
            />

            <Tile
              id="certifications"
              label="certifications"
              className="md:col-span-6 lg:col-span-7"
              action={<TileAction onClick={() => { handleCloseAllModals(); setIsCertModalOpen(true); }}>all {totalCerts} →</TileAction>}
            >
              {/* The card keeps its rectangle shape and sits in the middle of the tile */}
              <div className="flex h-full flex-col justify-center">
                <FeaturedCert home />
              </div>
            </Tile>

            <ExperienceTile className="md:col-span-3 lg:col-span-4" onOpen={() => { handleCloseAllModals(); setIsExpModalOpen(true); }} />
            <StackTile className="md:col-span-3 lg:col-span-4" onOpen={() => { handleCloseAllModals(); setIsTechModalOpen(true); }} />
            <QuoteTile className="md:col-span-6 lg:col-span-4" onOpen={() => { handleCloseAllModals(); setIsRecModalOpen(true); }} />


            <BlogTile className="md:col-span-6 lg:col-span-5" onOpen={() => { handleCloseAllModals(); setIsBlogModalOpen(true); }} />
            <motion.div {...reveal(0.08)} className="flex min-w-0 md:col-span-6 lg:col-span-7"><SafeGithubSection /></motion.div>

            <Tile id="gallery" label="moments" className="md:col-span-6 lg:col-span-12">
              <MomentsSection compact />
            </Tile>
          </div>
        </main>
      </div>

     
      

      <SafeAllProjectsModal 
        key={isAllProjectsOpen ? projectModalTab : "closed"}
        isOpen={isAllProjectsOpen} 
        onClose={handleCloseAllModals} 
        initialCategory={projectModalTab} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      <SafeTechStackModal 
        isOpen={isTechModalOpen} 
        onClose={handleCloseAllModals} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      <SafeCertificationsModal 
        isOpen={isCertModalOpen} 
        onClose={handleCloseAllModals} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      <SafeBlogsModal 
        isOpen={isBlogModalOpen} 
        onClose={handleCloseAllModals} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      <SafeExperienceModal 
        isOpen={isExpModalOpen} 
        onClose={handleCloseAllModals} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      <SafeRecommendationsModal 
        isOpen={isRecModalOpen} 
        onClose={handleCloseAllModals} 
        onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
        onNavigate={handleNavigate}
      />

      {/* Floating "Ask Ian's AI" assistant */}
      <AskAI />

    </div>
    </CommunityProvider>
  );
}
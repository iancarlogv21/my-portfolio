/* eslint-disable @typescript-eslint/no-explicit-any */
// app/page.tsx
"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import type { ThemeMode } from "@/components/Sidebar";
import Sidebar from "@/components/Sidebar";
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


import { playSound, preloadSounds } from "@/utils/sound";
import MomentsSection from "@/components/MomentsSection";
import SectionLabel from "@/components/SectionLabel";
import { FeaturedCert } from "@/components/CertCards";
import { totalCerts } from "@/data/certifications";
import { BlogTile, ExperienceTile, QuoteTile, ServicesTile, StackTile, Tile, TileAction } from "@/components/Bento";
import Spotlight from "@/components/Spotlight";

/* Safe Component Casts to completely bypass external prop type restrictions */
const SafeProjectsSection = ProjectsSection as any;
const SafeGithubSection = GithubSection as any;
const SafeAllProjectsModal = AllProjectsModal as any;
const SafeCertificationsModal = CertificationsModal as any;
const SafeBlogsModal = BlogsModal as any;
const SafeExperienceModal = ExperienceModal as any;
const SafeRecommendationsModal = RecommendationsModal as any;
const SafeTechStackModal = TechStackModal as any;

export default function PortfolioPage() {
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  
  // Theme: "system" (default) follows the device's light/dark setting live;
  // "light" / "dark" are explicit choices from the sidebar and are remembered.
  const [themeMode, setThemeMode] = useState<ThemeMode>(() => {
    if (typeof window === "undefined") return "system";
    const saved = localStorage.getItem("theme_mode");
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
  
  const [isCertModalOpen, setIsCertModalOpen] = useState(false);
  const [isAllProjectsOpen, setIsAllProjectsOpen] = useState(false);
  const [projectModalTab, setProjectModalTab] = useState<string>("all");
  const [isTechModalOpen, setIsTechModalOpen] = useState(false);
  
  const [isBlogModalOpen, setIsBlogModalOpen] = useState(false);
  const [isExpModalOpen, setIsExpModalOpen] = useState(false);
  const [isRecModalOpen, setIsRecModalOpen] = useState(false);

  const isAnyModalOpen = 
  
    isAllProjectsOpen || 
    isTechModalOpen || 
    isCertModalOpen || 
    isBlogModalOpen || 
    isExpModalOpen || 
    isRecModalOpen;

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

  // Click sound for interactive elements. Mouse: plays on press (feels instant).
  // Touch/keyboard: plays on click, so scrolling with a finger stays silent.
  useEffect(() => {
    preloadSounds();

    const CLICKABLE = 'button, a, [role="button"], .group, img, [class*="cursor-pointer"]';
    const isClickable = (target: EventTarget | null) => {
      const node = target as Node | null;
      const element = node?.nodeType === 3 ? node.parentElement : (node as Element | null);
      return Boolean(element?.closest?.(CLICKABLE));
    };

    let lastMousePress = 0;
    const onPointerDown = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || e.button !== 0 || !isClickable(e.target)) return;
      lastMousePress = Date.now();
      playSound("click");
    };
    const onClick = (e: MouseEvent) => {
      if (Date.now() - lastMousePress < 800) return; // already played on press
      if (isClickable(e.target)) playSound("click");
    };

    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("click", onClick);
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

  // 👉 Place it right here:
  useEffect(() => {
    let sectionTitle = "Ian Carlo - Web Developer";

    if (isBlogModalOpen || activeSection === "blogs") {
      sectionTitle = "Blogs | Ian Carlo - Web Developer";
    } else if (isAllProjectsOpen || activeSection === "projects") {
      sectionTitle = "Projects | Ian Carlo - Web Developer";
    } else if (isExpModalOpen || activeSection === "experience") {
      sectionTitle = "Experience | Ian Carlo - Web Developer";
    } else if (isTechModalOpen || activeSection === "tech-stack") {
      sectionTitle = "Tech Stack | Ian Carlo - Web Developer";
    } else if (isCertModalOpen || activeSection === "certifications") {
      sectionTitle = "Certifications | Ian Carlo - Web Developer";
    } else if (isRecModalOpen || activeSection === "recommendations") {
      sectionTitle = "Recommendations | Ian Carlo - Web Developer";
    } else if (activeSection === "github") {
      sectionTitle = "GitHub Activity | Ian Carlo - Web Developer";
    } else if (activeSection === "gallery") {
      sectionTitle = "Gallery | Ian Carlo - Web Developer";
    }

    document.title = sectionTitle;
  }, [activeSection, isBlogModalOpen, isAllProjectsOpen, isExpModalOpen, isTechModalOpen, isCertModalOpen, isRecModalOpen]);

  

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

      {/* Mobile Menu Backdrop: the page to the right of the menu blurs and fades in with it */}
      <div
        aria-hidden="true"
        onClick={() => setIsMobileMenuOpen(false)}
        className={`fixed inset-0 z-100000 bg-white/40 backdrop-blur-md transition-[opacity,visibility] duration-300 ease-out md:hidden dark:bg-zinc-950/50 ${
          isMobileMenuOpen ? "visible opacity-100" : "invisible opacity-0"
        }`}
      />

      {/* Sticky Sidebar */}
      <aside className={`fixed md:sticky top-0 inset-y-0 left-0 z-100001 w-64 h-screen bg-white dark:bg-zinc-950 transition-transform duration-300 ease-in-out border-r border-zinc-200 dark:border-zinc-800 ${isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full md:translate-x-0"}`}>
        <Sidebar 
          isDarkMode={isDarkMode}
          themeMode={themeMode}
          setThemeMode={setThemeMode}
          onNavigate={handleNavigate}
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
      </aside>

      {/* Monochrome background details (grid, dots, grain).
          bg-layer: its own GPU layer, painted once, so scrolling never repaints it (app/globals.css). */}
      {/* While the Projects page covers everything, the home page behind it isn't rendered at all
          (content-visibility: hidden keeps its scroll spot but skips its paint and animations) */}
      <div aria-hidden="true" className={`bg-layer pointer-events-none fixed inset-0 z-0 md:left-64 ${isAllProjectsOpen ? "[content-visibility:hidden]" : ""}`}>
        <div className="bg-detail absolute inset-0" />
        <Spotlight />
        <div className="bg-grain absolute inset-0" />
        <div className="bg-glow absolute -top-56 left-1/2 h-[34rem] w-[64rem] -translate-x-1/2" />
      </div>

      {/* Main Content Area */}
      <div className={`relative z-10 flex-1 flex justify-center overflow-x-hidden w-full ${isAllProjectsOpen ? "[content-visibility:hidden]" : ""}`}>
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

            <section id="certifications" className="min-w-0 space-y-4 md:col-span-6 lg:col-span-7">
              <div className="flex items-center justify-between border-b border-zinc-100 pb-3 dark:border-zinc-800/70">
                <SectionLabel>certifications</SectionLabel>
                <TileAction onClick={() => { handleCloseAllModals(); setIsCertModalOpen(true); }}>all {totalCerts} →</TileAction>
              </div>
              <FeaturedCert />
            </section>

            <ExperienceTile className="md:col-span-3 lg:col-span-4" onOpen={() => { handleCloseAllModals(); setIsExpModalOpen(true); }} />
            <StackTile className="md:col-span-3 lg:col-span-4" onOpen={() => { handleCloseAllModals(); setIsTechModalOpen(true); }} />
            <QuoteTile className="md:col-span-6 lg:col-span-4" onOpen={() => { handleCloseAllModals(); setIsRecModalOpen(true); }} />


            <BlogTile className="md:col-span-6 lg:col-span-5" onOpen={() => { handleCloseAllModals(); setIsBlogModalOpen(true); }} />
            <div className="min-w-0 md:col-span-6 lg:col-span-7"><SafeGithubSection /></div>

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
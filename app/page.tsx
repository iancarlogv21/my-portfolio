/* eslint-disable @typescript-eslint/no-explicit-any */
// app/page.tsx
"use client";

import React, { useState, useEffect, useSyncExternalStore } from "react";
import type { ThemeMode } from "@/components/Sidebar";
import Sidebar from "@/components/Sidebar";
import MobileHeader from "@/components/MobileHeader";
import HeroAbout from "@/components/HeroAbout";
import WhatIDo from "@/components/WhatIDo";
import AskAI from "@/components/AskAI";
import { CommunityProvider } from "@/components/CommunityChat";
import BlogsSection from "@/components/BlogsSection";
import ProjectsSection from "@/components/ProjectsSection";
import ExperienceSection from "@/components/ExperienceSection";
import TechStack from "@/components/TechStack";
import CertificationsSection from "@/components/CertificationsSection";
import RecommendationsSection from "@/components/RecommendationsSection";
import GithubSection from "@/components/GithubSection";

/* Full-Screen Modals with Dynamic Imports */
import BlogsModal from "@/components/BlogsModal";
import ExperienceModal from "@/components/ExperienceModal";
import RecommendationsModal from "@/components/RecommendationsModal";
import dynamic from "next/dynamic";

const CertificationsModal = dynamic(() => import("@/components/CertificationsModal"), { ssr: false });
const AllProjectsModal = dynamic(() => import("@/components/AllProjectsModal"), { ssr: false });

import TechStackModal from "@/components/TechStackModal";

import { playSound, preloadSounds } from "@/utils/sound";
import MomentsSection from "@/components/MomentsSection";
import Spotlight from "@/components/Spotlight";

/* Safe Component Casts to completely bypass external prop type restrictions */
const SafeBlogsSection = BlogsSection as any;
const SafeProjectsSection = ProjectsSection as any;
const SafeExperienceSection = ExperienceSection as any;
const SafeTechStack = TechStack as any;
const SafeCertificationsSection = CertificationsSection as any;
const SafeRecommendationsSection = RecommendationsSection as any;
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

      {/* Mobile Menu Backdrop */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 bg-black/50 z-100000 md:hidden backdrop-blur-xs" onClick={() => setIsMobileMenuOpen(false)} />
      )}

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
            activeSection
          }
        />
      </aside>

      {/* Monochrome background details (grid, dots, grain) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 md:left-64">
        <div className="bg-detail absolute inset-0" />
        <Spotlight />
        <div className="bg-grain absolute inset-0" />
        <div className="absolute -top-40 left-1/2 h-96 w-[48rem] -translate-x-1/2 rounded-full bg-zinc-200/50 blur-3xl dark:bg-zinc-800/30" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 flex-1 flex justify-center overflow-x-hidden w-full">
        <main className="w-full max-w-4xl px-4 md:px-12 py-8 md:py-16 space-y-16 md:space-y-24">
          {/* Hero */}
          <div id="about">
            <HeroAbout />
          </div>

          {/* Selected work first: recruiters and clients see projects right away (01) */}
          <div id="projects">
            <SafeProjectsSection
              onOpenAllProjects={() => { handleCloseAllModals(); setProjectModalTab("all"); setIsAllProjectsOpen(true); }}
              onOpenModal={() => { handleCloseAllModals(); setProjectModalTab("all"); setIsAllProjectsOpen(true); }}
            />
          </div>

          {/* Services, collapsed by default to keep the page short */}
          <WhatIDo
            onOpenProjects={(category: string) => {
              handleCloseAllModals();
              setProjectModalTab(category);
              setIsAllProjectsOpen(true);
            }}
          />

          <div id="experience"><SafeExperienceSection onOpenModal={() => { handleCloseAllModals(); setIsExpModalOpen(true); }} /></div>
          <div id="tech-stack"><SafeTechStack onOpenAllTech={() => { handleCloseAllModals(); setIsTechModalOpen(true); }} /></div>
          <div id="certifications"><SafeCertificationsSection onOpenModal={() => { handleCloseAllModals(); setIsCertModalOpen(true); }} /></div>
          <div id="blogs"><SafeBlogsSection onOpenModal={() => { handleCloseAllModals(); setIsBlogModalOpen(true); }} /></div>
          <div id="recommendations"><SafeRecommendationsSection onOpenModal={() => { handleCloseAllModals(); setIsRecModalOpen(true); }} /></div>
          
          {/* GitHub Activity Section (07) */}
          <div id="github"><SafeGithubSection /></div>

          {/* Personal & Moments (08) */}
          <div id="gallery"><MomentsSection /></div>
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
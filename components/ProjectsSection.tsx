// components/ProjectsSection.tsx
"use client";

import React, { useState } from "react";
import SectionLabel from "./SectionLabel";
import { ProjectCard } from "./ProjectCards";
import ProjectDrawer from "./ProjectDrawer";
import { portfolioItems } from "@/data/projects";

interface ProjectsProps {
  onOpenAllProjects: () => void;
}

/** Home page shows the two main web apps. */
const highlighted = portfolioItems.filter((p) => p.category === "websites-apps").slice(0, 2);

export default function ProjectsSection({ onOpenAllProjects }: ProjectsProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  return (
    <section id="projects" className="space-y-6">
      <div className="flex items-center justify-between">
        <SectionLabel index="02">projects</SectionLabel>
        <button
          onClick={onOpenAllProjects}
          className="text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition uppercase tracking-wider cursor-pointer"
        >
          all {portfolioItems.length} →
        </button>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        {highlighted.map((p) => (
          <ProjectCard
            key={p.id}
            project={p}
            onOpen={() => setOpenIndex(portfolioItems.indexOf(p))}
          />
        ))}
      </div>

      {/* Detail panel can browse every project, starting from the one clicked */}
      <ProjectDrawer
        projects={portfolioItems}
        index={openIndex}
        onIndexChange={setOpenIndex}
        onClose={() => setOpenIndex(null)}
      />
    </section>
  );
}

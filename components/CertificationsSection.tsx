// components/CertificationsSection.tsx
"use client";

import React from "react";
import SectionLabel from "./SectionLabel";
import { CertCard, FeaturedCert } from "./CertCards";
import { highlightedCerts, totalCerts } from "@/data/certifications";

interface CertSectionProps {
  onOpenModal: () => void;
}

export default function CertificationsSection({ onOpenModal }: CertSectionProps) {
  return (
    <section id="certifications" className="space-y-6">
      <div className="flex items-center justify-between gap-2">
        <SectionLabel index="05">certifications</SectionLabel>
        <button
          onClick={onOpenModal}
          className="text-[11px] sm:text-xs font-mono text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition uppercase tracking-wider cursor-pointer whitespace-nowrap"
        >
          all {totalCerts} →
        </button>
      </div>

      <FeaturedCert />

      <div className="grid gap-4 sm:grid-cols-3">
        {highlightedCerts.map((cert) => (
          <CertCard key={cert.id} cert={cert} />
        ))}
      </div>
    </section>
  );
}

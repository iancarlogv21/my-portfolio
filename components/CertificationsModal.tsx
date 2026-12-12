// components/CertificationsModal.tsx
"use client";

import React, { useRef } from "react";
import MobileHeader from "@/components/MobileHeader";
import { CertCard, FeaturedCert } from "@/components/CertCards";
import { certCategories, totalCerts } from "@/data/certifications";
import PageBackdrop from "./PageBackdrop";
import CertTimeline from "./CertTimeline";

interface CertificationsModalProps {
  isOpen?: boolean;
  onClose?: () => void;
  onOpenMobileMenu?: () => void;
  onNavigate?: (sectionId: string) => void;
}

export default function CertificationsModal({
  isOpen,
  onOpenMobileMenu,
  onNavigate
}: CertificationsModalProps) {
  // While the list scrolls, cards ignore the mouse: otherwise every card passing under the
  // pointer starts its hover effects mid-scroll, which is what made scrolling stutter.
  const scrollEnd = useRef<ReturnType<typeof setTimeout> | null>(null);
  const onScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    if (!el.dataset.scrolling) el.dataset.scrolling = "true";
    if (scrollEnd.current) clearTimeout(scrollEnd.current);
    scrollEnd.current = setTimeout(() => delete el.dataset.scrolling, 150);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 left-0 md:left-64 h-screen overflow-hidden z-[99999] bg-white dark:bg-zinc-950 flex flex-col animate-in fade-in duration-200">
      <PageBackdrop />

      {/* Persistent Global Mobile Header */}
      {onOpenMobileMenu && onNavigate && (
        <div className="md:hidden shrink-0">
          <MobileHeader
            onOpenMobileMenu={onOpenMobileMenu}
            onNavigate={onNavigate}
          />
        </div>
      )}

      {/* Scrollable Content Body with Natural Scrolling Title */}
      <div onScroll={onScroll} className="flex-1 overflow-y-auto p-6 md:p-12 pb-24 data-scrolling:[&_a.group]:pointer-events-none">
        <div className="max-w-5xl mx-auto space-y-10">

          <div className="space-y-1">
            <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider dark:text-zinc-400">
              Archive · {totalCerts} credentials
            </span>
            <h2 className="text-xl font-mono font-bold text-zinc-900 dark:text-zinc-100">All Certifications & Credentials</h2>
          </div>

          <CertTimeline />

          <FeaturedCert />

          {/* Categories */}
          <div className="@container space-y-10">
            {certCategories.map((cat) => (
              <div key={cat.name} className="space-y-4">
                <div className="flex items-center gap-3">
                  <h3 className="font-mono text-[11px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">{cat.name}</h3>
                  <span aria-hidden="true" className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
                  <span className="font-mono text-[10px] text-zinc-500 dark:text-zinc-400">
                    {String(cat.certs.length).padStart(2, "0")}
                  </span>
                </div>
                <div className="grid gap-4 @2xl:grid-cols-2">
                  {cat.certs.map((cert, i) => (
                    <CertCard key={cert.id} cert={cert} index={i} />
                  ))}
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>

    </div>
  );
}

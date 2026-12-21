"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUp } from "lucide-react";
import {
  PageHeaderOrb,
  type PageHeaderOrbVariant,
} from "@/components/ui/PageHeaderOrb";
import { KineticBackground } from "@/components/ui/KineticBackground";

interface StickyPageHeaderProps {
  badge: string;
  title: string;
  subtitle: string;
  orbVariant: PageHeaderOrbVariant;
  extraAction?: ReactNode;
}

export function StickyPageHeader({
  badge,
  title,
  subtitle,
  orbVariant,
  extraAction,
}: StickyPageHeaderProps) {
  const expandedRef = useRef<HTMLElement | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const el = expandedRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsCollapsed(!entry.isIntersecting);
      },
      {
        rootMargin: "-72px 0px 0px 0px",
        threshold: 0,
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <>
      {/* 1. EXPANDED BLUE HEADER — Balanced 3-Column Layout: [Large Fluo Logo] — [Copy] — [Large Orb] */}
      <section
        ref={expandedRef}
        className="relative overflow-hidden border-b border-white/15 bg-gradient-to-br from-[#185CFF] via-[#1450E6] to-[#0D3BB8] text-white"
      >
        <KineticBackground variant="blue" />

        <div className="relative mx-auto max-w-[1480px] px-4 py-12 sm:px-6 md:py-16 lg:px-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-[auto_1fr_auto] lg:gap-12">
            {/* Far Left Column: Large Flush Round MOV3 Emblem — Pixel-Identical Diameter to Right Orb */}
            <div className="flex justify-center lg:justify-start">
              <div className="h-[200px] w-[200px] shrink-0 overflow-hidden rounded-full ring-4 ring-[#E6FF00] shadow-[0_0_36px_rgba(230,255,0,0.95),0_0_75px_rgba(223,255,0,0.55)] md:h-[240px] md:w-[240px] lg:h-[270px] lg:w-[270px] xl:h-[300px] xl:w-[300px]">
                <img
                  src="/images/logo-circle.svg"
                  alt="MOV3 Emblem"
                  className="block h-full w-full scale-[1.01] object-cover"
                />
              </div>
            </div>

            {/* Center Column: Badge, H1, Subtitle & Optional Actions */}
            <div className="min-w-0 text-center lg:text-left">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/15 px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-white" />
                {badge}
              </div>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-white md:text-4xl xl:text-5xl xl:leading-[1.1]">
                {title}
              </h1>

              <p className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-blue-50/90 sm:text-lg lg:mx-0">
                {subtitle}
              </p>

              {extraAction && (
                <div className="mt-6 flex flex-wrap justify-center gap-3 lg:justify-start">
                  {extraAction}
                </div>
              )}
            </div>

            {/* Far Right Column: Large Thematic Circular Orb — Pixel-Identical Diameter to Left Logo */}
            <div className="flex justify-center lg:justify-end">
              <div className="h-[200px] w-[200px] shrink-0 md:h-[240px] md:w-[240px] lg:h-[270px] lg:w-[270px] xl:h-[300px] xl:w-[300px]">
                <PageHeaderOrb variant={orbVariant} size="lg" onBrandBlue />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. COMPACT STICKY BAR ON SCROLL — Symmetrical Miniature Logo Left + Title + Miniature Orb Right */}
      <AnimatePresence>
        {isCollapsed && (
          <motion.div
            initial={{ y: -20, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="fixed top-[72px] right-0 left-0 z-30 h-14 border-b border-white/20 bg-[#185CFF]/95 shadow-lg backdrop-blur-md md:h-16"
          >
            <div className="mx-auto flex h-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
              {/* Left: Miniature Flush Fluo-Halo Round Logo (44x44) + Page Title */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#E6FF00] shadow-[0_0_14px_rgba(230,255,0,0.9)]">
                  <img
                    src="/images/logo-circle.svg"
                    alt=""
                    className="block h-full w-full scale-[1.01] object-cover"
                  />
                </div>
                <span className="truncate text-base font-bold tracking-tight text-white md:text-lg">
                  {title}
                </span>
              </div>

              {/* Right: Live Miniature PageHeaderOrb (44x44) + Scroll-to-Top Button */}
              <div className="flex shrink-0 items-center gap-2.5">
                <div className="h-11 w-11 shrink-0">
                  <PageHeaderOrb variant={orbVariant} size="sm" onBrandBlue />
                </div>
                <button
                  type="button"
                  onClick={scrollToTop}
                  aria-label="Torna in cima alla pagina"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20"
                >
                  <ArrowUp className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

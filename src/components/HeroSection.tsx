"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  FileText,
  Download,
  ArrowUp,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { HeroEcosystemVisual } from "./HeroEcosystemVisual";
import { KineticBackground } from "./ui/KineticBackground";
import { PageHeaderOrb } from "./ui/PageHeaderOrb";

const TARGET_AUDIENCES = [
  "Atleti Professionisti & Élite",
  "Club & Federazioni",
  "Academy",
  "Staff Tecnici & Sanitari",
  "Enti di Formazione",
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [isCollapsed, setIsCollapsed] = useState(false);

  useEffect(() => {
    const el = heroRef.current;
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
      <section
        id="top"
        ref={heroRef}
        className="relative overflow-hidden bg-white"
      >
        {/* Dynamic Vector Trajectory Background */}
        <KineticBackground variant="hero" />

        <div className="relative mx-auto max-w-[1480px] px-4 py-12 sm:px-6 sm:py-16 lg:px-10 lg:py-20">
          {/* Balanced 3-Column Composition: Both Circles start at the exact same vertical elevation on lg+ */}
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[auto_1fr_auto] lg:items-start lg:gap-10 xl:gap-12">
            {/* Far Left Column: Large Flush Round MOV3 Emblem — Pixel-Identical Diameter to Right Dial */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="flex justify-center lg:justify-start"
            >
              <div className="h-[240px] w-[240px] shrink-0 overflow-hidden rounded-full ring-4 ring-[#E6FF00] shadow-[0_0_36px_rgba(230,255,0,0.95),0_0_75px_rgba(223,255,0,0.55)] md:h-[280px] md:w-[280px] lg:h-[300px] lg:w-[300px] xl:h-[340px] xl:w-[340px] 2xl:h-[370px] 2xl:w-[370px]">
                <img
                  src="/images/logo-circle.svg"
                  alt="MOV3 Emblem"
                  className="block h-full w-full scale-[1.01] object-cover"
                />
              </div>
            </motion.div>

            {/* Center Column: Official Positioning & Actions */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: "easeOut" }}
              className="min-w-0 text-center lg:pt-2 lg:text-left"
            >
              <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-3.5 py-1.5 font-mono text-[10.5px] font-semibold tracking-wider text-slate-700 shadow-[0_1px_4px_rgba(15,23,42,0.04)] backdrop-blur-sm sm:text-[11px]">
                <span className="h-2 w-2 rounded-full bg-[#185CFF]" />
                MOV3 PROJECT SRL — PERFORMANCE &amp; DATA INTELLIGENCE
              </div>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl xl:text-[2.65rem] xl:leading-[1.12]">
                Valutazione Funzionale,{" "}
                <span className="text-[#185CFF]">
                  Analisi Dati &amp; Performance Sportiva.
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-[17px] lg:mx-0">
                Integrazione di preparazione atletica, fisioterapia sportiva e
                biomeccanica per sport individuali e di squadra. Affianchiamo
                atleti e organizzazioni sportive nel definire le priorità di
                allenamento, monitorare il carico e valutare i progressi nel
                tempo.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:items-center lg:justify-start">
                <Link
                  href="/ecosistema"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#185CFF] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(24,92,255,0.22)] transition-all hover:bg-[#1045D1]"
                >
                  Esplora l&apos;Ecosistema
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <a
                  href={siteConfig.mov3AnalyticsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 font-mono text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-all hover:border-[#185CFF]/50 hover:bg-slate-50 hover:text-[#185CFF]"
                >
                  Accedi a M0V3 Analytics
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Discreet Technical Link: Executive Dossier PDF */}
              <div className="mt-4 flex justify-center lg:justify-start">
                <a
                  href={siteConfig.executiveDossierUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="MOV3-Project-Executive-Dossier.pdf"
                  className="inline-flex items-center gap-2 rounded-lg px-1 py-1 font-mono text-xs font-medium text-slate-600 transition-colors hover:text-[#185CFF]"
                >
                  <FileText className="h-3.5 w-3.5 text-[#185CFF]" />
                  <span>Scarica Executive Dossier (PDF)</span>
                  <Download className="h-3 w-3 opacity-75" />
                </a>
              </div>
            </motion.div>

            {/* Far Right Column: MOV3 4-Pillar Circular Dial */}
            <div className="w-full lg:w-[340px] xl:w-[380px] 2xl:w-[400px]">
              <HeroEcosystemVisual />
            </div>
          </div>
        </div>

        {/* Target Audience Technical Strip */}
        <div className="relative border-t border-slate-200 bg-[#F8FAFC]/90 backdrop-blur-sm">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-3">
                <span className="font-mono text-[11px] font-bold tracking-widest text-[#185CFF]">
                  A CHI CI RIVOLGIAMO //
                </span>
                <span className="text-xs text-slate-600">
                  Applicazione trasversale su sport di squadra e individuali con
                  protocolli verticali dedicati.
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {TARGET_AUDIENCES.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Home Compact Blue Sticky Bar on Scroll — Unified across ALL pages */}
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
              {/* Left: Miniature Flush Fluo-Halo Round Logo (44x44) + Brand Subtitle */}
              <div className="flex min-w-0 items-center gap-3">
                <div className="h-11 w-11 shrink-0 overflow-hidden rounded-full ring-2 ring-[#E6FF00] shadow-[0_0_14px_rgba(230,255,0,0.9)]">
                  <img
                    src="/images/logo-circle.svg"
                    alt=""
                    className="block h-full w-full scale-[1.01] object-cover"
                  />
                </div>
                <span className="truncate text-sm font-bold tracking-tight text-white sm:text-base md:text-lg">
                  MOV3 — Performance &amp; Data Intelligence
                </span>
              </div>

              {/* Right: Miniature 4-Pillar Orb (44x44) + Scroll-to-Top Button */}
              <div className="flex shrink-0 items-center gap-2.5">
                <div className="h-11 w-11 shrink-0">
                  <PageHeaderOrb variant="home" size="sm" onBrandBlue />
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

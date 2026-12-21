"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  Activity,
  AudioWaveform,
  Zap,
  GraduationCap,
  ArrowRight,
  ArrowUpRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";

type LensMode = "valutazione" | "monitoraggio" | "preparazione" | "formazione";

const PILLARS = [
  {
    id: "valutazione" as LensMode,
    shortLabel: "Valutazione",
    title: "Valutazione Funzionale & Biomeccanica",
    description:
      "Pedane di forza, dinamometri e Posture Lab per misurare potenza e simmetria tra gli arti e definire le priorità di lavoro.",
    linkLabel: "Approfondisci i protocolli",
    href: "/ecosistema",
    isExternal: false,
    icon: Activity,
    nodeWrapperClass: "inset-x-0 top-[5.5%] flex justify-center",
  },
  {
    id: "monitoraggio" as LensMode,
    shortLabel: "Monitoraggio",
    title: "Monitoraggio & Analisi del Carico",
    description:
      "Lettura continua del lavoro svolto Outdoor e Indoor tramite telemetria inerziale e GPS per calibrare allenamento, gara e recupero.",
    linkLabel: "Apri M0V3 Analytics",
    href: siteConfig.mov3AnalyticsUrl,
    isExternal: true,
    icon: AudioWaveform,
    nodeWrapperClass: "inset-y-0 right-[5.5%] flex items-center",
  },
  {
    id: "preparazione" as LensMode,
    shortLabel: "Preparazione",
    title: "Preparazione Atletica & Riatletizzazione",
    description:
      "Programmazione integrata tra palestra e campo e progressione post-infortunio verso il gesto sportivo con lo staff clinico e tecnico.",
    linkLabel: "Richiedi una consulenza",
    href: "/contatti",
    isExternal: false,
    icon: Zap,
    nodeWrapperClass: "inset-x-0 bottom-[5.5%] flex justify-center",
  },
  {
    id: "formazione" as LensMode,
    shortLabel: "Academy",
    title: "MOV3 Academy & Ricerca Applicata",
    description:
      "Corsi operativi, workshop sul campo e modelli metodologici per tradurre i dati oggettivi nelle decisioni quotidiane.",
    linkLabel: "Esplora MOV3 Academy",
    href: "/academy",
    isExternal: false,
    icon: GraduationCap,
    nodeWrapperClass: "inset-y-0 left-[5.5%] flex items-center",
  },
] as const;

// 8 radial power vectors for `preparazione` (center 150, 150)
const POWER_VECTORS = Array.from({ length: 8 }, (_, i) => {
  const rad = ((i * 45) * Math.PI) / 180;
  return {
    x1: Number((150 + 22 * Math.cos(rad)).toFixed(1)),
    y1: Number((150 + 22 * Math.sin(rad)).toFixed(1)),
    x2: Number((150 + 82 * Math.cos(rad)).toFixed(1)),
    y2: Number((150 + 82 * Math.sin(rad)).toFixed(1)),
  };
});

// 5-vertex pentagon radar axes for `formazione` (center 150, 150)
const RADAR_AXES = Array.from({ length: 5 }, (_, i) => {
  const rad = ((-90 + i * 72) * Math.PI) / 180;
  return {
    x: Number((150 + 78 * Math.cos(rad)).toFixed(1)),
    y: Number((150 + 78 * Math.sin(rad)).toFixed(1)),
  };
});

function pentagonPath(radius: number): string {
  const pts = Array.from({ length: 5 }, (_, i) => {
    const rad = ((-90 + i * 72) * Math.PI) / 180;
    return `${(150 + radius * Math.cos(rad)).toFixed(1)} ${(150 + radius * Math.sin(rad)).toFixed(1)}`;
  });
  return `M ${pts[0]} L ${pts.slice(1).join(" L ")} Z`;
}

const RADAR_WEB_RINGS = [26, 52, 78].map(pentagonPath);

const RADAR_P1 = "M 150 82 L 214 130 L 194 206 L 106 202 L 90 128 Z";
const RADAR_P2 = "M 150 96 L 202 134 L 180 194 L 116 210 L 82 134 Z";
const RADAR_P3 = "M 150 76 L 220 124 L 188 212 L 110 194 L 94 138 Z";

// Twin High-Amplitude Gaussian / Force-Symmetry paths for `valutazione` (+40% vertical excursion)
const VAL_BLUE_SHIFTED =
  "M 34 222 C 66 222, 82 78, 130 78 C 178 78, 198 222, 266 222";
const VAL_BLUE_BALANCED =
  "M 34 222 C 78 222, 102 64, 150 64 C 198 64, 222 222, 266 222";
const VAL_CYAN_SHIFTED =
  "M 34 222 C 102 222, 122 78, 170 78 C 218 78, 234 222, 266 222";
const VAL_CYAN_BALANCED =
  "M 34 222 C 78 222, 102 64, 150 64 C 198 64, 222 222, 266 222";

// High-Amplitude Triaxial Inertial Waveforms for `monitoraggio` (+45% vertical excursion)
const MON_W1_A =
  "M 24 150 C 54 62, 84 238, 114 150 C 144 62, 174 238, 204 150 C 230 74, 252 204, 276 150";
const MON_W1_B =
  "M 24 150 C 54 238, 84 62, 114 150 C 144 238, 174 62, 204 150 C 230 226, 252 96, 276 150";
const MON_W2_A =
  "M 24 150 C 60 94, 94 206, 130 150 C 166 94, 200 206, 236 150 C 254 116, 264 176, 276 150";
const MON_W2_B =
  "M 24 150 C 60 206, 94 94, 130 150 C 166 206, 200 94, 236 150 C 254 184, 264 124, 276 150";
const MON_W3_A =
  "M 24 150 C 68 192, 108 108, 150 150 C 192 192, 232 108, 276 150";
const MON_W3_B =
  "M 24 150 C 68 108, 108 192, 150 150 C 192 108, 232 192, 276 150";

export function HeroEcosystemVisual() {
  const prefersReducedMotion = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activePillar = PILLARS[activeIndex];

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % PILLARS.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused]);

  function handleSelect(idx: number) {
    setActiveIndex(idx);
    setIsPaused(true);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.45, ease: "easeOut" }}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative mx-auto flex w-full max-w-[400px] flex-col items-center"
    >
      {/* 1. MORPHING WAVEFORM LENS (#0B1528) — Exact Pixel-Identical Diameter to Left MOV3 Logo */}
      <div className="relative h-[240px] w-[240px] shrink-0 overflow-hidden rounded-full border border-slate-700/70 bg-[#0B1528] shadow-2xl md:h-[280px] md:w-[280px] lg:h-[300px] lg:w-[300px] xl:h-[340px] xl:w-[340px] 2xl:h-[370px] 2xl:w-[370px]">
        {/* Soft Ambient Internal Lens Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(circle at 50% 50%, rgba(24,92,255,0.18) 0%, rgba(11,21,40,0) 68%)",
          }}
        />

        {/* Minimalist Static Perimeter Orbital Ring */}
        <svg
          viewBox="0 0 300 300"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <circle
            cx="150"
            cy="150"
            r="136"
            fill="none"
            stroke="rgba(255,255,255,0.12)"
            strokeWidth="1.2"
          />
          <circle
            cx="150"
            cy="150"
            r="102"
            fill="none"
            stroke="rgba(255,255,255,0.06)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
        </svg>

        {/* Active Luminous Perimeter Arc — Independent HTML Layer with Exact 50% 50% Concentric Pivot */}
        <motion.div
          aria-hidden="true"
          style={{ transformOrigin: "50% 50%" }}
          animate={{ rotate: activeIndex * 90 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
          className="pointer-events-none absolute inset-0 flex h-full w-full items-center justify-center"
        >
          <svg viewBox="0 0 300 300" className="h-full w-full">
            <defs>
              <linearGradient
                id="activeArcGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#185CFF" />
                <stop offset="50%" stopColor="#38BDF8" />
                <stop offset="100%" stopColor="#185CFF" />
              </linearGradient>
              <filter
                id="activeArcGlow"
                x="-20%"
                y="-20%"
                width="140%"
                height="140%"
              >
                <feGaussianBlur stdDeviation="3" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>
            {/* 76° arc centered at North (-38° to +38° around 150,150, r=136) */}
            <path
              d="M 66.27 42.83 A 136 136 0 0 1 233.73 42.83"
              fill="none"
              stroke="url(#activeArcGrad)"
              strokeWidth="3.5"
              strokeLinecap="round"
              filter="url(#activeArcGlow)"
            />
          </svg>
        </motion.div>

        {/* 2. LIVE CENTRAL MORPHING PHYSICS STAGE (100% Free — No Central Logo, Zero Numbers) */}
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {/* MODE A: VALUTAZIONE — Twin Symmetry & Force Curves */}
            {activePillar.id === "valutazione" && (
              <motion.svg
                key="valutazione"
                viewBox="0 0 300 300"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full"
              >
                <defs>
                  <linearGradient
                    id="valBlueFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#185CFF" stopOpacity="0.38" />
                    <stop offset="100%" stopColor="#185CFF" stopOpacity="0" />
                  </linearGradient>
                  <linearGradient
                    id="valCyanFill"
                    x1="0"
                    y1="0"
                    x2="0"
                    y2="1"
                  >
                    <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.34" />
                    <stop offset="100%" stopColor="#38BDF8" stopOpacity="0" />
                  </linearGradient>
                </defs>

                {/* Central Luminous Symmetry Axis & Baseline */}
                <line
                  x1="150"
                  y1="52"
                  x2="150"
                  y2="232"
                  stroke="rgba(56,189,248,0.45)"
                  strokeWidth="1.2"
                  strokeDasharray="4 4"
                />
                <line
                  x1="34"
                  y1="222"
                  x2="266"
                  y2="222"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1"
                />

                {/* Left/Blue Harmonic Curve -> Converges to Symmetry */}
                <motion.path
                  initial={{ d: VAL_BLUE_SHIFTED }}
                  d={VAL_BLUE_SHIFTED}
                  fill="url(#valBlueFill)"
                  stroke="#185CFF"
                  strokeWidth="3.1"
                  strokeLinecap="round"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          d: [
                            VAL_BLUE_SHIFTED,
                            VAL_BLUE_BALANCED,
                            VAL_BLUE_BALANCED,
                            VAL_BLUE_SHIFTED,
                          ],
                        }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Right/Cyan Harmonic Curve -> Converges to Symmetry */}
                <motion.path
                  initial={{ d: VAL_CYAN_SHIFTED }}
                  d={VAL_CYAN_SHIFTED}
                  fill="url(#valCyanFill)"
                  stroke="#38BDF8"
                  strokeWidth="2.9"
                  strokeLinecap="round"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : {
                          d: [
                            VAL_CYAN_SHIFTED,
                            VAL_CYAN_BALANCED,
                            VAL_CYAN_BALANCED,
                            VAL_CYAN_SHIFTED,
                          ],
                        }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Peak Alignment Node */}
                <motion.circle
                  cx="150"
                  cy="64"
                  r="4.5"
                  fill="#FFFFFF"
                  stroke="#38BDF8"
                  strokeWidth="2.2"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { opacity: [0.25, 1, 1, 0.25], scale: [0.8, 1.15, 1.15, 0.8] }
                  }
                  transition={{
                    duration: 4.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.svg>
            )}

            {/* MODE B: MONITORAGGIO — Continuous Triaxial Inertial Waves */}
            {activePillar.id === "monitoraggio" && (
              <motion.svg
                key="monitoraggio"
                viewBox="0 0 300 300"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full"
              >
                <defs>
                  <filter
                    id="monWaveGlow"
                    x="-15%"
                    y="-15%"
                    width="130%"
                    height="130%"
                  >
                    <feGaussianBlur stdDeviation="2.5" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>
                </defs>
                <line
                  x1="24"
                  y1="150"
                  x2="276"
                  y2="150"
                  stroke="rgba(255,255,255,0.14)"
                  strokeWidth="1"
                />

                {/* Primary Blue Inertial Wave */}
                <motion.path
                  initial={{ d: MON_W1_A }}
                  d={MON_W1_A}
                  fill="none"
                  stroke="#185CFF"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  filter="url(#monWaveGlow)"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { d: [MON_W1_A, MON_W1_B, MON_W1_A] }
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Secondary Cyan Inertial Wave */}
                <motion.path
                  initial={{ d: MON_W2_A }}
                  d={MON_W2_A}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                  filter="url(#monWaveGlow)"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { d: [MON_W2_A, MON_W2_B, MON_W2_A] }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* Tertiary White Reference Wave */}
                <motion.path
                  initial={{ d: MON_W3_A }}
                  d={MON_W3_A}
                  fill="none"
                  stroke="rgba(255,255,255,0.78)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { d: [MON_W3_A, MON_W3_B, MON_W3_A] }
                  }
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                {/* 3 Luminous Micro-Cursors Riding the High-Amplitude Wave Crests */}
                <motion.circle
                  cx="84"
                  cy="150"
                  r="4.5"
                  fill="#38BDF8"
                  initial={{ cy: 196 }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { cy: [196, 104, 196] }
                  }
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.circle
                  cx="150"
                  cy="150"
                  r="5"
                  fill="#FFFFFF"
                  stroke="#185CFF"
                  strokeWidth="2.2"
                  initial={{ cy: 112 }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { cy: [112, 188, 112] }
                  }
                  transition={{
                    duration: 2.2,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
                <motion.circle
                  cx="216"
                  cy="150"
                  r="4"
                  fill="#60A5FA"
                  initial={{ cy: 184 }}
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { cy: [184, 116, 184] }
                  }
                  transition={{
                    duration: 3.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              </motion.svg>
            )}

            {/* MODE C: PREPARAZIONE — Kinetic Impulse & Expanding Power Shockwaves */}
            {activePillar.id === "preparazione" && (
              <motion.div
                key="preparazione"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="relative flex h-full w-full items-center justify-center"
              >
                {/* 8 Pulsing Radial Power Vectors */}
                <svg viewBox="0 0 300 300" className="absolute inset-0 h-full w-full">
                  {POWER_VECTORS.map((v, i) => (
                    <motion.line
                      key={i}
                      x1={v.x1}
                      y1={v.y1}
                      x2={v.x2}
                      y2={v.y2}
                      stroke={i % 2 === 0 ? "#38BDF8" : "#185CFF"}
                      strokeWidth={i % 2 === 0 ? "2" : "1.6"}
                      strokeLinecap="round"
                      animate={
                        prefersReducedMotion
                          ? { opacity: 0.55 }
                          : { opacity: [0.18, 0.95, 0.18] }
                      }
                      transition={{
                        duration: 2.2,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: (i % 4) * 0.25,
                      }}
                    />
                  ))}
                </svg>

                {/* 3 Elastic Expanding Shockwave Rings (Pure Flex Centering — Zero Translate Conflict) */}
                {[0, 1, 2].map((ring) => (
                  <div
                    key={ring}
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <motion.div
                      style={{ transformOrigin: "50% 50%" }}
                      animate={
                        prefersReducedMotion
                          ? { scale: 1 + ring * 0.45, opacity: 0.35 - ring * 0.08 }
                          : { scale: [0.35, 2.35], opacity: [0.85, 0] }
                      }
                      transition={
                        prefersReducedMotion
                          ? undefined
                          : {
                              duration: 2.6,
                              repeat: Infinity,
                              ease: "easeOut",
                              delay: ring * 0.85,
                            }
                      }
                      className="h-20 w-20 rounded-full border-2 border-[#38BDF8]"
                    />
                  </div>
                ))}

                {/* Minimal Glowing Kinetic Energy Core */}
                <div className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#185CFF] shadow-[0_0_28px_rgba(56,189,248,0.85),0_0_52px_rgba(24,92,255,0.6)]">
                  <div className="h-4 w-4 rounded-full bg-white" />
                </div>
              </motion.div>
            )}

            {/* MODE D: FORMAZIONE / ACADEMY — Dynamic 5-Vertex Performance Radar */}
            {activePillar.id === "formazione" && (
              <motion.svg
                key="formazione"
                viewBox="0 0 300 300"
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                transition={{ duration: 0.3 }}
                className="h-full w-full"
              >
                {/* Polar Pentagon Web */}
                {RADAR_WEB_RINGS.map((d, idx) => (
                  <path
                    key={idx}
                    d={d}
                    fill="none"
                    stroke="rgba(255,255,255,0.14)"
                    strokeWidth="1"
                  />
                ))}
                {RADAR_AXES.map((pt, idx) => (
                  <g key={idx}>
                    <line
                      x1="150"
                      y1="150"
                      x2={pt.x}
                      y2={pt.y}
                      stroke="rgba(255,255,255,0.16)"
                      strokeWidth="1"
                    />
                    <circle
                      cx={pt.x}
                      cy={pt.y}
                      r="3"
                      fill="#38BDF8"
                      fillOpacity="0.85"
                    />
                  </g>
                ))}

                {/* Breathing 5-Vertex Radar Polygon */}
                <motion.path
                  initial={{ d: RADAR_P1 }}
                  d={RADAR_P1}
                  fill="rgba(24,92,255,0.28)"
                  stroke="#38BDF8"
                  strokeWidth="2.4"
                  strokeLinejoin="round"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { d: [RADAR_P1, RADAR_P2, RADAR_P3, RADAR_P1] }
                  }
                  transition={{
                    duration: 5.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />

                <circle cx="150" cy="150" r="3.5" fill="#FFFFFF" />
              </motion.svg>
            )}
          </AnimatePresence>
        </div>

        {/* 4 Cardinal Icon-Only Nodes (Zero Numbers!) */}
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isActive = idx === activeIndex;
          return (
            <div
              key={pillar.id}
              className={`pointer-events-none absolute z-20 ${pillar.nodeWrapperClass}`}
            >
              <button
                type="button"
                onClick={() => handleSelect(idx)}
                onMouseEnter={() => handleSelect(idx)}
                aria-label={pillar.shortLabel}
                aria-pressed={isActive}
                className={`pointer-events-auto flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] sm:h-10 sm:w-10 ${
                  isActive
                    ? "border-[#38BDF8] bg-[#185CFF] text-white shadow-[0_0_20px_rgba(56,189,248,0.65)]"
                    : "border-white/20 bg-[#0F1E38]/90 text-slate-300 hover:border-[#38BDF8]/70 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>

      {/* 3. NUMBER-FREE 2×2 SELECTOR GRID (Icon + Name Only) */}
      <div
        role="tablist"
        aria-label="Seleziona area MOV3"
        className="mt-5 grid w-full grid-cols-2 gap-2"
      >
        {PILLARS.map((pillar, idx) => {
          const Icon = pillar.icon;
          const isActive = idx === activeIndex;
          return (
            <button
              key={pillar.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(idx)}
              className={`flex items-center justify-center gap-2 rounded-xl border px-3 py-2.5 text-center text-xs font-semibold transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#185CFF] ${
                isActive
                  ? "border-[#185CFF] bg-[#185CFF] text-white shadow-[0_4px_14px_rgba(24,92,255,0.25)]"
                  : "border-slate-200 bg-white text-slate-700 hover:border-[#185CFF]/50 hover:bg-slate-50 hover:text-[#185CFF]"
              }`}
            >
              <Icon
                className={`h-3.5 w-3.5 shrink-0 ${
                  isActive ? "text-white" : "text-[#185CFF]"
                }`}
              />
              <span>{pillar.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* 4. FULL-TEXT DESCRIPTION CARD — CSS Grid Single-Cell Stack (Zero Vertical Layout Shift) */}
      <div className="mt-3 grid w-full rounded-xl border border-slate-800 bg-[#0B1528] p-4 text-white shadow-xl">
        {PILLARS.map((pillar, idx) => {
          const isActive = idx === activeIndex;
          return (
            <div
              key={pillar.id}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 flex flex-col justify-between gap-3 ${
                isActive
                  ? "pointer-events-auto z-10 translate-y-0 opacity-100 transition-all duration-300 ease-out"
                  : "pointer-events-none z-0 translate-y-1 select-none opacity-0 transition-all duration-200"
              }`}
            >
              <div>
                <h3 className="text-sm font-bold leading-snug text-white sm:text-[15px]">
                  {pillar.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">
                  {pillar.description}
                </p>
              </div>

              <div>
                {pillar.isExternal ? (
                  <a
                    href={pillar.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#60A5FA] transition-colors hover:text-white"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                ) : (
                  <Link
                    href={pillar.href}
                    tabIndex={isActive ? 0 : -1}
                    className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#60A5FA] transition-colors hover:text-white"
                  >
                    <span>{pillar.linkLabel}</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" />
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}

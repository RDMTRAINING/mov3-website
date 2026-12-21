"use client";

import { motion, useReducedMotion } from "framer-motion";

interface KineticBackgroundProps {
  variant?: "hero" | "subtle" | "blue";
}

export function KineticBackground({
  variant = "subtle",
}: KineticBackgroundProps) {
  const prefersReducedMotion = useReducedMotion();
  const isBlue = variant === "blue";
  const isHero = variant === "hero";

  const baseClass = isBlue
    ? ""
    : isHero
      ? "bg-gradient-to-br from-[#F4F7FF] via-white to-[#EEF4FF]"
      : "bg-gradient-to-br from-white via-[#F7FAFF] to-[#F0F5FF]";

  const gradId = `kineticGrad-${variant}`;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${baseClass}`}
    >
      {/* Subtle Diagonal Athletic Slash (breaks horizontal staticness) */}
      {!isBlue && (
        <div
          className="absolute -inset-x-24 top-1/4 h-72 -skew-y-3"
          style={{
            background:
              "linear-gradient(115deg, transparent 10%, rgba(24,92,255,0.032) 48%, rgba(56,189,248,0.025) 68%, transparent 92%)",
          }}
        />
      )}

      {/* Soft Mesh Radial Glow 1 (Top-Right behind circular dial, slow organic mirror drift) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 22, -12, 0], y: [0, -16, 14, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 18,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
        }
        className={`absolute -top-24 right-[8%] h-96 w-96 rounded-full blur-3xl ${
          isBlue ? "bg-sky-300/20" : "bg-[#185CFF]/[0.07]"
        }`}
      />

      {/* Soft Mesh Radial Glow 2 (Bottom-Left, slow organic mirror drift) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -18, 16, 0], y: [0, 14, -12, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 20,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
        }
        className={`absolute -bottom-28 left-[4%] h-96 w-96 rounded-full blur-3xl ${
          isBlue ? "bg-indigo-950/35" : "bg-sky-400/[0.06]"
        }`}
      />

      {/* Full-Bleed Kinetic Vector Bézier Trajectories */}
      <svg
        viewBox="0 0 1440 600"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor={isBlue ? "#FFFFFF" : "#185CFF"}
              stopOpacity="0"
            />
            <stop
              offset="38%"
              stopColor={isBlue ? "#93C5FD" : "#185CFF"}
              stopOpacity={isBlue ? "0.24" : isHero ? "0.14" : "0.1"}
            />
            <stop
              offset="68%"
              stopColor={isBlue ? "#FFFFFF" : "#38BDF8"}
              stopOpacity={isBlue ? "0.16" : isHero ? "0.1" : "0.07"}
            />
            <stop
              offset="100%"
              stopColor={isBlue ? "#FFFFFF" : "#38BDF8"}
              stopOpacity="0"
            />
          </linearGradient>
        </defs>

        {/* 5 Fluid Diagonal Biomechanical Curves */}
        <path
          d="M -120 460 C 260 390, 520 140, 960 120 C 1220 108, 1360 60, 1560 10"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.5"
        />
        <path
          d="M -80 540 C 310 440, 590 220, 1020 190 C 1260 172, 1400 120, 1580 75"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.25"
        />
        <path
          d="M -100 350 C 220 310, 480 80, 880 65 C 1150 55, 1340 20, 1540 -30"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1"
        />
        <path
          d="M -60 610 C 380 510, 680 310, 1110 275 C 1310 258, 1430 210, 1580 170"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1.15"
        />
        <path
          d="M 180 640 C 520 500, 820 370, 1220 340 C 1380 328, 1480 290, 1600 250"
          fill="none"
          stroke={`url(#${gradId})`}
          strokeWidth="1"
        />

        {/* Animated Luminous Data Trails on Primary Trajectories (Hero & Blue Header) */}
        {!prefersReducedMotion && (isHero || isBlue) && (
          <>
            <motion.path
              d="M -120 460 C 260 390, 520 140, 960 120 C 1220 108, 1360 60, 1560 10"
              fill="none"
              stroke={isBlue ? "#93C5FD" : "#185CFF"}
              strokeOpacity={isBlue ? "0.45" : "0.28"}
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray="120 1800"
              animate={{ strokeDashoffset: [1920, 0] }}
              transition={{ duration: 11, repeat: Infinity, ease: "linear" }}
            />
            <motion.path
              d="M -80 540 C 310 440, 590 220, 1020 190 C 1260 172, 1400 120, 1580 75"
              fill="none"
              stroke={isBlue ? "#FFFFFF" : "#38BDF8"}
              strokeOpacity={isBlue ? "0.35" : "0.24"}
              strokeWidth="1.75"
              strokeLinecap="round"
              strokeDasharray="90 1900"
              animate={{ strokeDashoffset: [1990, 0] }}
              transition={{
                duration: 14,
                repeat: Infinity,
                ease: "linear",
                delay: 2.5,
              }}
            />
          </>
        )}
      </svg>
    </div>
  );
}

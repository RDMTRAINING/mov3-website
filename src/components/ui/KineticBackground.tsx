"use client";

import { motion, useReducedMotion } from "framer-motion";

interface KineticBackgroundProps {
  variant?: "hero" | "subtle" | "blue";
}

// Wide, high-amplitude harmonic Bézier trajectories (+40% crest-to-trough excursion)
const WAVE_1 =
  "M -140 495 C 190 565, 360 115, 760 225 C 1080 315, 1240 25, 1580 115";
const WAVE_2 =
  "M -120 575 C 240 310, 480 485, 860 155 C 1140 -25, 1340 235, 1600 45";
const WAVE_3 =
  "M -140 330 C 180 455, 420 20, 810 135 C 1120 230, 1290 -15, 1580 65";
const WAVE_4 =
  "M -100 620 C 300 440, 560 555, 960 265 C 1220 95, 1380 305, 1620 165";
const WAVE_5 =
  "M 40 650 C 420 390, 700 540, 1100 295 C 1320 175, 1460 325, 1640 235";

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
  const gradAltId = `kineticGradAlt-${variant}`;

  const primaryStroke = isHero ? 2.7 : isBlue ? 2.4 : 2.1;
  const secondaryStroke = isHero ? 2.3 : isBlue ? 2.0 : 1.85;
  const accentStroke = isHero ? 2.1 : isBlue ? 1.8 : 1.7;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none select-none absolute inset-0 overflow-hidden ${baseClass}`}
    >
      {/* Subtle Diagonal Athletic Slash */}
      {!isBlue && (
        <div
          className="absolute -inset-x-24 top-1/4 h-72 -skew-y-3"
          style={{
            background:
              "linear-gradient(115deg, transparent 10%, rgba(24,92,255,0.036) 48%, rgba(56,189,248,0.028) 68%, transparent 92%)",
          }}
        />
      )}

      {/* Soft Mesh Radial Glow 1 (Top-Right) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, 26, -14, 0], y: [0, -18, 16, 0] }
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
          isBlue ? "bg-sky-300/22" : "bg-[#185CFF]/[0.08]"
        }`}
      />

      {/* Soft Mesh Radial Glow 2 (Bottom-Left) */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { x: [0, -20, 18, 0], y: [0, 16, -14, 0] }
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
          isBlue ? "bg-indigo-950/35" : "bg-sky-400/[0.07]"
        }`}
      />

      {/* Wave Group A — Primary Organic Harmonic Undulation */}
      <motion.div
        style={{ transformOrigin: "50% 50%" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scaleY: [1, 1.13, 0.95, 1], y: [0, -10, 8, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 8.5,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
              }
        }
        className="absolute inset-0 h-full w-full"
      >
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
              <stop
                offset="0%"
                stopColor={isBlue ? "#FFFFFF" : "#185CFF"}
                stopOpacity="0"
              />
              <stop
                offset="32%"
                stopColor={isBlue ? "#93C5FD" : "#185CFF"}
                stopOpacity={isBlue ? "0.32" : isHero ? "0.2" : "0.15"}
              />
              <stop
                offset="68%"
                stopColor={isBlue ? "#FFFFFF" : "#38BDF8"}
                stopOpacity={isBlue ? "0.24" : isHero ? "0.17" : "0.13"}
              />
              <stop
                offset="100%"
                stopColor={isBlue ? "#FFFFFF" : "#38BDF8"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          <path
            d={WAVE_1}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={primaryStroke}
            strokeLinecap="round"
          />
          <path
            d={WAVE_3}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={accentStroke}
            strokeLinecap="round"
          />
          <path
            d={WAVE_5}
            fill="none"
            stroke={`url(#${gradId})`}
            strokeWidth={accentStroke}
            strokeLinecap="round"
          />

          {/* Bright Luminous Flowing Trail 1 */}
          {!prefersReducedMotion && (isHero || isBlue) && (
            <motion.path
              d={WAVE_1}
              fill="none"
              stroke={isBlue ? "#93C5FD" : "#185CFF"}
              strokeOpacity={isBlue ? "0.6" : "0.42"}
              strokeWidth="3.1"
              strokeLinecap="round"
              strokeDasharray="175 1825"
              animate={{ strokeDashoffset: [2000, 0] }}
              transition={{ duration: 9.5, repeat: Infinity, ease: "linear" }}
            />
          )}
        </svg>
      </motion.div>

      {/* Wave Group B — Counter-Phased Organic Harmonic Undulation */}
      <motion.div
        style={{ transformOrigin: "50% 50%" }}
        animate={
          prefersReducedMotion
            ? undefined
            : { scaleY: [1, 0.92, 1.14, 1], y: [0, 9, -9, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : {
                duration: 10,
                repeat: Infinity,
                repeatType: "mirror",
                ease: "easeInOut",
                delay: 1.2,
              }
        }
        className="absolute inset-0 h-full w-full"
      >
        <svg
          viewBox="0 0 1440 600"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id={gradAltId} x1="0%" y1="100%" x2="100%" y2="0%">
              <stop
                offset="0%"
                stopColor={isBlue ? "#FFFFFF" : "#38BDF8"}
                stopOpacity="0"
              />
              <stop
                offset="36%"
                stopColor={isBlue ? "#FFFFFF" : "#38BDF8"}
                stopOpacity={isBlue ? "0.26" : isHero ? "0.18" : "0.14"}
              />
              <stop
                offset="70%"
                stopColor={isBlue ? "#93C5FD" : "#185CFF"}
                stopOpacity={isBlue ? "0.3" : isHero ? "0.19" : "0.14"}
              />
              <stop
                offset="100%"
                stopColor={isBlue ? "#FFFFFF" : "#185CFF"}
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          <path
            d={WAVE_2}
            fill="none"
            stroke={`url(#${gradAltId})`}
            strokeWidth={secondaryStroke}
            strokeLinecap="round"
          />
          <path
            d={WAVE_4}
            fill="none"
            stroke={`url(#${gradAltId})`}
            strokeWidth={accentStroke}
            strokeLinecap="round"
          />

          {/* Bright Luminous Flowing Trail 2 */}
          {!prefersReducedMotion && (isHero || isBlue) && (
            <motion.path
              d={WAVE_2}
              fill="none"
              stroke={isBlue ? "#FFFFFF" : "#38BDF8"}
              strokeOpacity={isBlue ? "0.52" : "0.38"}
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeDasharray="150 1900"
              animate={{ strokeDashoffset: [2050, 0] }}
              transition={{
                duration: 12,
                repeat: Infinity,
                ease: "linear",
                delay: 2,
              }}
            />
          )}
        </svg>
      </motion.div>
    </div>
  );
}

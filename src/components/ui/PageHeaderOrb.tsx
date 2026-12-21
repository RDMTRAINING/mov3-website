"use client";

import { motion, useReducedMotion } from "framer-motion";

export type PageHeaderOrbVariant =
  | "home"
  | "ecosistema"
  | "academy"
  | "news"
  | "contatti";

interface PageHeaderOrbProps {
  variant: PageHeaderOrbVariant;
  size?: "lg" | "sm";
  dark?: boolean;
  onBrandBlue?: boolean;
}

// 24 graduated ticks computed strictly around exact center (100, 100)
const ORB_TICKS = Array.from({ length: 24 }, (_, i) => {
  const deg = i * 15;
  const rad = ((deg - 90) * Math.PI) / 180;
  const isMajor = deg % 90 === 0;
  const rOuter = 94;
  const rInner = isMajor ? 85 : 90;
  return {
    deg,
    isMajor,
    x1: Number((100 + rInner * Math.cos(rad)).toFixed(2)),
    y1: Number((100 + rInner * Math.sin(rad)).toFixed(2)),
    x2: Number((100 + rOuter * Math.cos(rad)).toFixed(2)),
    y2: Number((100 + rOuter * Math.sin(rad)).toFixed(2)),
  };
});

// 5-vertex radar axes around exact center (100, 100)
const RADAR_AXES = Array.from({ length: 5 }, (_, i) => {
  const rad = ((-90 + i * 72) * Math.PI) / 180;
  return {
    x: Number((100 + 58 * Math.cos(rad)).toFixed(1)),
    y: Number((100 + 58 * Math.sin(rad)).toFixed(1)),
  };
});

const RADAR_STATE_A = "M 100 46 L 150 83 L 133 144 L 65 139 L 54 81 Z";
const RADAR_STATE_B = "M 100 56 L 140 88 L 122 134 L 74 144 L 50 86 Z";
const RADAR_STATE_C = "M 100 42 L 154 79 L 129 147 L 69 132 L 57 88 Z";

function describeArc(radius: number, startDeg: number, endDeg: number): string {
  const startRad = ((startDeg - 90) * Math.PI) / 180;
  const endRad = ((endDeg - 90) * Math.PI) / 180;
  const x1 = (100 + radius * Math.cos(startRad)).toFixed(2);
  const y1 = (100 + radius * Math.sin(startRad)).toFixed(2);
  const x2 = (100 + radius * Math.cos(endRad)).toFixed(2);
  const y2 = (100 + radius * Math.sin(endRad)).toFixed(2);
  const largeArc = endDeg - startDeg <= 180 ? "0" : "1";
  return `M ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2}`;
}

const OUTER_ARCS = [
  describeArc(66, 0, 62),
  describeArc(66, 120, 182),
  describeArc(66, 240, 302),
];

const INNER_ARCS = [
  describeArc(50, 60, 118),
  describeArc(50, 180, 238),
  describeArc(50, 300, 358),
];

export function PageHeaderOrb({
  variant,
  size = "lg",
  dark = false,
  onBrandBlue = true,
}: PageHeaderOrbProps) {
  const prefersReducedMotion = useReducedMotion();
  const isSmall = size === "sm";
  const isDarkDisc = onBrandBlue || dark;

  const sizeClass = "h-full w-full";

  const ringStroke = isDarkDisc ? "rgba(255,255,255,0.28)" : "#CBD5E1";
  const tickMajor = isDarkDisc ? "rgba(255,255,255,0.9)" : "#64748B";
  const tickMinor = isDarkDisc ? "rgba(255,255,255,0.28)" : "#CBD5E1";
  const innerDiscClass = isDarkDisc
    ? "border-white/30 bg-[#0B1528]/90 shadow-[0_10px_30px_rgba(11,21,40,0.35)]"
    : "border-slate-200 bg-white/95 shadow-[0_8px_28px_rgba(24,92,255,0.08)]";

  const badgeText =
    variant === "home"
      ? "MOV3 HUB"
      : variant === "ecosistema"
        ? "SENTINEL LIVE"
        : variant === "academy"
          ? "ACADEMY RADAR"
          : variant === "news"
            ? "FIELD LIVE"
            : "MOV3 BOARD";

  return (
    <div
      className={`relative flex shrink-0 items-center justify-center ${sizeClass}`}
      aria-hidden="true"
    >
      {/* High-Contrast Circular Backing Disc (#0B1528/90 on Brand Blue) — inset-0 for 100% diameter match */}
      <div
        className={`absolute inset-0 rounded-full border backdrop-blur-sm ${innerDiscClass}`}
      />

      {/* SHARED ROTATING OUTER GRADUATED FRAME — independent HTML layer, exact 50% 50% pivot */}
      <motion.div
        style={{ transformOrigin: "50% 50%" }}
        animate={prefersReducedMotion ? undefined : { rotate: 360 }}
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 55, repeat: Infinity, ease: "linear" }
        }
        className="pointer-events-none absolute inset-0 z-10 flex h-full w-full items-center justify-center"
      >
        <svg viewBox="0 0 200 200" className="h-full w-full">
          <circle
            cx="100"
            cy="100"
            r="94"
            fill="none"
            stroke={ringStroke}
            strokeWidth={isSmall ? "3" : "1.2"}
          />
          {ORB_TICKS.map((t) => (
            <line
              key={t.deg}
              x1={t.x1}
              y1={t.y1}
              x2={t.x2}
              y2={t.y2}
              stroke={t.isMajor ? tickMajor : tickMinor}
              strokeWidth={
                isSmall ? (t.isMajor ? "4" : "2") : t.isMajor ? "1.8" : "1"
              }
            />
          ))}
        </svg>
      </motion.div>

      {/* VARIANT 0: HOME — 4 Cardinal Pillars Mini-Dial */}
      {variant === "home" && (
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          <circle
            cx="100"
            cy="100"
            r="64"
            fill="none"
            stroke="rgba(56,189,248,0.45)"
            strokeWidth={isSmall ? "3" : "1.5"}
            strokeDasharray="6 6"
          />
          <line x1="100" y1="36" x2="100" y2="164" stroke="rgba(255,255,255,0.22)" strokeWidth={isSmall ? "2" : "1"} />
          <line x1="36" y1="100" x2="164" y2="100" stroke="rgba(255,255,255,0.22)" strokeWidth={isSmall ? "2" : "1"} />
          {[
            [100, 36],
            [164, 100],
            [100, 164],
            [36, 100],
          ].map(([cx, cy], idx) => (
            <circle
              key={idx}
              cx={cx}
              cy={cy}
              r={isSmall ? "8" : "5"}
              fill="#38BDF8"
            />
          ))}
        </svg>
      )}

      {/* VARIANT 1: ECOSISTEMA — 3-Axis X·Y·Z 1000 Hz Accelerometric Waves */}
      {variant === "ecosistema" && (
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {!isSmall && (
            <circle
              cx="100"
              cy="100"
              r="72"
              fill="none"
              stroke="rgba(96,165,250,0.3)"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
          )}
          <line
            x1="34"
            y1="100"
            x2="166"
            y2="100"
            stroke="rgba(255,255,255,0.16)"
            strokeWidth={isSmall ? "2" : "1"}
          />
          <motion.path
            d="M 36 100 C 52 64, 68 136, 84 100 C 100 64, 116 136, 132 100 C 146 74, 156 112, 164 100"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={isSmall ? "6" : "2.4"}
            strokeLinecap="round"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    d: [
                      "M 36 100 C 52 64, 68 136, 84 100 C 100 64, 116 136, 132 100 C 146 74, 156 112, 164 100",
                      "M 36 100 C 52 134, 68 66, 84 100 C 100 132, 116 68, 132 100 C 146 122, 156 88, 164 100",
                      "M 36 100 C 52 64, 68 136, 84 100 C 100 64, 116 136, 132 100 C 146 74, 156 112, 164 100",
                    ],
                  }
            }
            transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.path
            d="M 36 100 C 56 80, 74 120, 94 100 C 114 80, 132 120, 164 100"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={isSmall ? "4" : "1.6"}
            strokeOpacity="0.85"
            strokeLinecap="round"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    d: [
                      "M 36 100 C 56 80, 74 120, 94 100 C 114 80, 132 120, 164 100",
                      "M 36 100 C 56 118, 74 82, 94 100 C 114 118, 132 82, 164 100",
                      "M 36 100 C 56 80, 74 120, 94 100 C 114 80, 132 120, 164 100",
                    ],
                  }
            }
            transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
          />
          {!isSmall && (
            <motion.path
              d="M 36 100 C 60 116, 82 84, 104 100 C 126 116, 144 92, 164 100"
              fill="none"
              stroke="#34D399"
              strokeWidth="1.4"
              strokeOpacity="0.8"
              strokeLinecap="round"
              animate={
                prefersReducedMotion
                  ? undefined
                  : {
                      d: [
                        "M 36 100 C 60 116, 82 84, 104 100 C 126 116, 144 92, 164 100",
                        "M 36 100 C 60 86, 82 114, 104 100 C 126 86, 144 108, 164 100",
                        "M 36 100 C 60 116, 82 84, 104 100 C 126 116, 144 92, 164 100",
                      ],
                    }
              }
              transition={{
                duration: 4.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          )}
        </svg>
      )}

      {/* VARIANT 2: ACADEMY — Polar Grid & Organic 5-Vertex Performance Radar */}
      {variant === "academy" && (
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {[22, 42, 60].map((r) => (
            <circle
              key={r}
              cx="100"
              cy="100"
              r={r}
              fill="none"
              stroke={isDarkDisc ? "rgba(255,255,255,0.16)" : "#E2E8F0"}
              strokeWidth={isSmall ? "2" : "1"}
            />
          ))}
          {RADAR_AXES.map((pt, idx) => (
            <line
              key={idx}
              x1="100"
              y1="100"
              x2={pt.x}
              y2={pt.y}
              stroke={isDarkDisc ? "rgba(255,255,255,0.22)" : "#CBD5E1"}
              strokeWidth={isSmall ? "2" : "1"}
            />
          ))}
          <motion.path
            d={RADAR_STATE_A}
            fill={isDarkDisc ? "#38BDF8" : "#185CFF"}
            fillOpacity={isSmall ? "0.35" : "0.24"}
            stroke={isDarkDisc ? "#60A5FA" : "#185CFF"}
            strokeWidth={isSmall ? "5" : "2.2"}
            strokeLinejoin="round"
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    d: [
                      RADAR_STATE_A,
                      RADAR_STATE_B,
                      RADAR_STATE_C,
                      RADAR_STATE_A,
                    ],
                  }
            }
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          />
          <circle
            cx="100"
            cy="100"
            r={isSmall ? "6" : "3.5"}
            fill={isDarkDisc ? "#FFFFFF" : "#185CFF"}
          />
        </svg>
      )}

      {/* VARIANT 3: NEWS — Concentric Live Field Waves + Cardinal Reticle */}
      {variant === "news" && (
        <svg
          viewBox="0 0 200 200"
          className="pointer-events-none absolute inset-0 z-10 h-full w-full"
        >
          {!isSmall && (
            <>
              <line x1="100" y1="28" x2="100" y2="50" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
              <line x1="100" y1="150" x2="100" y2="172" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
              <line x1="28" y1="100" x2="50" y2="100" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
              <line x1="150" y1="100" x2="172" y2="100" stroke="rgba(255,255,255,0.25)" strokeWidth="1.2" />
            </>
          )}

          {[0, 1, 2].map((wave) => (
            <motion.circle
              key={wave}
              cx="100"
              cy="100"
              r="26"
              fill="none"
              stroke="#60A5FA"
              strokeWidth={isSmall ? "5" : "1.8"}
              initial={{ r: 24, opacity: 0.75 }}
              animate={
                prefersReducedMotion
                  ? { r: 24 + wave * 18, opacity: 0.45 - wave * 0.1 }
                  : { r: [24, 72], opacity: [0.75, 0] }
              }
              transition={
                prefersReducedMotion
                  ? undefined
                  : {
                      duration: 3.2,
                      repeat: Infinity,
                      ease: "easeOut",
                      delay: wave * 1.05,
                    }
              }
            />
          ))}
        </svg>
      )}

      {/* VARIANT 4: CONTATTI — 3 Synchronized 120° Converging Orbital Arcs (independent HTML layers) */}
      {variant === "contatti" && (
        <>
          <motion.div
            style={{ transformOrigin: "50% 50%" }}
            animate={prefersReducedMotion ? undefined : { rotate: 360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 16, repeat: Infinity, ease: "linear" }
            }
            className="pointer-events-none absolute inset-0 z-10 flex h-full w-full items-center justify-center"
          >
            <svg viewBox="0 0 200 200" className="h-full w-full">
              {OUTER_ARCS.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth={isSmall ? "6" : "2.6"}
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </motion.div>

          <motion.div
            style={{ transformOrigin: "50% 50%" }}
            animate={prefersReducedMotion ? undefined : { rotate: -360 }}
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 24, repeat: Infinity, ease: "linear" }
            }
            className="pointer-events-none absolute inset-0 z-10 flex h-full w-full items-center justify-center"
          >
            <svg viewBox="0 0 200 200" className="h-full w-full">
              {INNER_ARCS.map((d, i) => (
                <path
                  key={i}
                  d={d}
                  fill="none"
                  stroke="#FFFFFF"
                  strokeOpacity="0.7"
                  strokeWidth={isSmall ? "4" : "1.7"}
                  strokeLinecap="round"
                />
              ))}
            </svg>
          </motion.div>
        </>
      )}

      {/* Centered MOV3 Logo Core with Pure MOV3 Blue (#185CFF) Glow — pure flex centering */}
      {!prefersReducedMotion && !isSmall && (
        <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
          <motion.div
            animate={{ opacity: [0.55, 1, 0.55] }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className={`rounded-full shadow-[0_0_24px_rgba(24,92,255,0.5),0_0_42px_rgba(24,92,255,0.25)] ${
              variant === "news" || variant === "contatti"
                ? "h-16 w-16 md:h-18 md:w-18"
                : "h-12 w-12 md:h-14 md:w-14"
            }`}
          />
        </div>
      )}

      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
        <div
          className={`flex items-center justify-center overflow-hidden rounded-full bg-[#0B1528] ${
            isSmall
              ? "h-5 w-5 ring-1 ring-[#185CFF]/70 shadow-[0_0_10px_rgba(24,92,255,0.5)]"
              : variant === "news" || variant === "contatti"
                ? "h-16 w-16 ring-2 ring-[#185CFF]/60 shadow-[0_0_24px_rgba(24,92,255,0.45)] md:h-20 md:w-20"
                : "h-12 w-12 ring-2 ring-[#185CFF]/60 shadow-[0_0_20px_rgba(24,92,255,0.45)] md:h-14 md:w-14"
          }`}
        >
          <img
            src="/images/logo-circle.svg"
            alt=""
            className="block h-full w-full scale-[1.01] object-cover"
          />
        </div>
      </div>

      {/* Compact Monospace Status Micro-Badge (hidden in miniature `sm` mode for razor-sharp clarity) */}
      {!isSmall && (
        <span className="absolute bottom-0.5 z-20 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-[#0B1528]/95 px-2.5 py-0.5 font-mono text-[9px] font-semibold tracking-wider text-white shadow-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#38BDF8]" />
          {badgeText}
        </span>
      )}
    </div>
  );
}

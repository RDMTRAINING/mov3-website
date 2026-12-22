"use client";

import { useEffect, useId, useState } from "react";

/**
 * Holiday seasonal window: active through Epiphany 2027 (Europe/Rome = UTC+1).
 * Automatically expires on 2027-01-07T00:00:00+01:00 with zero redeploys needed.
 */
const HOLIDAY_END_TIMESTAMP = new Date("2027-01-06T23:59:59+01:00").getTime();

export function isHolidaySeason(nowMs: number = Date.now()): boolean {
  return nowMs <= HOLIDAY_END_TIMESTAMP;
}

export function useHolidaySeason(): boolean {
  const [active, setActive] = useState(false);

  useEffect(() => {
    setActive(isHolidaySeason());
  }, []);

  return active;
}

export function SantaHatOverlay({
  className = "",
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const show = useHolidaySeason();
  const uid = useId().replace(/:/g, "");

  if (!show) return null;

  return (
    <svg
      viewBox="0 0 120 92"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none absolute z-30 select-none transition-transform duration-300 ease-out group-hover:rotate-[4deg] ${
        compact
          ? "-top-[24%] -right-[14%] w-[74%]"
          : "-top-[27%] -right-[15%] w-[78%]"
      } h-auto ${className}`}
      style={{
        filter: "drop-shadow(0 2px 3px rgba(15, 23, 42, 0.28))",
        transformOrigin: "38% 72%",
      }}
    >
      <defs>
        <linearGradient
          id={`hat-red-${uid}`}
          x1="18"
          y1="14"
          x2="94"
          y2="68"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#E11D48" />
          <stop offset="55%" stopColor="#DC2626" />
          <stop offset="100%" stopColor="#991B1B" />
        </linearGradient>
        <linearGradient
          id={`hat-trim-${uid}`}
          x1="10"
          y1="44"
          x2="92"
          y2="78"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="70%" stopColor="#F8FAFC" />
          <stop offset="100%" stopColor="#E2E8F0" />
        </linearGradient>
        <radialGradient id={`hat-pom-${uid}`} cx="38%" cy="35%" r="65%">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="72%" stopColor="#F1F5F9" />
          <stop offset="100%" stopColor="#CBD5E1" />
        </radialGradient>
      </defs>

      <g transform="rotate(17 58 54)">
        {/* Main red velvet crown curving toward the right */}
        <path
          d="M16 56 C20 24, 48 6, 77 14 C94 19, 102 32, 105 48 C98 46, 92 43, 86 42 C78 28, 66 25, 58 29 C65 34, 72 43, 76 53 Z"
          fill={`url(#hat-red-${uid})`}
        />
        {/* Soft highlight fold */}
        <path
          d="M27 48 C31 27, 50 15, 72 19 C60 22, 46 31, 41 47 Z"
          fill="#FFFFFF"
          fillOpacity="0.16"
        />
        {/* Fluffy white curved trim following the top arc of the circle */}
        <path
          d="M10 56 C10 49, 24 44, 46 45 C68 46, 86 52, 88 59 C90 66, 82 70, 74 68 C58 62, 34 61, 18 65 C12 66, 10 62, 10 56 Z"
          fill={`url(#hat-trim-${uid})`}
          stroke="#CBD5E1"
          strokeWidth="0.9"
        />
        {/* Soft pom-pom hanging gracefully on the right */}
        <circle
          cx="104"
          cy="51"
          r="11.5"
          fill={`url(#hat-pom-${uid})`}
          stroke="#CBD5E1"
          strokeWidth="0.8"
        />
      </g>
    </svg>
  );
}

interface Mov3LogoProps {
  /** Outer wrapper size classes (e.g. "h-10 w-10" or responsive hero sizes) */
  className?: string;
  /** Optional ring / glow classes applied to the inner clipped circle */
  ringClassName?: string;
  alt?: string;
  compactHat?: boolean;
  hideHat?: boolean;
}

export function Mov3Logo({
  className = "h-10 w-10",
  ringClassName = "",
  alt = "MOV3",
  compactHat = false,
  hideHat = false,
}: Mov3LogoProps) {
  return (
    <span
      className={`group relative inline-block shrink-0 overflow-visible ${className}`}
    >
      <span
        className={`block h-full w-full overflow-hidden rounded-full ${ringClassName}`}
      >
        <img
          src="/images/logo-circle.svg"
          alt={alt}
          className="block h-full w-full scale-[1.01] object-cover"
        />
      </span>
      {!hideHat && <SantaHatOverlay compact={compactHat} />}
    </span>
  );
}

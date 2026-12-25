"use client";

import type { ReactNode } from "react";
import { motion } from "framer-motion";

export const RDM_SOURCE_CAPTION = "Fonte dati: Di Maio (2021) — RDM";

export function ResearchChartShell({
  code,
  title,
  subtitle,
  controls,
  datasetTag = "Dataset Rugby Sevens 2014–2020",
  sourceCaption = RDM_SOURCE_CAPTION,
  children,
}: {
  code: string;
  title: string;
  subtitle?: string;
  controls?: ReactNode;
  datasetTag?: string;
  sourceCaption?: string;
  children: ReactNode;
}) {
  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
            GRAFICO {code}
          </p>
          <h4 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
            {title}
          </h4>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
        {controls && <div className="shrink-0">{controls}</div>}
      </div>

      <div className="p-5 sm:p-6">{children}</div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-[#F8FAFC]/70 px-5 py-2.5 font-mono text-[10.5px] text-slate-500 sm:px-6">
        <span>{sourceCaption}</span>
        <span className="text-slate-400">{datasetTag}</span>
      </figcaption>
    </figure>
  );
}

/* Deterministic pseudo-random helper so SSR & Client hydrate with identical SVG points */
export function generateCorrelatedPoints({
  count,
  xMin,
  xMax,
  yMin,
  yMax,
  slopeStartY,
  slopeEndY,
  spreadY,
  seed,
}: {
  count: number;
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  slopeStartY: number;
  slopeEndY: number;
  spreadY: number;
  seed: number;
}): { x: number; y: number }[] {
  const pts: { x: number; y: number }[] = [];
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  for (let i = 0; i < count; i++) {
    // Concentrate slightly toward center using sum of 2 uniforms
    const u = (rand() + rand()) / 2;
    const x = xMin + u * (xMax - xMin);
    const t = (x - xMin) / (xMax - xMin);
    const trendY = slopeStartY + t * (slopeEndY - slopeStartY);
    const noise = (rand() + rand() - 1) * spreadY;
    const y = Math.max(yMin + 2, Math.min(yMax - 2, trendY + noise));
    pts.push({ x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
  }
  return pts;
}

export function SvgScatterPlot({
  points,
  xMin,
  xMax,
  yMin,
  yMax,
  xLabel,
  yLabel,
  rText,
  trendLine,
  accentColor = "#185CFF",
  height = 240,
}: {
  points: { x: number; y: number }[];
  xMin: number;
  xMax: number;
  yMin: number;
  yMax: number;
  xLabel: string;
  yLabel: string;
  rText: string;
  trendLine: { x1: number; y1: number; x2: number; y2: number };
  accentColor?: string;
  height?: number;
}) {
  const W = 520;
  const H = height;
  const padL = 52;
  const padR = 20;
  const padT = 22;
  const padB = 42;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const sx = (x: number) => padL + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = (y: number) => padT + plotH - ((y - yMin) / (yMax - yMin)) * plotH;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => yMin + t * (yMax - yMin));
  const xTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => xMin + t * (xMax - xMin));

  return (
    <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] p-2 sm:p-3">
      <div className="mb-1.5 flex items-center justify-end">
        <span className="rounded-md bg-[#0B1528] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E6FF00]">
          {rText}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {/* Grid lines */}
        {yTicks.map((val, idx) => {
          const y = sy(val);
          return (
            <g key={idx}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 font-mono text-[9px]"
              >
                {Number.isInteger(val) ? val : val.toFixed(1)}
              </text>
            </g>
          );
        })}

        {xTicks.map((val, idx) => {
          const x = sx(val);
          return (
            <text
              key={idx}
              x={x}
              y={H - padB + 15}
              textAnchor="middle"
              className="fill-slate-400 font-mono text-[9px]"
            >
              {Math.round(val)}
            </text>
          );
        })}

        {/* Axis labels */}
        <text
          x={padL + plotW / 2}
          y={H - 6}
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[9.5px] font-semibold"
        >
          {xLabel}
        </text>
        <text
          x={14}
          y={padT + plotH / 2}
          textAnchor="middle"
          transform={`rotate(-90 14 ${padT + plotH / 2})`}
          className="fill-slate-600 font-mono text-[9.5px] font-semibold"
        >
          {yLabel}
        </text>

        {/* Data cloud */}
        {points.map((pt, i) => (
          <circle
            key={i}
            cx={sx(pt.x)}
            cy={sy(pt.y)}
            r="3.2"
            fill={accentColor}
            fillOpacity="0.6"
          />
        ))}

        {/* Regression trendline */}
        <motion.line
          x1={sx(trendLine.x1)}
          y1={sy(trendLine.y1)}
          x2={sx(trendLine.x2)}
          y2={sy(trendLine.y2)}
          stroke="#0B1528"
          strokeWidth="2.2"
          strokeDasharray="6 4"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        />
      </svg>
    </div>
  );
}

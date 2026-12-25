"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG = "Caso Studio Longitudinale ATP · N = 62 Match (55 GPS Outdoor)";
const SOURCE_CAPTION = "Fonte dati: MOV3 Project S.r.l. — Direzione Scientifica (2026)";

type SurfaceKey = "hard" | "clay" | "grass";

const SURFACE_META: Record<
  SurfaceKey,
  {
    name: string;
    short: string;
    color: string;
    bgSoft: string;
    borderSoft: string;
    textAccent: string;
    nGps: string;
    nImu: string;
    duration: string;
  }
> = {
  hard: {
    name: "Cemento (Hard)",
    short: "Hard",
    color: "#185CFF",
    bgSoft: "bg-blue-50/70",
    borderSoft: "border-blue-200",
    textAccent: "text-[#185CFF]",
    nGps: "n = 28 Outdoor",
    nImu: "n = 35 (28 Out + 7 In)",
    duration: "123,1 min (GPS) · 119,4 min (IMU)",
  },
  clay: {
    name: "Terra Rossa (Clay)",
    short: "Clay",
    color: "#EA580C",
    bgSoft: "bg-orange-50/70",
    borderSoft: "border-orange-200",
    textAccent: "text-orange-700",
    nGps: "n = 20 Outdoor",
    nImu: "n = 20",
    duration: "106,8 min",
  },
  grass: {
    name: "Erba (Grass · 3 su 5)",
    short: "Grass",
    color: "#059669",
    bgSoft: "bg-emerald-50/70",
    borderSoft: "border-emerald-200",
    textAccent: "text-emerald-700",
    nGps: "n = 7 Slam",
    nImu: "n = 7 Slam",
    duration: "149,4 min",
  },
};

/* -------------------------------------------------------------------------- */
/* CHART 1 — Confronto GPS Hard vs Clay vs Grass: Densità vs Volume           */
/* -------------------------------------------------------------------------- */
type GpsViewMode = "density" | "volume";

interface GpsMetricRow {
  label: string;
  unit: string;
  maxScale: number;
  values: Record<SurfaceKey, { num: number; display: string; highlight?: boolean }>;
  note: string;
}

const GPS_DENSITY_METRICS: GpsMetricRow[] = [
  {
    label: "Densità Locomotoria",
    unit: "m/min",
    maxScale: 52,
    values: {
      hard: { num: 43.3, display: "43,3" },
      clay: { num: 45.9, display: "45,9", highlight: true },
      grass: { num: 44.8, display: "44,8" },
    },
    note: "Massimo ritmo di spostamento al minuto su Terra Rossa (+6,0% vs Hard).",
  },
  {
    label: "Densità HML (>25,5 W/kg)",
    unit: "m/min",
    maxScale: 6,
    values: {
      hard: { num: 4.17, display: "4,17" },
      clay: { num: 5.08, display: "5,08", highlight: true },
      grass: { num: 4.36, display: "4,36" },
    },
    note: "Terra Rossa +21,8% rispetto al Cemento: scambi lunghi e ripartenze reiterate.",
  },
  {
    label: "Densità VHML (>50 W/kg)",
    unit: "m/min",
    maxScale: 2.5,
    values: {
      hard: { num: 1.72, display: "1,72" },
      clay: { num: 2.06, display: "2,06", highlight: true },
      grass: { num: 1.84, display: "1,84" },
    },
    note: "Picco di densità metabolica estrema al minuto su Clay (+19,8% vs Hard).",
  },
  {
    label: "Quota HML su Distanza Totale",
    unit: "% dist.",
    maxScale: 13,
    values: {
      hard: { num: 9.4, display: "9,4%" },
      clay: { num: 11.0, display: "11,0%", highlight: true },
      grass: { num: 9.8, display: "9,8%" },
    },
    note: "Su Terra Rossa oltre 1 metro su 9 viene percorso in fascia ad alta potenza metabolica.",
  },
];

const GPS_VOLUME_METRICS: GpsMetricRow[] = [
  {
    label: "Distanza Totale Media",
    unit: "m / match",
    maxScale: 7500,
    values: {
      hard: { num: 5294, display: "5.294 m" },
      clay: { num: 4890, display: "4.890 m" },
      grass: { num: 6755, display: "6.755 m", highlight: true },
    },
    note: "Effetto formato Slam 3 su 5 (149,4 min): +38,1% rispetto a Clay e +27,6% vs Hard.",
  },
  {
    label: "Distanza HML (>25,5 W/kg)",
    unit: "m / match",
    maxScale: 750,
    values: {
      hard: { num: 506, display: "506 m" },
      clay: { num: 547, display: "547 m" },
      grass: { num: 658, display: "658 m", highlight: true },
    },
    note: "Nonostante 16 min in meno di Hard, Clay supera comunque Hard in HML assoluto (547 vs 506 m).",
  },
  {
    label: "Distanza VHML (>50 W/kg)",
    unit: "m / match",
    maxScale: 320,
    values: {
      hard: { num: 209, display: "209 m" },
      clay: { num: 221, display: "221 m" },
      grass: { num: 279, display: "279 m", highlight: true },
    },
    note: "L'Erba Slam accumula il massimo volume assoluto in potenza metabolica estrema (279 m).",
  },
  {
    label: "Durata Media Match Outdoor",
    unit: "min",
    maxScale: 170,
    values: {
      hard: { num: 123.1, display: "123,1'" },
      clay: { num: 106.8, display: "106,8'" },
      grass: { num: 149.4, display: "149,4'", highlight: true },
    },
    note: "Durata media determinata dal formato 3 set su 5 su Erba contro 2 su 3 prevalente su Hard/Clay.",
  },
];

export function Chart1GpsSurfaceComparison() {
  const [mode, setMode] = useState<GpsViewMode>("density");
  const rows = mode === "density" ? GPS_DENSITY_METRICS : GPS_VOLUME_METRICS;

  return (
    <ResearchChartShell
      code="1"
      title="Profilo Satellitare GPS per Superficie (N = 55 Match Outdoor)"
      subtitle={
        mode === "density"
          ? "Metriche relativizzate al minuto: isolano l'effetto puro della superficie (primato Terra Rossa)"
          : "Volumi cumulativi per singolo match: riflettono l'effetto combinato Superficie × Formato 3 su 5 (primato Erba Slam)"
      }
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode("density")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === "density"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Densità / min (Effetto Terreno)
          </button>
          <button
            type="button"
            onClick={() => setMode("volume")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === "volume"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Volume Assoluto (Effetto Formato)
          </button>
        </div>
      }
    >
      {/* Legend */}
      <div className="mb-5 flex flex-wrap items-center gap-4 text-xs">
        {(["hard", "clay", "grass"] as SurfaceKey[]).map((key) => {
          const s = SURFACE_META[key];
          return (
            <div key={key} className="flex items-center gap-2">
              <span
                className="h-3 w-3 rounded-sm"
                style={{ backgroundColor: s.color }}
              />
              <span className="font-semibold text-slate-800">{s.name}</span>
              <span className="font-mono text-[11px] text-slate-400">
                ({s.nGps})
              </span>
            </div>
          );
        })}
      </div>

      {/* Grouped Horizontal SVG Bars */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
        {rows.map((row) => (
          <div
            key={row.label}
            className="rounded-xl border border-slate-200 bg-slate-50/50 p-4"
          >
            <div className="mb-3 flex items-baseline justify-between gap-2">
              <p className="text-xs font-bold text-slate-900">{row.label}</p>
              <span className="font-mono text-[10px] font-semibold uppercase text-slate-400">
                {row.unit}
              </span>
            </div>

            <div className="space-y-2.5">
              {(["hard", "clay", "grass"] as SurfaceKey[]).map((key) => {
                const s = SURFACE_META[key];
                const v = row.values[key];
                const pct = Math.min(100, (v.num / row.maxScale) * 100);
                return (
                  <div key={key} className="space-y-1">
                    <div className="flex items-center justify-between text-[11px]">
                      <span className="font-medium text-slate-600">
                        {s.short}
                      </span>
                      <span
                        className={`font-mono font-bold ${
                          v.highlight ? s.textAccent : "text-slate-700"
                        }`}
                      >
                        {v.display}
                        {v.highlight ? " ★" : ""}
                      </span>
                    </div>
                    <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200/80">
                      <motion.div
                        key={`${mode}-${row.label}-${key}`}
                        initial={{ width: 0 }}
                        animate={{ width: `${pct}%` }}
                        transition={{ duration: 0.45, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{
                          backgroundColor: s.color,
                          opacity: v.highlight ? 1 : 0.72,
                        }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-3 text-[11px] leading-relaxed text-slate-500">
              {row.note}
            </p>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Firma Meccanica Triassiale IMU (N = 62 Match)                    */
/* -------------------------------------------------------------------------- */
type ImuFocus = "workrate" | "zones" | "decel";

const IMU_DATA: Record<
  SurfaceKey,
  {
    tlTotal: number;
    tlPerMin: number;
    tlHighPct: number;
    tlMedPct: number;
    tlLowPct: number;
    highDecel: number;
    highDecelPerMin: number;
    signature: string;
  }
> = {
  hard: {
    tlTotal: 2999,
    tlPerMin: 25.5,
    tlHighPct: 25.4,
    tlMedPct: 34.1,
    tlLowPct: 40.5,
    highDecel: 173.5,
    highDecelPerMin: 1.45,
    signature: "Picco assoluto di impatti >1,5 g (25,4% TL High): arresti secchi ad alto attrito.",
  },
  clay: {
    tlTotal: 2975,
    tlPerMin: 27.6,
    tlHighPct: 24.8,
    tlMedPct: 35.6,
    tlLowPct: 39.6,
    highDecel: 167.7,
    highDecelPerMin: 1.57,
    signature: "Massimo Workrate meccanico (27,6 TL/min) e massima densità di frenate (1,57/min).",
  },
  grass: {
    tlTotal: 3676,
    tlPerMin: 25.3,
    tlHighPct: 20.2,
    tlMedPct: 36.8,
    tlLowPct: 43.0,
    highDecel: 198.4,
    highDecelPerMin: 1.33,
    signature: "Volumi cumulati massimi (3.676 AU · 198,4 frenate) con shift su fascia Medium (36,8%).",
  },
};

export function Chart2ImuSurfaceSignature() {
  const [focus, setFocus] = useState<ImuFocus>("zones");

  return (
    <ResearchChartShell
      code="2"
      title="La Firma Meccanica Triassiale IMU delle 3 Superfici (N = 62 Match)"
      subtitle="Accelerometria 3D inclusi i 7 match Hard Indoor: densità meccanica, distribuzione delle zone di carico (>1,5 g vs Medium) e frenate ad alta intensità (−0,85 G ≥ 0,5 s)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          {(
            [
              { id: "zones", label: "TL% High vs Medium" },
              { id: "workrate", label: "Workrate (TL/min)" },
              { id: "decel", label: "Frenate HI & AU" },
            ] as { id: ImuFocus; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFocus(tab.id)}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                focus === tab.id
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      }
    >
      {/* Visual SVG Panel */}
      <div className="mb-5 rounded-xl border border-slate-200 bg-[#0B1528] p-4 sm:p-5">
        {focus === "zones" && (
          <div>
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
                Ripartizione % del Training Load 3D per fascia di magnitudine
              </p>
              <div className="flex items-center gap-3 font-mono text-[10px] text-slate-300">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
                  TL High (&gt;1,5 g)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-amber-400" />
                  TL Medium
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-sm bg-slate-600" />
                  TL Low
                </span>
              </div>
            </div>

            <div className="space-y-4">
              {(["hard", "clay", "grass"] as SurfaceKey[]).map((key) => {
                const s = SURFACE_META[key];
                const d = IMU_DATA[key];
                return (
                  <div key={key} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-semibold text-white">
                        {s.name}{" "}
                        <span className="font-mono text-[10px] text-slate-400">
                          ({s.nImu})
                        </span>
                      </span>
                      <span className="font-mono text-xs text-slate-200">
                        High{" "}
                        <strong className="text-rose-400">
                          {d.tlHighPct.toFixed(1).replace(".", ",")}%
                        </strong>{" "}
                        · Med{" "}
                        <strong className="text-amber-300">
                          {d.tlMedPct.toFixed(1).replace(".", ",")}%
                        </strong>
                      </span>
                    </div>
                    <div className="flex h-6 w-full overflow-hidden rounded-lg bg-slate-800">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${d.tlHighPct}%` }}
                        transition={{ duration: 0.45 }}
                        className="flex items-center justify-center bg-rose-500 font-mono text-[10px] font-bold text-white"
                      >
                        {d.tlHighPct.toFixed(1).replace(".", ",")}%
                      </motion.div>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${d.tlMedPct}%` }}
                        transition={{ duration: 0.45, delay: 0.05 }}
                        className="flex items-center justify-center bg-amber-400 font-mono text-[10px] font-bold text-slate-950"
                      >
                        {d.tlMedPct.toFixed(1).replace(".", ",")}%
                      </motion.div>
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${d.tlLowPct}%` }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className="flex items-center justify-center bg-slate-600/90 font-mono text-[10px] font-medium text-slate-200"
                      >
                        {d.tlLowPct.toFixed(1).replace(".", ",")}%
                      </motion.div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {focus === "workrate" && (
          <div>
            <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
              Workrate Meccanico al Minuto (TL/min) & Densità Frenate HI (eventi/min)
            </p>
            <svg viewBox="0 0 600 190" className="w-full">
              {[0, 10, 20, 30].map((tick) => {
                const y = 152 - (tick / 32) * 124;
                return (
                  <g key={tick}>
                    <line
                      x1="48"
                      y1={y}
                      x2="575"
                      y2={y}
                      stroke="#1E293B"
                      strokeDasharray="3 3"
                    />
                    <text
                      x="40"
                      y={y + 4}
                      textAnchor="end"
                      fill="#94A3B8"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {tick}
                    </text>
                  </g>
                );
              })}
              {(["hard", "clay", "grass"] as SurfaceKey[]).map((key, idx) => {
                const s = SURFACE_META[key];
                const d = IMU_DATA[key];
                const x = 110 + idx * 170;
                const barH = (d.tlPerMin / 32) * 124;
                const y = 152 - barH;
                const isMax = key === "clay";
                return (
                  <g key={key}>
                    <motion.rect
                      initial={{ height: 0, y: 152 }}
                      animate={{ height: barH, y }}
                      transition={{ duration: 0.45 }}
                      x={x}
                      width="74"
                      rx="6"
                      fill={s.color}
                      opacity={isMax ? 1 : 0.8}
                    />
                    <text
                      x={x + 37}
                      y={y - 8}
                      textAnchor="middle"
                      fill={isMax ? "#FDBA74" : "#E2E8F0"}
                      fontSize="12"
                      fontWeight="700"
                      fontFamily="monospace"
                    >
                      {d.tlPerMin.toFixed(1).replace(".", ",")} TL/min
                    </text>
                    <text
                      x={x + 37}
                      y="170"
                      textAnchor="middle"
                      fill="#FFFFFF"
                      fontSize="11"
                      fontWeight="600"
                    >
                      {s.short}
                    </text>
                    <text
                      x={x + 37}
                      y="184"
                      textAnchor="middle"
                      fill="#94A3B8"
                      fontSize="10"
                      fontFamily="monospace"
                    >
                      {d.highDecelPerMin.toFixed(2).replace(".", ",")} frenate/min
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>
        )}

        {focus === "decel" && (
          <div>
            <p className="mb-4 font-mono text-[11px] font-bold uppercase tracking-wider text-sky-300">
              Volume Meccanico Cumulato (AU) & Frenate ad Alta Intensità per Match (−0,85 G ≥ 0,5 s)
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              {(["hard", "clay", "grass"] as SurfaceKey[]).map((key) => {
                const s = SURFACE_META[key];
                const d = IMU_DATA[key];
                const isMax = key === "grass";
                return (
                  <div
                    key={key}
                    className={`rounded-lg border p-3.5 ${
                      isMax
                        ? "border-emerald-400/50 bg-emerald-950/40"
                        : "border-slate-700 bg-slate-900/70"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-white">
                        {s.short}
                      </span>
                      {isMax && (
                        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                          MAX VOLUME
                        </span>
                      )}
                    </div>
                    <p
                      className="mt-2 font-mono text-2xl font-extrabold"
                      style={{ color: isMax ? "#34D399" : "#E2E8F0" }}
                    >
                      {d.tlTotal.toLocaleString("it-IT")} AU
                    </p>
                    <p className="mt-0.5 font-mono text-[11px] text-slate-400">
                      Training Load 3D / match
                    </p>
                    <div className="mt-3 border-t border-slate-700/80 pt-2.5">
                      <p className="font-mono text-lg font-bold text-white">
                        {d.highDecel.toFixed(1).replace(".", ",")}{" "}
                        <span className="text-xs font-normal text-slate-400">
                          High Decel
                        </span>
                      </p>
                      <p className="font-mono text-[10px] text-slate-400">
                        Durata media: {s.duration}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* 3 Surface Summary Cards */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
        {(["hard", "clay", "grass"] as SurfaceKey[]).map((key) => {
          const s = SURFACE_META[key];
          const d = IMU_DATA[key];
          return (
            <div
              key={key}
              className={`rounded-xl border p-3.5 ${s.borderSoft} ${s.bgSoft}`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className={`text-xs font-bold ${s.textAccent}`}>{s.name}</p>
                <span className="font-mono text-[10px] text-slate-500">
                  {s.nImu}
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[11px] font-semibold text-slate-800">
                {key === "hard" && "25,4% High · 25,5 TL/min · 173,5 Decel"}
                {key === "clay" && "27,6 TL/min MAX · 24,8% High · 167,7 Decel"}
                {key === "grass" && "3.676 AU MAX · 20,2% High / 36,8% Med · 198,4 Decel"}
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-600">
                {d.signature}
              </p>
            </div>
          );
        })}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Le Invarianti Competitive & Il Salto 4:1 Allenamento -> Match    */
/* -------------------------------------------------------------------------- */
const CONTEXT_SERIES = [
  { id: "base", label: "Tennis Base", rec: 82.6, ratio: 20.9, isMatch: false },
  { id: "medhigh", label: "Med/High", rec: 81.7, ratio: 29.0, isMatch: false },
  { id: "hard", label: "Hard", rec: 74.8, ratio: 40.3, isMatch: true },
  { id: "clay", label: "Clay", rec: 75.0, ratio: 40.3, isMatch: true },
  { id: "grass", label: "Grass", rec: 75.0, ratio: 42.0, isMatch: true },
];

export function Chart3AtpInvariantsAndGap() {
  const [selectedMetric, setSelectedMetric] = useState<"both" | "rec" | "ratio">("both");

  return (
    <ResearchChartShell
      code="3"
      title="Le Due Invarianti Competitive ATP & Il Salto Non-Lineare 4:1 (N = 196 Sessioni)"
      subtitle="A sinistra: costanza granitica in partita di Recovery <5 W/kg (~75%) e Ratio VHML/HML (~40–42%) rispetto agli allenamenti. A destra: il moltiplicatore 4:1 della fascia TL High >1,5 g."
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          {(
            [
              { id: "both", label: "Entrambe" },
              { id: "rec", label: "Recovery <5W" },
              { id: "ratio", label: "Ratio VHML/HML" },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setSelectedMetric(btn.id)}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                selectedMetric === btn.id
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Panel: Dual Invariant Lines */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/60 p-4 lg:col-span-7">
          <p className="mb-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-700">
            Allenamento vs Match ATP — Le 2 Costanti Strutturali
          </p>
          <svg viewBox="0 0 460 220" className="w-full">
            {/* Match Zone Highlight */}
            <rect
              x="212"
              y="18"
              width="232"
              height="164"
              rx="8"
              fill="#185CFF"
              opacity="0.06"
            />
            <text
              x="328"
              y="32"
              textAnchor="middle"
              fill="#185CFF"
              fontSize="9.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              ZONA MATCH ATP (INVARIANTI)
            </text>

            {/* Horizontal Gridlines */}
            {[20, 40, 60, 80].map((v) => {
              const y = 180 - ((v - 10) / 80) * 148;
              return (
                <g key={v}>
                  <line
                    x1="40"
                    y1={y}
                    x2="444"
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="34"
                    y={y + 3}
                    textAnchor="end"
                    fill="#64748B"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {v}%
                  </text>
                </g>
              );
            })}

            {/* Recovery Line */}
            {(selectedMetric === "both" || selectedMetric === "rec") && (
              <>
                <polyline
                  fill="none"
                  stroke="#0F172A"
                  strokeWidth="2.4"
                  points={CONTEXT_SERIES.map((d, i) => {
                    const x = 76 + i * 86;
                    const y = 180 - ((d.rec - 10) / 80) * 148;
                    return `${x},${y.toFixed(1)}`;
                  }).join(" ")}
                />
                {CONTEXT_SERIES.map((d, i) => {
                  const x = 76 + i * 86;
                  const y = 180 - ((d.rec - 10) / 80) * 148;
                  return (
                    <g key={`rec-${d.id}`}>
                      <circle
                        cx={x}
                        cy={y}
                        r="4.5"
                        fill={d.isMatch ? "#0F172A" : "#FFFFFF"}
                        stroke="#0F172A"
                        strokeWidth="2"
                      />
                      <text
                        x={x}
                        y={y - 9}
                        textAnchor="middle"
                        fill="#0F172A"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        {d.rec.toFixed(1).replace(".", ",")}%
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {/* Ratio VHML/HML Line */}
            {(selectedMetric === "both" || selectedMetric === "ratio") && (
              <>
                <polyline
                  fill="none"
                  stroke="#185CFF"
                  strokeWidth="2.6"
                  points={CONTEXT_SERIES.map((d, i) => {
                    const x = 76 + i * 86;
                    const y = 180 - ((d.ratio - 10) / 80) * 148;
                    return `${x},${y.toFixed(1)}`;
                  }).join(" ")}
                />
                {CONTEXT_SERIES.map((d, i) => {
                  const x = 76 + i * 86;
                  const y = 180 - ((d.ratio - 10) / 80) * 148;
                  return (
                    <g key={`ratio-${d.id}`}>
                      <circle
                        cx={x}
                        cy={y}
                        r="4.5"
                        fill={d.isMatch ? "#185CFF" : "#FFFFFF"}
                        stroke="#185CFF"
                        strokeWidth="2"
                      />
                      <text
                        x={x}
                        y={y + 15}
                        textAnchor="middle"
                        fill="#185CFF"
                        fontSize="9.5"
                        fontWeight="700"
                        fontFamily="monospace"
                      >
                        {d.ratio.toFixed(1).replace(".", ",")}%
                      </text>
                    </g>
                  );
                })}
              </>
            )}

            {/* X-Axis Labels */}
            {CONTEXT_SERIES.map((d, i) => {
              const x = 76 + i * 86;
              return (
                <text
                  key={`x-${d.id}`}
                  x={x}
                  y="204"
                  textAnchor="middle"
                  fill={d.isMatch ? "#0F172A" : "#64748B"}
                  fontSize="10"
                  fontWeight={d.isMatch ? "700" : "500"}
                >
                  {d.label}
                </text>
              );
            })}
          </svg>

          <div className="mt-2 flex flex-wrap gap-4 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-700">
              <span className="h-2.5 w-2.5 rounded-full bg-slate-900" />
              Recovery &lt;5 W/kg (Match: ~75,0% · W:R 1:3)
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-[#185CFF]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#185CFF]" />
              Ratio VHML/HML (Match: 40,3%–42,0%)
            </span>
          </div>
        </div>

        {/* Right Panel: 4:1 Non-Linear Jump */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white lg:col-span-5">
          <div>
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-rose-400">
              Effetto Non-Lineare 4:1 · Fascia TL High (&gt;1,5 g)
            </p>
            <p className="mt-1 text-xs leading-relaxed text-slate-300">
              A parità di <code className="text-sky-300">TL/min</code> medio (
              <strong>25,9</strong> Training Med/High vs <strong>26,2</strong>{" "}
              Match), cambia radicalmente la frazione di carico ad alta magnitudine:
            </p>
          </div>

          <div className="my-4 space-y-4">
            {/* Training Med/High */}
            <div className="rounded-lg border border-slate-700/80 bg-slate-900/70 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-slate-200">
                  Allenamento Med/High
                </span>
                <span className="font-mono text-[11px] text-slate-400">
                  25,9 TL/min · 46,0% Med
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-400">
                    <span>Tempo in fascia &gt;1,5 g</span>
                    <span>2,8%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: "11%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-300">
                    <span>Carico TL High generato</span>
                    <span className="font-bold text-amber-300">10,9%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: "44%" }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Match ATP */}
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/30 p-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-bold text-white">Match Ufficiale ATP</span>
                <span className="font-mono text-[11px] text-rose-300">
                  26,2 TL/min · Rapporto 4:1
                </span>
              </div>
              <div className="mt-2.5 space-y-2">
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-slate-300">
                    <span>Tempo in fascia &gt;1,5 g</span>
                    <span className="font-bold text-sky-300">6,0%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-sky-400"
                      style={{ width: "24%" }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-[10px] text-white">
                    <span>Carico TL High generato</span>
                    <span className="font-bold text-rose-400">24,6%</span>
                  </div>
                  <div className="mt-1 h-2 w-full rounded-full bg-slate-800">
                    <div
                      className="h-full rounded-full bg-rose-500"
                      style={{ width: "98%" }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          <p className="font-mono text-[10px] leading-relaxed text-slate-400">
            Il 6% del tempo di gara produce 1/4 dell&apos;intero stress meccanico
            strutturale (moltiplicatore ~4,1×).
          </p>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Guida Operativa alle 3 Transizioni Stagionali ATP                */
/* -------------------------------------------------------------------------- */
type TransitionKey = "to-clay" | "to-grass" | "to-hard";

const TRANSITIONS: Record<
  TransitionKey,
  {
    title: string;
    shortTab: string;
    accentColor: string;
    badgeBg: string;
    deltas: { label: string; value: string }[];
    biomechanicalShift: string;
    onCourt: string[];
    strengthAndCond: string[];
    watchOut: string;
  }
> = {
  "to-clay": {
    title: "Transizione verso Terra Rossa (Hard → Clay)",
    shortTab: "Hard → Clay",
    accentColor: "#EA580C",
    badgeBg: "bg-orange-50 text-orange-800 border-orange-200",
    deltas: [
      { label: "Workrate Meccanico", value: "+8,2% (27,6 TL/min)" },
      { label: "Densità HML", value: "+21,8% (5,08 m/min)" },
      { label: "Frequenza Frenate HI", value: "1,57 frenate/min" },
    ],
    biomechanicalShift:
      "Scambi più prolungati, angoli aperti e frenata in scivolata controllata: diminuisce lievemente la quota di arresti secchi ma sale drasticamente la pressione metabolica e meccanica per singolo minuto di gioco.",
    onCourt: [
      "Ridurre progressivamente i recuperi passivi negli sparring, portando Recovery <5 W/kg dall'82% verso la fascia target di gara (75%).",
      "Inserire blocchi di punti ripetuti ad alta densità per replicare cluster HML >25,5 W/kg e VHML >50 W/kg con Ratio ~40%.",
      "Integrare progressioni tecniche di ingresso e uscita dalla scivolata in open-stance su terra battuta.",
    ],
    strengthAndCond: [
      "Condizionamento eccentrico ad ampio ROM di adduttori, glutei e ischiocrurali per sostenere la fase di scivolata prolungata.",
      "Lavori metabolici lattacidi/alattacidi ad alta ripetibilità (Repeated High-Intensity Effort) su finestre 1:3.",
    ],
    watchOut:
      "Monitorare la tolleranza di adduttori e distretto pubico-inguinale nelle prime 2 settimane di transizione: l'aumento di +22% in HML/min eleva rapidamente la fatica cumulativa.",
  },
  "to-grass": {
    title: "Transizione verso Erba / Slam 3 su 5 (Clay → Grass)",
    shortTab: "Clay → Grass",
    accentColor: "#059669",
    badgeBg: "bg-emerald-50 text-emerald-800 border-emerald-200",
    deltas: [
      { label: "Volume Meccanico Totale", value: "+23,6% (3.676 AU)" },
      { label: "Frenate HI Cumulate", value: "198,4 / match" },
      { label: "Quota TL Medium", value: "36,8% (Baricentro basso)" },
    ],
    biomechanicalShift:
      "Rimbalzo basso e rapido unito al formato Slam al meglio dei 5 set (media 149,4 min): cala la frazione percentuale >1,5 g (20,2%), ma esplodono i volumi cumulativi e la tensione isometrico-eccentrica in flessione profonda.",
    onCourt: [
      "Simulare blocchi di tenuta su durate estese (>140–150 min) per abituare la struttura al salto volumetrico dei 5 set (+38% distanza rispetto a Clay).",
      "Allenare il primo passo esplosivo da baricentro ribassato e i micro-aggiustamenti su appoggio a minore attrito.",
      "Mantenere alta la quota di accelerazioni brevi >50 W/kg (VHML/HML ~42% su erba).",
    ],
    strengthAndCond: [
      "Incrementare la capacità di lavoro isometrico-eccentrica a bassi angoli di flessione di ginocchio e anca (quadricipiti, glutei e core anti-flessione).",
      "Rinforzo propriocettivo monopodalico e controllo di caviglia/piede su superfici reattive per stabilizzare l'appoggio rapido.",
    ],
    watchOut:
      "Non sottovalutare il basso TL% High (20,2%): il vero fattore limitante su Erba Slam è l'accumulo volumetrico di quasi 200 frenate intense e 6.755 m per match in postura bassa.",
  },
  "to-hard": {
    title: "Transizione verso Cemento Outdoor/Indoor (Grass/Clay → Hard)",
    shortTab: "→ Cemento (Hard)",
    accentColor: "#185CFF",
    badgeBg: "bg-blue-50 text-[#185CFF] border-blue-200",
    deltas: [
      { label: "Quota TL High (>1,5 g)", value: "25,4% (Picco ATP)" },
      { label: "Frenate HI Secche", value: "173,5 / match (~1,0 s)" },
      { label: "Copertura Indoor", value: "IMU 3D obbligatoria" },
    ],
    biomechanicalShift:
      "L'elevato attrito della resina acrilica elimina lo spazio di scivolata: la dissipazione dell'energia cinetica si concentra in arresti secchi ad alto RFD eccentrico che caricano direttamente i tendini rotulei e achillei.",
    onCourt: [
      "Introdurre nei 10–14 giorni precedenti micro-dosi progressive di arresti laterali secchi e ripartenze brevi su superficie dura.",
      "Nei tornei indoor affidarsi integralmente al canale IMU 3D (Training Load, TL% High e High Decel) dove il segnale GPS non è disponibile.",
      "Dosare il volume totale delle sedute nella settimana di adattamento evitando picchi acuti ravvicinati di High Decel IMU.",
    ],
    strengthAndCond: [
      "Pliometria decelerativa controllata, stiffness reattiva elastica e protocolli orientati a ridurre il Time to Stabilization.",
      "Protocolli isometrici/eccentrici pesanti mirati alla protezione muscolo-tendinea di tendine rotuleo e complesso gastrocnemio-soleo-achilleo.",
    ],
    watchOut:
      "Monitorare i picchi acuti di TL% High (>25%) e High Decel IMU nei primi 10–14 giorni per ridurre il rischio di sovraccarichi tendinei da cambio superficie.",
  },
};

export function Chart4TransitionProtocol() {
  const [active, setActive] = useState<TransitionKey>("to-clay");
  const current = TRANSITIONS[active];

  return (
    <ResearchChartShell
      code="4"
      title="Guida Operativa alle 3 Transizioni Stagionali ATP"
      subtitle="Seleziona la transizione di calendario per visualizzare i delta telemetrici attesi e le prescrizioni operative On-Court & S&C"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          {(["to-clay", "to-grass", "to-hard"] as TransitionKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setActive(key)}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                active === key
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {TRANSITIONS[key].shortTab}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        {/* Header & Delta KPIs */}
        <div className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-center">
          <div>
            <span
              className={`inline-block rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider ${current.badgeBg}`}
            >
              TRANSIZIONE CALENDARIO ATP
            </span>
            <h5 className="mt-1.5 text-base font-bold text-slate-900">
              {current.title}
            </h5>
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {current.deltas.map((d) => (
              <div
                key={d.label}
                className="rounded-lg border border-slate-200 bg-white px-3 py-2"
              >
                <p className="font-mono text-[9.5px] uppercase text-slate-400">
                  {d.label}
                </p>
                <p
                  className="mt-0.5 font-mono text-xs font-bold"
                  style={{ color: current.accentColor }}
                >
                  {d.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Biomechanical Shift */}
        <p className="text-sm leading-relaxed text-slate-700">
          <strong className="text-slate-900">Shift biomeccanico:</strong>{" "}
          {current.biomechanicalShift}
        </p>

        {/* Two Columns: On-Court vs S&C */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="mb-2.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#185CFF]">
              Microciclo On-Court
            </p>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
              {current.onCourt.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#185CFF]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="mb-2.5 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-900">
              Preparazione S&amp;C &amp; Tolleranza al Carico
            </p>
            <ul className="space-y-2 text-xs leading-relaxed text-slate-700">
              {current.strengthAndCond.map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-900" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Clinical Watch-out */}
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 px-4 py-3 text-xs leading-relaxed text-amber-950">
          <strong className="font-mono text-[10.5px] uppercase tracking-wider text-amber-800">
            Focus Gestione Priorità:{" "}
          </strong>
          {current.watchOut}
        </div>
      </div>
    </ResearchChartShell>
  );
}

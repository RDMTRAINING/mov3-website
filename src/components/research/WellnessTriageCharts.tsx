"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG = "Dataset Wellness & RPE · N = 253 Screening (5 Microcicli)";
const SOURCE_CAPTION = "Fonte dati: Di Maio (2021) — RDM";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Scomposizione 6 Sottoscale (n = 76) & Traiettoria 5 Microcicli   */
/* -------------------------------------------------------------------------- */
type Chart1Mode = "subscales" | "blocks";

interface SubscaleRow {
  name: string;
  start: string;
  end: string;
  delta: number;
  deltaDisplay: string;
  sharePct: number;
  behavior: string;
  tag: "phys" | "ceiling" | "sleep";
}

const SUBSCALES: SubscaleRow[] = [
  {
    name: "Body Condition (Indolenzimento)",
    start: "3,84",
    end: "3,24",
    delta: -0.61,
    deltaDisplay: "−0,61",
    sharePct: 40.7,
    behavior: "Peggiora nel 55,3% degli atleti · 1° driver del calo",
    tag: "phys",
  },
  {
    name: "Livelli di Energia",
    start: "3,80",
    end: "3,49",
    delta: -0.32,
    deltaDisplay: "−0,32",
    sharePct: 21.2,
    behavior: "Peggiora nel 43,4% degli atleti · 2° driver del calo",
    tag: "phys",
  },
  {
    name: "Voglia di Allenarsi",
    start: "4,41",
    end: "4,16",
    delta: -0.25,
    deltaDisplay: "−0,25",
    sharePct: 16.8,
    behavior: "Media globale 4,29/5 · Invariata nel 61,8% (Ceiling effect)",
    tag: "ceiling",
  },
  {
    name: "Forza Mentale",
    start: "4,39",
    end: "4,16",
    delta: -0.23,
    deltaDisplay: "−0,23",
    sharePct: 15.4,
    behavior: "Media globale 4,28/5 · Invariata nel 57,9% (Ceiling effect)",
    tag: "ceiling",
  },
  {
    name: "Appetito",
    start: "4,34",
    end: "4,13",
    delta: -0.21,
    deltaDisplay: "−0,21",
    sharePct: 14.1,
    behavior: "Media globale 4,24/5 · Invariato nel 57,9% (Vegetativo)",
    tag: "ceiling",
  },
  {
    name: "Qualità del Sonno",
    start: "3,83",
    end: "3,96",
    delta: 0.13,
    deltaDisplay: "+0,13",
    sharePct: -8.2,
    behavior: "Stabile o migliorata nell'82,9% (Paradosso Giorno 1)",
    tag: "sleep",
  },
];

const MICROCYCLES = [
  { id: "B1", label: "Blocco 1", days: "3 gg", start: 24.07, end: 23.71, delta: "-0,36" },
  { id: "B2", label: "Blocco 2", days: "2 gg", start: 24.35, end: 23.12, delta: "-1,23" },
  { id: "B3", label: "Blocco 3", days: "5 gg", start: 24.06, end: 21.62, delta: "-2,43", highlight: true },
  { id: "B4", label: "Blocco 4", days: "3 gg", start: 25.35, end: 23.53, delta: "-1,82" },
  { id: "B5", label: "Blocco 5", days: "3 gg", start: 24.69, end: 23.46, delta: "-1,23" },
];

export function Chart1SubscalesAndBlocks() {
  const [mode, setMode] = useState<Chart1Mode>("subscales");

  return (
    <ResearchChartShell
      code="1"
      title="Scomposizione delle 6 Sottoscale (n = 76) & Curva dei 5 Microcicli"
      subtitle={
        mode === "subscales"
          ? "Contributo % al decadimento netto (Δ medio −1,49 pt): Body Condition (40,7%) + Energia (21,2%) spiegano il 61,9% del calo"
          : "Media squadra bonificata Giorno 1 vs Ultimo Giorno su 5 blocchi collegiali (picco di calo −2,43 pt sul blocco da 5 giorni)"
      }
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMode("subscales")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === "subscales"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            6 Sottoscale (% Calo)
          </button>
          <button
            type="button"
            onClick={() => setMode("blocks")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              mode === "blocks"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            5 Microcicli (G1 → Fine)
          </button>
        </div>
      }
    >
      {mode === "subscales" ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
              Sottoscale Fisiche Sensibili (61,9% del calo)
            </span>
            <span className="inline-flex items-center gap-1.5 font-medium text-slate-600">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-400" />
              Item Psico-Motivazionali / Vegetativi (Ceiling Effect)
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
              Qualità Sonno (Controtendenza +0,13)
            </span>
          </div>

          <div className="space-y-3">
            {SUBSCALES.map((row) => {
              const barColor =
                row.tag === "phys"
                  ? "#E11D48"
                  : row.tag === "sleep"
                  ? "#059669"
                  : "#94A3B8";
              const widthPct = Math.min(100, (Math.abs(row.sharePct) / 45) * 100);
              return (
                <div
                  key={row.name}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 p-3.5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <span className="text-xs font-bold text-slate-900">
                      {row.name}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-xs">
                      <span className="text-slate-500">
                        {row.start} → {row.end}
                      </span>
                      <span
                        className="font-bold"
                        style={{ color: barColor }}
                      >
                        Δ {row.deltaDisplay} (
                        {row.sharePct > 0
                          ? `${row.sharePct.toFixed(1).replace(".", ",")}% calo`
                          : "migliorata"}
                        )
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${widthPct}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full rounded-full"
                      style={{ backgroundColor: barColor }}
                    />
                  </div>
                  <p className="mt-1.5 text-[11px] text-slate-500">
                    {row.behavior}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 sm:p-5">
          <p className="mb-3 font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
            Punteggio Totale Medio (/30) — Giorno 1 vs Ultimo Giorno di Microciclo
          </p>
          <svg viewBox="0 0 600 215" className="w-full">
            {[20, 22, 24, 26].map((tick) => {
              const y = 172 - ((tick - 19) / 8) * 140;
              return (
                <g key={tick}>
                  <line
                    x1="44"
                    y1={y}
                    x2="578"
                    y2={y}
                    stroke="#1E293B"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="36"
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

            {MICROCYCLES.map((m, idx) => {
              const cx = 96 + idx * 104;
              const startH = ((m.start - 19) / 8) * 140;
              const endH = ((m.end - 19) / 8) * 140;
              const startY = 172 - startH;
              const endY = 172 - endH;
              return (
                <g key={m.id}>
                  <motion.rect
                    initial={{ height: 0, y: 172 }}
                    animate={{ height: startH, y: startY }}
                    transition={{ duration: 0.4 }}
                    x={cx - 28}
                    width="24"
                    rx="4"
                    fill="#38BDF8"
                  />
                  <motion.rect
                    initial={{ height: 0, y: 172 }}
                    animate={{ height: endH, y: endY }}
                    transition={{ duration: 0.4, delay: 0.08 }}
                    x={cx + 2}
                    width="24"
                    rx="4"
                    fill={m.highlight ? "#F43F5E" : "#185CFF"}
                  />
                  <text
                    x={cx - 16}
                    y={startY - 6}
                    textAnchor="middle"
                    fill="#BAE6FD"
                    fontSize="9"
                    fontFamily="monospace"
                  >
                    {m.start.toFixed(2).replace(".", ",")}
                  </text>
                  <text
                    x={cx + 14}
                    y={endY - 6}
                    textAnchor="middle"
                    fill={m.highlight ? "#FDA4AF" : "#93C5FD"}
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {m.end.toFixed(2).replace(".", ",")}
                  </text>
                  <text
                    x={cx - 1}
                    y="190"
                    textAnchor="middle"
                    fill="#FFFFFF"
                    fontSize="10.5"
                    fontWeight="600"
                  >
                    {m.label} ({m.days})
                  </text>
                  <text
                    x={cx - 1}
                    y="204"
                    textAnchor="middle"
                    fill={m.highlight ? "#FB7185" : "#94A3B8"}
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    Δ {m.delta} pt
                  </text>
                </g>
              );
            })}
          </svg>
          <div className="mt-2 flex flex-wrap gap-4 font-mono text-[10.5px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" />
              Giorno 1 (Ingresso)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" />
              Ultimo Giorno (2–3 gg)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
              Blocco Lungo 5 gg (−2,43 pt)
            </span>
          </div>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Paradosso Sonno Giorno 1 vs 2+ & Scatter Ore vs Qualità (r=0,34) */
/* -------------------------------------------------------------------------- */
const SLEEP_SCATTER_POINTS: { h: number; q: number; flag?: "dissoc" | "deprived" }[] = [
  { h: 4.5, q: 2, flag: "deprived" },
  { h: 5.0, q: 2, flag: "deprived" },
  { h: 5.0, q: 3, flag: "deprived" },
  { h: 5.5, q: 2, flag: "deprived" },
  { h: 5.5, q: 3, flag: "deprived" },
  { h: 6.0, q: 2, flag: "deprived" },
  { h: 6.0, q: 3, flag: "deprived" },
  { h: 6.0, q: 4, flag: "deprived" },
  { h: 6.5, q: 3 },
  { h: 6.5, q: 4 },
  { h: 7.0, q: 3 },
  { h: 7.0, q: 4 },
  { h: 7.0, q: 4 },
  { h: 7.5, q: 3 },
  { h: 7.5, q: 4 },
  { h: 7.5, q: 4 },
  { h: 7.5, q: 5 },
  { h: 8.0, q: 2, flag: "dissoc" },
  { h: 8.0, q: 3, flag: "dissoc" },
  { h: 8.0, q: 4 },
  { h: 8.0, q: 4 },
  { h: 8.0, q: 5 },
  { h: 8.5, q: 3, flag: "dissoc" },
  { h: 8.5, q: 4 },
  { h: 8.5, q: 5 },
  { h: 9.0, q: 2, flag: "dissoc" },
  { h: 9.0, q: 3, flag: "dissoc" },
  { h: 9.0, q: 4 },
  { h: 9.0, q: 5 },
  { h: 9.5, q: 5 },
];

export function Chart2SleepParadox() {
  return (
    <ResearchChartShell
      code="2"
      title="Paradosso del Sonno d'Ingresso & Dissociazione Quantità vs Qualità (n = 244 Notti)"
      subtitle="A sinistra: crollo degli atleti con sonno insufficiente (≤ 6 h) dopo la prima notte in sede. A destra: correlazione solo moderata (r = +0,34) tra ore dormite e qualità percepita."
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Day 1 vs Day 2+ */}
        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white lg:col-span-5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
            Debito Acuto (≤ 6,0 h) · Giorno 1 vs Giorno 2+
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Media globale: <strong className="text-white">7,51 ± 1,08 h</strong>{" "}
            su 244 notti monitorate.
          </p>

          <div className="mt-5 space-y-5">
            <div className="rounded-lg border border-rose-500/40 bg-rose-950/30 p-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-white">
                  Giorno 1 (Arrivo / Trasferimento)
                </span>
                <span className="font-mono text-xs text-slate-300">
                  Media 7,28 h
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "84%" }}
                    transition={{ duration: 0.5 }}
                    className="h-full rounded-full bg-rose-500"
                  />
                </div>
                <span className="font-mono text-base font-extrabold text-rose-400">
                  25,3%
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-rose-200/80">
                1 atleta su 4 dorme ≤ 6,0 h (minimi 4,0–5,0 h)
              </p>
            </div>

            <div className="rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-3.5">
              <div className="flex items-baseline justify-between">
                <span className="text-xs font-bold text-white">
                  Giorno 2–3 (Routine in Sede)
                </span>
                <span className="font-mono text-xs text-slate-300">
                  Media 7,68–7,70 h
                </span>
              </div>
              <div className="mt-2.5 flex items-center gap-3">
                <div className="h-4 flex-1 overflow-hidden rounded-full bg-slate-800">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "14%" }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="h-full rounded-full bg-emerald-400"
                  />
                </div>
                <span className="font-mono text-base font-extrabold text-emerald-400">
                  3,8%
                </span>
              </div>
              <p className="mt-1.5 font-mono text-[10px] text-emerald-200/80">
                Riduzione −85% del debito acuto grazie agli orari regolari
              </p>
            </div>
          </div>
        </div>

        {/* Right: Scatter Hours vs Quality */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-7">
          <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-700">
              Ore Dormite vs Qualità Percepita (1–5)
            </p>
            <span className="rounded-full border border-blue-200 bg-blue-50 px-2 py-0.5 font-mono text-[10px] font-bold text-[#185CFF]">
              r = +0,34 (Moderata)
            </span>
          </div>

          <svg viewBox="0 0 420 205" className="w-full">
            {/* Dissociation Highlight Zone (8-9.5h but quality 2-3) */}
            <rect
              x="266"
              y="78"
              width="126"
              height="74"
              rx="8"
              fill="#F59E0B"
              opacity="0.14"
              stroke="#D97706"
              strokeDasharray="4 3"
            />
            <text
              x="329"
              y="92"
              textAnchor="middle"
              fill="#B45309"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              ZONA DISSOCIAZIONE
            </text>
            <text
              x="329"
              y="103"
              textAnchor="middle"
              fill="#B45309"
              fontSize="8"
              fontFamily="monospace"
            >
              8–9h ma qualità 2–3/5
            </text>

            {/* Gridlines Y (1..5) */}
            {[1, 2, 3, 4, 5].map((q) => {
              const y = 166 - ((q - 1) / 4) * 136;
              return (
                <g key={q}>
                  <line
                    x1="40"
                    y1={y}
                    x2="400"
                    y2={y}
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                  <text
                    x="32"
                    y={y + 3}
                    textAnchor="end"
                    fill="#64748B"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {q}/5
                  </text>
                </g>
              );
            })}

            {/* Gridlines X (4..10h) */}
            {[4, 5, 6, 7, 8, 9, 10].map((h) => {
              const x = 44 + ((h - 4) / 6) * 352;
              return (
                <g key={h}>
                  <line
                    x1={x}
                    y1="24"
                    x2={x}
                    y2="166"
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y="182"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {h}h
                  </text>
                </g>
              );
            })}

            {/* Trend Line */}
            <line
              x1="73"
              y1="132"
              x2="375"
              y2="52"
              stroke="#185CFF"
              strokeWidth="1.8"
              strokeDasharray="5 4"
              opacity="0.7"
            />

            {/* Scatter Dots */}
            {SLEEP_SCATTER_POINTS.map((p, i) => {
              const jitterX = ((i % 3) - 1) * 3.2;
              const jitterY = (((i * 7) % 3) - 1) * 3.5;
              const x = 44 + ((p.h - 4) / 6) * 352 + jitterX;
              const y = 166 - ((p.q - 1) / 4) * 136 + jitterY;
              const fill =
                p.flag === "deprived"
                  ? "#E11D48"
                  : p.flag === "dissoc"
                  ? "#D97706"
                  : "#185CFF";
              return (
                <circle
                  key={`${p.h}-${p.q}-${i}`}
                  cx={x}
                  cy={y}
                  r="4.5"
                  fill={fill}
                  opacity="0.85"
                  stroke="#FFFFFF"
                  strokeWidth="1.2"
                />
              );
            })}

            <text
              x="220"
              y="198"
              textAnchor="middle"
              fill="#475569"
              fontSize="9.5"
              fontWeight="600"
            >
              Durata del Sonno (ore effettive)
            </text>
          </svg>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Profili Individuali vs Trappola della Soglia Fissa               */
/* -------------------------------------------------------------------------- */
interface AthleteProfile {
  code: string;
  archetype: string;
  n: number;
  mean: number;
  sd: number;
  min: number;
  max: number;
  pctFive: string;
}

const PROFILES: AthleteProfile[] = [
  {
    code: "Atleta W01",
    archetype: "High-Anchor (Effetto Soffitto)",
    n: 16,
    mean: 27.56,
    sd: 1.36,
    min: 25,
    max: 30,
    pctFive: "63,5% di 5/5",
  },
  {
    code: "Atleta W03",
    archetype: "High-Anchor Regolare",
    n: 13,
    mean: 26.46,
    sd: 1.33,
    min: 24,
    max: 28,
    pctFive: "47,4% di 5/5",
  },
  {
    code: "Atleta W04",
    archetype: "Mid-Anchor Stabile",
    n: 16,
    mean: 23.12,
    sd: 1.71,
    min: 21,
    max: 26,
    pctFive: "10,4% di 5/5",
  },
  {
    code: "Atleta W05",
    archetype: "Dynamic Responder",
    n: 13,
    mean: 20.46,
    sd: 3.15,
    min: 16,
    max: 26,
    pctFive: "Ampia escursione",
  },
  {
    code: "Atleta W02",
    archetype: "Low-Anchor Prudente",
    n: 10,
    mean: 20.3,
    sd: 2.36,
    min: 16,
    max: 23,
    pctFive: "1,7% di 5/5",
  },
];

export function Chart3IndividualBaselines() {
  const [cutoff, setCutoff] = useState<number>(22);

  const scaleX = (val: number) => 132 + ((val - 15) / 16) * 325;

  return (
    <ResearchChartShell
      code="3"
      title="Trappola della Soglia Fissa di Squadra vs Z-Score Individuale"
      subtitle="Seleziona un cut-off fisso (/30) per osservare come fallisca simultaneamente sugli High-Anchors (falsi negativi) e sui Low-Anchors (falsi positivi)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex items-center gap-1 rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <span className="px-2 font-mono text-[10px] text-slate-400">
            Soglia fissa:
          </span>
          {[22, 23, 24, 25].map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setCutoff(val)}
              className={`rounded-md px-2 py-1 font-mono transition-colors ${
                cutoff === val
                  ? "bg-rose-600 text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {val}/30
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/70 p-4">
          <svg viewBox="0 0 600 225" className="w-full min-w-[480px]">
            {/* Scale Gridlines 16..30 */}
            {[16, 18, 20, 22, 24, 26, 28, 30].map((v) => {
              const x = scaleX(v);
              return (
                <g key={v}>
                  <line
                    x1={x}
                    y1="24"
                    x2={x}
                    y2="192"
                    stroke="#E2E8F0"
                    strokeDasharray="3 3"
                  />
                  <text
                    x={x}
                    y="208"
                    textAnchor="middle"
                    fill="#64748B"
                    fontSize="9.5"
                    fontFamily="monospace"
                  >
                    {v}
                  </text>
                </g>
              );
            })}

            {/* Fixed Threshold Line */}
            <line
              x1={scaleX(cutoff)}
              y1="14"
              x2={scaleX(cutoff)}
              y2="194"
              stroke="#E11D48"
              strokeWidth="2.2"
              strokeDasharray="5 3"
            />
            <rect
              x={scaleX(cutoff) - 36}
              y="2"
              width="72"
              height="16"
              rx="4"
              fill="#E11D48"
            />
            <text
              x={scaleX(cutoff)}
              y="13"
              textAnchor="middle"
              fill="#FFFFFF"
              fontSize="9"
              fontWeight="700"
              fontFamily="monospace"
            >
              CUT-OFF {cutoff}/30
            </text>

            {/* Athlete Range Bars */}
            {PROFILES.map((p, idx) => {
              const y = 42 + idx * 34;
              const xMin = scaleX(p.min);
              const xMax = scaleX(p.max);
              const xMean = scaleX(p.mean);
              const zAtCutoff = (cutoff - p.mean) / p.sd;
              const isFalseNeg = zAtCutoff <= -1.5;
              const isFalsePos = zAtCutoff >= 0.5;
              const barColor = isFalseNeg
                ? "#D97706"
                : isFalsePos
                ? "#E11D48"
                : "#185CFF";

              return (
                <g key={p.code}>
                  <text
                    x="6"
                    y={y + 3}
                    fill="#0F172A"
                    fontSize="10.5"
                    fontWeight="700"
                  >
                    {p.code}
                  </text>
                  <text
                    x="6"
                    y={y + 14}
                    fill="#64748B"
                    fontSize="8.5"
                    fontFamily="monospace"
                  >
                    n={p.n} · {p.pctFive}
                  </text>

                  {/* Full range whisker */}
                  <line
                    x1={xMin}
                    y1={y + 4}
                    x2={xMax}
                    y2={y + 4}
                    stroke={barColor}
                    strokeWidth="6"
                    strokeLinecap="round"
                    opacity="0.28"
                  />
                  {/* Mean ± 1 SD bar */}
                  <line
                    x1={scaleX(Math.max(p.min, p.mean - p.sd))}
                    y1={y + 4}
                    x2={scaleX(Math.min(p.max, p.mean + p.sd))}
                    y2={y + 4}
                    stroke={barColor}
                    strokeWidth="6"
                    strokeLinecap="round"
                  />
                  {/* Mean Dot */}
                  <circle
                    cx={xMean}
                    cy={y + 4}
                    r="5"
                    fill="#FFFFFF"
                    stroke={barColor}
                    strokeWidth="2.4"
                  />
                  <text
                    x={xMax + 8}
                    y={y + 7}
                    fill="#334155"
                    fontSize="9"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {p.mean.toFixed(1).replace(".", ",")} (Z@cut:{" "}
                    {zAtCutoff >= 0 ? "+" : ""}
                    {zAtCutoff.toFixed(2).replace(".", ",")})
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Formula & Takeaway */}
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
              Z-SCORE MATTUTINO INDIVIDUALE
            </p>
            <p className="mt-1.5 font-mono text-sm font-bold text-slate-900">
              Z<sub>i,t</sub> = (X<sub>i,t</sub> − μ<sub>i</sub>) / σ
              <sub>i</sub>
            </p>
            <p className="mt-1 text-[11px] text-slate-600">
              Applicato prioritariamente alle sottoscale fisiche{" "}
              <strong>Body Condition</strong> ed <strong>Energia</strong>{" "}
              rispetto alla baseline storica del singolo atleta.
            </p>
          </div>
          <div className="rounded-xl border border-rose-200 bg-rose-50/60 p-3.5 text-xs leading-relaxed text-slate-700">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-rose-700">
              ESEMPIO REALE CON SOGLIA FISSA {cutoff}/30
            </p>
            <p className="mt-1.5 text-[11px] text-slate-700">
              <strong>Atleta W01</strong> a <code>25/30</code> è al proprio{" "}
              <strong>minimo storico (Z = −1,88)</strong> ma risulta verde con
              soglia 22–24; <strong>Atleta W02</strong> a <code>22–23/30</code>{" "}
              è al <strong>picco di prontezza (Z = +0,72 / +1,14)</strong> ma
              verrebbe segnalato in allerta da un cut-off rigido.
            </p>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Matrice Operativa di Triage Mattutino MOV3 (4 Stati)             */
/* -------------------------------------------------------------------------- */
type TriageStateKey = "optimal" | "sleep-debt" | "muscular" | "systemic";

const TRIAGE_STATES: Record<
  TriageStateKey,
  {
    code: string;
    label: string;
    short: string;
    badgeClass: string;
    borderClass: string;
    trigger: string;
    interpretation: string;
    action: string;
  }
> = {
  optimal: {
    code: "STATO 01",
    label: "Readiness Ottimale",
    short: "1. Ottimale",
    badgeClass: "bg-emerald-50 text-emerald-800 border-emerald-200",
    borderClass: "border-emerald-200 bg-emerald-50/40",
    trigger: "Z Body Condition & Energia ≥ −1,0 SD · Sonno > 6,5 h",
    interpretation:
      "Atleta pienamente allineato alla propria baseline neuromuscolare e vegetativa.",
    action:
      "Nessuna restrizione sul piano di lavoro: svolgimento integrale del microciclo collettivo e dei picchi di carico programmati.",
  },
  "sleep-debt": {
    code: "STATO 02",
    label: "Debito Sonno Giorno 1 (Senza Danno Muscolare)",
    short: "2. Debito Sonno G1",
    badgeClass: "bg-sky-50 text-sky-800 border-sky-200",
    borderClass: "border-sky-200 bg-sky-50/40",
    trigger: "Sonno ≤ 6,0 h all'arrivo · Body Condition nella norma (Z ≥ −1,0)",
    interpretation:
      "Deprivazione logistica da trasferimento/sveglia anticipata, non fatica meccanica cumulativa (colpisce il 25,3% della rosa al Giorno 1).",
    action:
      "Non ridurre subito il volume meccanico se non necessario: attivazione neuromuscolare mirata pre-campo, idratazione/caffeina calibrata e protocollo igiene del sonno per normalizzare la notte 2.",
  },
  muscular: {
    code: "STATO 03",
    label: "Calo Selettivo Body Condition (< −1,5 SD)",
    short: "3. Calo Body Condition",
    badgeClass: "bg-amber-50 text-amber-800 border-amber-200",
    borderClass: "border-amber-200 bg-amber-50/40",
    trigger: "Z Body Condition < −1,5 SD · Motivazione/Appetito ancora alti",
    interpretation:
      "Segnale fisico periferico reale spesso mascherato nel punteggio totale /30 dall'effetto soffitto degli item motivazionali.",
    action:
      "Screening fisioterapico rapido pre-campo, verifica localizzata del dolore/indolenzimento e modulazione mirata dei picchi eccentrici o delle accelerazioni massimali nella seduta.",
  },
  systemic: {
    code: "STATO 04",
    label: "Crollo Combinato Body + Energia + Motivazione",
    short: "4. Sovraccarico Sistemico",
    badgeClass: "bg-rose-50 text-rose-800 border-rose-200",
    borderClass: "border-rose-200 bg-rose-50/40",
    trigger: "Z Body & Energia < −1,5 SD + flessione item psico-motivazionali",
    interpretation:
      "Allerta di fatica sistemica accumulata: elevata probabilità di amplificazione dell'RPE interno a parità di carico esterno (r = −0,24 intra-atleta).",
    action:
      "Colloquio diretto staff tecnico-sanitario, taglio selettivo del volume di seduta, priorità a recupero attivo e monitoraggio ravvicinato nella mattina successiva.",
  },
};

export function Chart4TriageMatrix() {
  const [selected, setSelected] = useState<TriageStateKey>("muscular");
  const current = TRIAGE_STATES[selected];

  return (
    <ResearchChartShell
      code="4"
      title="Matrice Operativa di Triage Mattutino MOV3 (Z-Score × Debito Sonno)"
      subtitle="Seleziona uno dei 4 stati pre-seduta per visualizzare i criteri Z-Score e l'azione operativa consigliata allo staff"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(
            ["optimal", "sleep-debt", "muscular", "systemic"] as TriageStateKey[]
          ).map((key) => {
            const st = TRIAGE_STATES[key];
            const isActive = selected === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setSelected(key)}
                className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                  isActive
                    ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                <span
                  className={`block font-mono text-[9.5px] uppercase ${
                    isActive ? "text-blue-100" : "text-slate-400"
                  }`}
                >
                  {st.code}
                </span>
                <span className="mt-0.5 block">{st.short}</span>
              </button>
            );
          })}
        </div>

        <div className={`rounded-xl border p-5 ${current.borderClass}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-base font-extrabold text-slate-900">
              {current.label}
            </h5>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${current.badgeClass}`}
            >
              {current.code}
            </span>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-3">
            <div className="rounded-lg border border-slate-200/80 bg-white p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Criterio Trigger
              </p>
              <p className="mt-1 text-xs font-semibold leading-relaxed text-slate-900">
                {current.trigger}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/80 bg-white p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
                Lettura Fisiologica
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">
                {current.interpretation}
              </p>
            </div>
            <div className="rounded-lg border border-slate-200/80 bg-white p-3.5">
              <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
                Azione Pre-Seduta Staff
              </p>
              <p className="mt-1 text-xs font-medium leading-relaxed text-slate-800">
                {current.action}
              </p>
            </div>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

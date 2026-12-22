"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResearchChartShell,
  SvgScatterPlot,
  generateCorrelatedPoints,
} from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 2.1 — Distanza Totale (m ± dev.st.)                                  */
/* -------------------------------------------------------------------------- */
export function Chart21TotalDistance() {
  const rows = [
    { label: "Match Totale", value: 1673, sd: 236, max: 1950, highlight: true },
    { label: "1° Tempo", value: 845, sd: 98, max: 1950, highlight: false },
    { label: "2° Tempo", value: 828, sd: 180, max: 1950, highlight: false },
  ];

  return (
    <ResearchChartShell
      code="2.1"
      title="Distanza Totale Percorsa per Match e Frazione"
      subtitle="Valori medi (m) ± dev.st. — quasi perfetta equivalenza tra 1° e 2° tempo, con maggiore dispersione nella ripresa"
    >
      <div className="space-y-4">
        {rows.map((r, i) => {
          const pct = (r.value / r.max) * 100;
          const sdLow = ((r.value - r.sd) / r.max) * 100;
          const sdHigh = Math.min(100, ((r.value + r.sd) / r.max) * 100);
          return (
            <div key={r.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2">
                <span className="text-sm font-semibold text-slate-800">
                  {r.label}
                </span>
                <span className="font-mono text-xs font-bold text-slate-900 sm:text-sm">
                  {r.value} m{" "}
                  <span className="font-normal text-slate-500">
                    (± {r.sd} m)
                  </span>
                </span>
              </div>
              <div className="relative h-8 w-full overflow-hidden rounded-lg bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.65, delay: i * 0.08 }}
                  className={`h-full rounded-lg ${
                    r.highlight ? "bg-[#0B1528]" : "bg-[#185CFF]"
                  }`}
                />
                {/* Error bar indicator */}
                <div
                  className="pointer-events-none absolute top-1/2 h-0.5 -translate-y-1/2 bg-amber-400"
                  style={{ left: `${sdLow}%`, width: `${sdHigh - sdLow}%` }}
                />
                <div
                  className="pointer-events-none absolute top-1/2 h-3 w-0.5 -translate-y-1/2 bg-amber-500"
                  style={{ left: `${sdLow}%` }}
                />
                <div
                  className="pointer-events-none absolute top-1/2 h-3 w-0.5 -translate-y-1/2 bg-amber-500"
                  style={{ left: `${sdHigh}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> Media Match
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> Singole
          Frazioni
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-0.5 w-4 bg-amber-500" /> Banda ± dev.st.
        </span>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.2 — Distanza/min su Tempo Totale                                   */
/* -------------------------------------------------------------------------- */
export function Chart22DistancePerMinTotal() {
  const items = [
    { label: "1° Tempo", value: 109, sd: 8, color: "bg-[#185CFF]" },
    { label: "2° Tempo", value: 103, sd: 10, color: "bg-sky-500" },
    { label: "Match Totale", value: 106, sd: 7, color: "bg-[#0B1528]" },
  ];

  return (
    <ResearchChartShell
      code="2.2"
      title="Distanza Relativa su Tempo Totale (m/min)"
      subtitle="Calcolata sull'intera durata della frazione comprese le pause (dev.st. tra parentesi)"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {item.label}
            </p>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-extrabold text-slate-900">
                {item.value}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                m/min
              </span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              dev.st. ± {item.sd} m/min
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${(item.value / 130) * 100}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.3 — Distanza/min su Tempo Effettivo                                */
/* -------------------------------------------------------------------------- */
export function Chart23DistancePerMinEffective() {
  const items = [
    { label: "1° Half", value: 183, sd: 25, color: "bg-[#185CFF]" },
    { label: "2° Half", value: 172, sd: 27, color: "bg-sky-500" },
    { label: "Match", value: 177, sd: 23, color: "bg-[#0B1528]" },
  ];

  return (
    <ResearchChartShell
      code="2.3"
      title="Distanza Relativa su Tempo Effettivo di Gioco (m/min)"
      subtitle="Intensità reale a palla in gioco: salto da 106 a 177 m/min (+67% rispetto al tempo totale)"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {items.map((item, idx) => (
          <motion.div
            key={item.label}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.45, delay: idx * 0.08 }}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {item.label}
            </p>
            <div className="mt-3 flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-extrabold text-[#185CFF]">
                {item.value}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                m/min
              </span>
            </div>
            <p className="mt-1 font-mono text-[11px] text-slate-500">
              dev.st. ± {item.sd} m/min
            </p>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${item.color}`}
                style={{ width: `${(item.value / 215) * 100}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.4 — Confronto per Reparto (Forwards vs Backs)                      */
/* -------------------------------------------------------------------------- */
export function Chart24RolesDistance() {
  const [metric, setMetric] = useState<"total" | "rate">("total");

  const data =
    metric === "total"
      ? [
          {
            role: "Forwards (Avanti)",
            val: 1620,
            unit: "m",
            max: 1850,
            color: "bg-[#0B1528]",
          },
          {
            role: "Backs (Trequarti)",
            val: 1686,
            unit: "m",
            max: 1850,
            color: "bg-[#185CFF]",
          },
        ]
      : [
          {
            role: "Forwards (Avanti)",
            val: 176,
            unit: "m/min eff.",
            max: 200,
            color: "bg-[#0B1528]",
          },
          {
            role: "Backs (Trequarti)",
            val: 180,
            unit: "m/min eff.",
            max: 200,
            color: "bg-[#185CFF]",
          },
        ];

  return (
    <ResearchChartShell
      code="2.4"
      title="Confronto Distanza per Reparto: Forwards vs Backs"
      subtitle="Differenze contenute (~4% sul volume totale, ~2,2% sul ritmo effettivo): alta omogeneità posizionale nel Sevens"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMetric("total")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              metric === "total"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Distanza (m)
          </button>
          <button
            type="button"
            onClick={() => setMetric("rate")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              metric === "rate"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            m/min Effettivi
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {data.map((d) => (
          <div key={d.role} className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-800">
                {d.role}
              </span>
              <span className="font-mono text-sm font-bold text-slate-900">
                {d.val} {d.unit}
              </span>
            </div>
            <div className="h-8 w-full overflow-hidden rounded-lg bg-slate-100">
              <motion.div
                key={`${metric}-${d.role}`}
                initial={{ width: 0 }}
                animate={{ width: `${(d.val / d.max) * 100}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full rounded-lg ${d.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.5 — Tornei Ufficiali vs Non Ufficiali                              */
/* -------------------------------------------------------------------------- */
export function Chart25TournamentsDistance() {
  const items = [
    { label: "Official Tournament", value: 1645, color: "bg-[#185CFF]" },
    { label: "Unofficial Tournament", value: 1673, color: "bg-slate-700" },
  ];

  return (
    <ResearchChartShell
      code="2.5"
      title="Distanza Media: Tornei Ufficiali vs Tornei Non Ufficiali"
      subtitle="Sostanziale equivalenza del volume di corsa (~28 m di scarto, < 1,7%) tra tornei ufficiali e preparatori"
    >
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.label} className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-800">
                {item.label}
              </span>
              <span className="font-mono text-sm font-bold text-slate-900">
                {item.value} m
              </span>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-lg bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.value / 1850) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`h-full rounded-lg ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.6 — Scatter: Distanza vs Total Time (R=0,67) & Effective (R=0,46)  */
/* -------------------------------------------------------------------------- */
const ptsDistTotal = generateCorrelatedPoints({
  count: 85,
  xMin: 240,
  xMax: 680,
  yMin: 420,
  yMax: 1200,
  slopeStartY: 540,
  slopeEndY: 1110,
  spreadY: 160,
  seed: 2601,
});

const ptsDistEffective = generateCorrelatedPoints({
  count: 85,
  xMin: 95,
  xMax: 355,
  yMin: 420,
  yMax: 1200,
  slopeStartY: 660,
  slopeEndY: 1020,
  spreadY: 220,
  seed: 2602,
});

export function Chart26DistanceVsTimeScatter() {
  const [mode, setMode] = useState<"total" | "effective">("total");

  return (
    <ResearchChartShell
      code="2.6"
      title="Correlazione tra Distanza Percorsa e Durata della Frazione"
      subtitle="La distanza totale è più legata al Tempo Totale (R = 0,67) che al Tempo Effettivo (R = 0,46) per effetto degli spostamenti nelle pause"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode("total")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              mode === "total"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            vs Tempo Totale
          </button>
          <button
            type="button"
            onClick={() => setMode("effective")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              mode === "effective"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            vs Tempo Effettivo
          </button>
        </div>
      }
    >
      {mode === "total" ? (
        <SvgScatterPlot
          points={ptsDistTotal}
          xMin={200}
          xMax={700}
          yMin={420}
          yMax={1200}
          xLabel="Tempo Totale della Frazione (s)"
          yLabel="Distanza Percorsa (m)"
          rText="R = 0,67 (positiva moderata-forte)"
          trendLine={{ x1: 220, y1: 520, x2: 685, y2: 1120 }}
          accentColor="#185CFF"
        />
      ) : (
        <SvgScatterPlot
          points={ptsDistEffective}
          xMin={80}
          xMax={366}
          yMin={420}
          yMax={1200}
          xLabel="Tempo Effettivo di Gioco (s)"
          yLabel="Distanza Percorsa (m)"
          rText="R = 0,46 (positiva moderata)"
          trendLine={{ x1: 90, y1: 655, x2: 356, y2: 1025 }}
          accentColor="#0284C7"
        />
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.7 — Scatter: m/min 1° Half vs m/min 2° Half (R = 0,56)             */
/* -------------------------------------------------------------------------- */
const ptsHalf1VsHalf2 = generateCorrelatedPoints({
  count: 88,
  xMin: 125,
  xMax: 245,
  yMin: 115,
  yMax: 230,
  slopeStartY: 136,
  slopeEndY: 211,
  spreadY: 28,
  seed: 2701,
});

export function Chart27Half1VsHalf2Scatter() {
  return (
    <ResearchChartShell
      code="2.7"
      title="Relazione tra Intensità di Corsa nel 1° Tempo e nel 2° Tempo"
      subtitle="Correlazione positiva (R = 0,56): partite con ritmo elevato nel 1° tempo mantengono ritmi sostenuti anche nella ripresa"
    >
      <SvgScatterPlot
        points={ptsHalf1VsHalf2}
        xMin={120}
        xMax={250}
        yMin={115}
        yMax={230}
        xLabel="m/min Tempo Effettivo — 1° Tempo"
        yLabel="m/min Tempo Effettivo — 2° Tempo"
        rText="R = 0,56 (positiva)"
        trendLine={{ x1: 120, y1: 133, x2: 250, y2: 214 }}
        accentColor="#185CFF"
      />
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.8 — Scostamento Individuale % m/min vs Media Squadra (24 match)    */
/* -------------------------------------------------------------------------- */
const PLAYER_SERIES = [
  {
    id: "p1",
    label: "Player 1",
    color: "#D97706",
    values: [
      -10, 2, 3, 2, -7, -4, -6, -3, -5, -6, -5, -3, -1, 2, -4, -6, -9, -1, 6, 5,
      4, -2, 1, 0,
    ],
  },
  {
    id: "p2",
    label: "Player 2",
    color: "#E11D48",
    values: [
      16, 10, 15, 12, 15, 4, 3, 3, 8, 10, 11, 9, 10, 5, 8, 8, 14, 11, 13, 7, 9,
      4, 4, 3,
    ],
  },
  {
    id: "p3",
    label: "Player 3",
    color: "#185CFF",
    values: [
      12, 12, 14, 16, 10, 9, 11, 9, 6, 11, 11, 14, 7, 12, 10, 10, 9, 5, 1, -3,
      4, 11, 13, 7,
    ],
  },
];

export function Chart28IndividualDeviation() {
  const [visible, setVisible] = useState<Record<string, boolean>>({
    p1: true,
    p2: true,
    p3: true,
  });

  const toggle = (id: string) =>
    setVisible((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      if (!next.p1 && !next.p2 && !next.p3) return prev;
      return next;
    });

  const W = 680;
  const H = 260;
  const padL = 46;
  const padR = 18;
  const padT = 22;
  const padB = 36;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yMin = -14;
  const yMax = 20;
  const sx = (idx: number) => padL + (idx / 23) * plotW;
  const sy = (val: number) => padT + plotH - ((val - yMin) / (yMax - yMin)) * plotH;

  const yTicks = [-10, -5, 0, 5, 10, 15, 20];

  return (
    <ResearchChartShell
      code="2.8"
      title="Scostamento Individuale (m/min) rispetto alla Media Squadra su 24 Match"
      subtitle="Profili longitudinali di 3 giocatori (% rispetto alla linea 0% di squadra): la distanza relativa riflette stabili tratti individuali"
      controls={
        <div className="flex flex-wrap gap-1.5">
          {PLAYER_SERIES.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => toggle(p.id)}
              className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono text-[11px] font-semibold transition-all ${
                visible[p.id]
                  ? "border-slate-300 bg-white text-slate-900 shadow-xs"
                  : "border-slate-200 bg-slate-100 text-slate-400"
              }`}
            >
              <span
                className="h-2 w-2 rounded-full"
                style={{
                  backgroundColor: visible[p.id] ? p.color : "#CBD5E1",
                }}
              />
              {p.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[460px]">
          {yTicks.map((t) => {
            const y = sy(t);
            const isZero = t === 0;
            return (
              <g key={t}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke={isZero ? "#0B1528" : "#E2E8F0"}
                  strokeWidth={isZero ? 1.6 : 1}
                  strokeDasharray={isZero ? "5 4" : undefined}
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  className={`font-mono text-[9.5px] ${
                    isZero
                      ? "fill-slate-900 font-bold"
                      : "fill-slate-400"
                  }`}
                >
                  {t > 0 ? `+${t}%` : `${t}%`}
                </text>
              </g>
            );
          })}

          {[1, 4, 8, 12, 16, 20, 24].map((m) => (
            <text
              key={m}
              x={sx(m - 1)}
              y={H - padB + 16}
              textAnchor="middle"
              className="fill-slate-400 font-mono text-[9px]"
            >
              M{m}
            </text>
          ))}

          <text
            x={padL + plotW / 2}
            y={H - 4}
            textAnchor="middle"
            className="fill-slate-500 font-mono text-[9.5px] font-semibold"
          >
            Sequenza di 24 Partite Internazionali
          </text>

          {PLAYER_SERIES.map((p) => {
            if (!visible[p.id]) return null;
            const d = p.values
              .map(
                (v, idx) =>
                  `${idx === 0 ? "M" : "L"} ${sx(idx).toFixed(1)} ${sy(v).toFixed(1)}`
              )
              .join(" ");
            return (
              <g key={p.id}>
                <path
                  d={d}
                  fill="none"
                  stroke={p.color}
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {p.values.map((v, idx) => (
                  <circle
                    key={idx}
                    cx={sx(idx)}
                    cy={sy(v)}
                    r="2.8"
                    fill="#FFFFFF"
                    stroke={p.color}
                    strokeWidth="1.8"
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.9 — 8 Nazionali: Distanza vs % Sequenze >60" e <20"                */
/* -------------------------------------------------------------------------- */
const EIGHT_TEAMS = [
  { team: "Spagna", dist: 1645, gt60: 10, lt20: 33 },
  { team: "Georgia", dist: 1614, gt60: 3, lt20: 54 },
  { team: "Irlanda", dist: 1523, gt60: 13, lt20: 36 },
  { team: "Galles", dist: 1556, gt60: 7, lt20: 45 },
  { team: "Inghilterra", dist: 1671, gt60: 11, lt20: 20 },
  { team: "Germania", dist: 1733, gt60: 14, lt20: 37 },
  { team: "Francia", dist: 1726, gt60: 6, lt20: 41 },
  { team: "Portogallo", dist: 1645, gt60: 11, lt20: 55 },
];

export function Chart29TeamsDistanceVsSequences() {
  const [seqMode, setSeqMode] = useState<"gt60" | "lt20">("gt60");

  const rBadge =
    seqMode === "gt60"
      ? "R = 0,10 (correlazione trascurabile)"
      : "R = -0,20 (correlazione debole negativa)";

  return (
    <ResearchChartShell
      code="2.9"
      title="Distanza Media di Squadra vs Struttura delle Sequenze (8 Nazionali)"
      subtitle="Confronto tra volume medio per match (m) e incidenza di sequenze lunghe (>60 s) o brevi (<20 s)"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setSeqMode("gt60")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              seqMode === "gt60"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            % Seq &gt; 60&quot;
          </button>
          <button
            type="button"
            onClick={() => setSeqMode("lt20")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              seqMode === "lt20"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            % Seq &lt; 20&quot;
          </button>
        </div>
      }
    >
      <div className="mb-4 flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-slate-500">
          8 Nazionali Europee · Distanza media (barre) vs{" "}
          {seqMode === "gt60" ? "% sequenze > 60 s" : "% sequenze < 20 s"}
        </span>
        <span className="rounded-md bg-[#0B1528] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E6FF00]">
          {rBadge}
        </span>
      </div>

      <div className="space-y-3">
        {EIGHT_TEAMS.map((t) => {
          const seqVal = seqMode === "gt60" ? t.gt60 : t.lt20;
          const seqMax = seqMode === "gt60" ? 18 : 65;
          return (
            <div
              key={t.team}
              className="grid grid-cols-1 gap-2 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5 sm:grid-cols-[110px_1fr_1fr] sm:items-center"
            >
              <span className="text-xs font-bold text-slate-900">{t.team}</span>
              <div className="flex items-center gap-2">
                <div className="h-3.5 flex-1 overflow-hidden rounded bg-slate-200/80">
                  <div
                    className="h-full rounded bg-[#0B1528]"
                    style={{ width: `${((t.dist - 1350) / 450) * 100}%` }}
                  />
                </div>
                <span className="w-14 text-right font-mono text-[11px] font-bold text-slate-800">
                  {t.dist} m
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3.5 flex-1 overflow-hidden rounded bg-blue-100/70">
                  <motion.div
                    key={`${seqMode}-${t.team}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(seqVal / seqMax) * 100}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded bg-[#185CFF]"
                  />
                </div>
                <span className="w-11 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                  {seqVal}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2.10 — Volume vs Alta Intensità (>20 W e >16 km/h)                   */
/* -------------------------------------------------------------------------- */
const ptsVolVs20W = generateCorrelatedPoints({
  count: 85,
  xMin: 34,
  xMax: 126,
  yMin: 95,
  yMax: 310,
  slopeStartY: 160,
  slopeEndY: 215,
  spreadY: 62,
  seed: 2101,
});

const ptsVolVs16Kmh = generateCorrelatedPoints({
  count: 85,
  xMin: 8,
  xMax: 88,
  yMin: 95,
  yMax: 310,
  slopeStartY: 192,
  slopeEndY: 176,
  spreadY: 68,
  seed: 2102,
});

export function Chart210VolumeVsHighIntensity() {
  return (
    <ResearchChartShell
      code="2.10"
      title="Volume (m/min Effettivi) vs Alta Intensità (>20 W e >16 km/h)"
      subtitle="Correre più metri al minuto non implica necessariamente più secondi ad alta potenza metabolica o ad alta velocità"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
            m/min Effettivi vs Secondi &gt; 20 W
          </p>
          <SvgScatterPlot
            points={ptsVolVs20W}
            xMin={30}
            xMax={130}
            yMin={95}
            yMax={310}
            xLabel="Secondi > 20 W (s)"
            yLabel="m/min Tempo Effettivo"
            rText="R = 0,29 (debole)"
            trendLine={{ x1: 32, y1: 158, x2: 128, y2: 218 }}
            accentColor="#185CFF"
            height={220}
          />
        </div>
        <div>
          <p className="mb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
            m/min Effettivi vs Secondi &gt; 16 km/h
          </p>
          <SvgScatterPlot
            points={ptsVolVs16Kmh}
            xMin={5}
            xMax={92}
            yMin={95}
            yMax={310}
            xLabel="Secondi > 16 km/h (s)"
            yLabel="m/min Tempo Effettivo"
            rText="R = -0,09 (nulla)"
            trendLine={{ x1: 8, y1: 192, x2: 88, y2: 176 }}
            accentColor="#0284C7"
            height={220}
          />
        </div>
      </div>
    </ResearchChartShell>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG =
  "Caso Studio Longitudinale ATP · 85 Settimane · 440 Sessioni IMU 3D";
const SOURCE_CAPTION =
  "Fonte dati: MOV3 Project S.r.l. — Direzione Scientifica (2026)";

/* -------------------------------------------------------------------------- */
/* SHARED DATA: 6 Competitive Tournament Windows (C1..C6)                     */
/* -------------------------------------------------------------------------- */
type WindowId = "C1" | "C2" | "C3" | "C4" | "C5" | "C6";

interface TournamentWindow {
  id: WindowId;
  shortTitle: string;
  fullTitle: string;
  surface: string;
  archetype: string;
  chronicEntry: number;
  chronicEntryDec: number;
  chronicExit: string;
  acutePeak: number;
  tlHighPeak: number;
  decHiPeak: number;
  acwrTl: number;
  acwrTlHigh: number;
  acwrDecHi: number;
  status: "sweet" | "absorbed" | "warning" | "danger";
  outcome: string;
}

const WINDOWS: TournamentWindow[] = [
  {
    id: "C1",
    shortTitle: "C1 · ATP 500",
    fullTitle:
      "Finestra C1 — Titolo ATP 500 (Hard Outdoor, 5/5 match sensore)",
    surface: "Hard Outdoor · 5/5 Sensore",
    archetype: "Modello dello Scudo Massimale",
    chronicEntry: 15852,
    chronicEntryDec: 554,
    chronicExit: "12.632 AU (post-landing 10.040)",
    acutePeak: 16230,
    tlHighPeak: 3493,
    decHiPeak: 888,
    acwrTl: 1.1,
    acwrTlHigh: 1.3,
    acwrDecHi: 1.43,
    status: "sweet",
    outcome:
      "Titolo conquistato in pieno Sweet Spot (ACWR TL 1,10; 5/5 match misurati con sensore IMU) grazie alla base cronica di 15.852 AU/sett, seguita da scarico attivo a 10.040 AU/sett (base preservata a 12.632 AU).",
  },
  {
    id: "C2",
    shortTitle: "C2 · 500 + Slam",
    fullTitle:
      "Finestra C2 — Titolo ATP 500 + Ingresso Grand Slam (Clay, 8 match [6 sensore])",
    surface: "Clay · 6/8 Sensore",
    archetype: "Assorbimento dell'Urto Estremo",
    chronicEntry: 13476,
    chronicEntryDec: 489,
    chronicExit: "16.819 → 13.285 AU (post 8.086)",
    acutePeak: 22009,
    tlHighPeak: 5502,
    decHiPeak: 956,
    acwrTl: 1.35,
    acwrTlHigh: 1.86,
    acwrDecHi: 1.61,
    status: "absorbed",
    outcome:
      "Picco acuto assoluto del biennio (22.009 AU in 7 gg, 6/8 match su sensore) assorbito con ACWR TL 1,35 grazie allo scudo cronico 13.476 → 16.819 AU; post-landing controllato a 8.086 AU/sett (base preservata a 13.285 AU).",
  },
  {
    id: "C3",
    shortTitle: "C3 · Finale Slam",
    fullTitle:
      "Finestra C3 — Finale Grand Slam 3 su 5 (Clay, 6 match ricostruiti · 17,5 h)",
    surface: "Clay 3 su 5 · Continuity Engine",
    archetype: "Progressione Bi-Settimanale Slam",
    chronicEntry: 11224,
    chronicEntryDec: 519,
    chronicExit: "14.777 → 13.374 AU (post 9.102)",
    acutePeak: 20638,
    tlHighPeak: 5110,
    decHiPeak: 1064,
    acwrTl: 1.42,
    acwrTlHigh: 1.62,
    acwrDecHi: 1.56,
    status: "absorbed",
    outcome:
      "17,5 ore di gara Slam ricostruite su profili individuali (20.638 AU, 1.064 DecHI) contenute ad ACWR DecHI 1,56 grazie alla base specifica già condizionata su terra (519 DecHI/sett); post-landing 9.102 AU/sett (base 13.374 AU).",
  },
  {
    id: "C4",
    shortTitle: "C4 · Quarti Slam",
    fullTitle:
      "Finestra C4 — Quarti Grand Slam 3 su 5 (Grass, 5 match ricostruiti · 12,2 h)",
    surface: "Grass 3 su 5 · Continuity Engine",
    archetype: "Picco Eccentrico su Erba",
    chronicEntry: 10063,
    chronicEntryDec: 377,
    chronicExit: "13.791 → 14.010 AU (post 11.970)",
    acutePeak: 20885,
    tlHighPeak: 4210,
    decHiPeak: 1094,
    acwrTl: 1.41,
    acwrTlHigh: 1.58,
    acwrDecHi: 1.65,
    status: "warning",
    outcome:
      "12,2 ore di gara su Erba Slam (20.885 AU, 1.094 DecHI stimati su profilo individuale); gestito con post-landing a 11.970 AU/sett che consolida la base cronica a 14.010 AU.",
  },
  {
    id: "C5",
    shortTitle: "C5 · Semi M1000",
    fullTitle:
      "Finestra C5 — Semifinale Masters 1000 (Hard Outdoor, 5 match [3 sensore])",
    surface: "Hard Outdoor · 3/5 Sensore",
    archetype: "Falso Respiro Pre-Torneo & Spike",
    chronicEntry: 9214,
    chronicEntryDec: 314,
    chronicExit: "10.110 AU (scarico 0 singolari)",
    acutePeak: 19224,
    tlHighPeak: 4820,
    decHiPeak: 1071,
    acwrTl: 1.56,
    acwrTlHigh: 1.84,
    acwrDecHi: 1.94,
    status: "danger",
    outcome:
      "Dopo uscita precoce precedente (base scesa a 9.214 AU e 314 DecHI/sett), la semifinale (3/5 match misurati) fa esplodere ACWR DecHI a 1,94: imposto scarico protettivo immediato a 10.110 AU/sett (0 singolari).",
  },
  {
    id: "C6",
    shortTitle: "C6 · Indoor Aut.",
    fullTitle:
      "Finestra C6 — Doppio Torneo Autunnale & Ritiro (Hard Indoor, 5 match [3 sensore + ritiro 40'])",
    surface: "Hard Indoor · 3/5 Sensore",
    archetype: "Erosione Cronica & Ritiro",
    chronicEntry: 9793,
    chronicEntryDec: 428,
    chronicExit: "7.206 AU (−51% · post 2.269)",
    acutePeak: 15278,
    tlHighPeak: 3959,
    decHiPeak: 867,
    acwrTl: 1.49,
    acwrTlHigh: 1.79,
    acwrDecHi: 1.8,
    status: "danger",
    outcome:
      "Con base erosa (9.793–10.530 AU), un carico acuto del −31% rispetto a C2 (15.278 AU; 3/5 match misurati + ritiro 40' imputato) porta ACWR DecHI a 1,80 e ACWR TL High a 1,79: ritiro e crollo post-finestra a 2.269 AU/sett (base 7.206 AU, −51%).",
  },
];

const STATUS_BADGE: Record<
  TournamentWindow["status"],
  { label: string; cls: string }
> = {
  sweet: {
    label: "SWEET SPOT",
    cls: "bg-emerald-50 text-emerald-800 border-emerald-200",
  },
  absorbed: {
    label: "ASSORBITO DA SCUDO",
    cls: "bg-blue-50 text-[#185CFF] border-blue-200",
  },
  warning: {
    label: "PICCO COMPETITIVO",
    cls: "bg-amber-50 text-amber-800 border-amber-200",
  },
  danger: {
    label: "ZONA ROSSA TISSUTALE",
    cls: "bg-rose-50 text-rose-800 border-rose-200",
  },
};

/* -------------------------------------------------------------------------- */
/* CHART 1 — 6 Finestre Torneo: Base Cronica 28gg vs Picco Acuto 7gg          */
/* -------------------------------------------------------------------------- */
export function Chart1SixTournamentWindows() {
  const [selectedId, setSelectedId] = useState<WindowId>("C2");
  const active = WINDOWS.find((w) => w.id === selectedId) ?? WINDOWS[1];

  return (
    <ResearchChartShell
      code="1"
      title="Le 6 Finestre Torneo ATP (C1–C6): Base Cronica 28gg vs Picco Acuto 7gg"
      subtitle="Clicca una finestra per confrontare lo Scudo Cronico d'ingresso con il picco 7gg e il semaforo ACWR (C2 22.009 AU assorbiti vs C6 15.278 AU critici)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      {/* Window Selector Pills */}
      <div className="mb-4 flex flex-wrap gap-1.5">
        {WINDOWS.map((w) => {
          const isSelected = w.id === selectedId;
          return (
            <button
              key={w.id}
              type="button"
              onClick={() => setSelectedId(w.id)}
              className={`rounded-lg border px-2.5 py-1.5 font-mono text-[11px] font-bold transition-all ${
                isSelected
                  ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                  : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
              }`}
            >
              {w.shortTitle}
            </button>
          );
        })}
      </div>

      {/* Comparative Grouped SVG Bars */}
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-[#0B1528] p-4">
        <svg viewBox="0 0 640 230" className="w-full min-w-[500px]">
          {[0, 5000, 10000, 15000, 20000].map((tick) => {
            const y = 180 - (tick / 24000) * 150;
            return (
              <g key={tick}>
                <line
                  x1="54"
                  y1={y}
                  x2="620"
                  y2={y}
                  stroke="#1E293B"
                  strokeDasharray="3 3"
                />
                <text
                  x="46"
                  y={y + 4}
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {tick === 0 ? "0" : `${tick / 1000}k`}
                </text>
              </g>
            );
          })}

          {/* Chronic Shield Reference Line 13,500 AU */}
          <line
            x1="54"
            y1={180 - (13500 / 24000) * 150}
            x2="620"
            y2={180 - (13500 / 24000) * 150}
            stroke="#38BDF8"
            strokeWidth="1.4"
            strokeDasharray="5 4"
            opacity="0.8"
          />
          <text
            x="58"
            y={180 - (13500 / 24000) * 150 - 5}
            textAnchor="start"
            fill="#38BDF8"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            SCUDO CRONICO ≥13.500 AU
          </text>

          {WINDOWS.map((w, idx) => {
            const cx = 102 + idx * 92;
            const cH = (w.chronicEntry / 24000) * 150;
            const aH = (w.acutePeak / 24000) * 150;
            const isSel = w.id === selectedId;
            const acuteColor =
              w.status === "danger"
                ? "#F43F5E"
                : w.status === "warning"
                ? "#F59E0B"
                : "#185CFF";

            return (
              <g
                key={w.id}
                onClick={() => setSelectedId(w.id)}
                className="cursor-pointer"
              >
                {isSel && (
                  <rect
                    x={cx - 38}
                    y="20"
                    width="76"
                    height="198"
                    rx="8"
                    fill="#FFFFFF"
                    opacity="0.06"
                  />
                )}
                {/* Chronic Entry Bar */}
                <motion.rect
                  initial={{ height: 0, y: 180 }}
                  animate={{ height: cH, y: 180 - cH }}
                  transition={{ duration: 0.4 }}
                  x={cx - 26}
                  width="22"
                  rx="4"
                  fill="#38BDF8"
                  opacity={isSel ? 1 : 0.72}
                />
                {/* Acute 7d Peak Bar */}
                <motion.rect
                  initial={{ height: 0, y: 180 }}
                  animate={{ height: aH, y: 180 - aH }}
                  transition={{ duration: 0.4, delay: 0.05 }}
                  x={cx + 2}
                  width="22"
                  rx="4"
                  fill={acuteColor}
                  opacity={isSel ? 1 : 0.78}
                />
                <text
                  x={cx + 13}
                  y={180 - aH - 5}
                  textAnchor="middle"
                  fill={w.status === "danger" ? "#FDA4AF" : "#E2E8F0"}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {(w.acutePeak / 1000).toFixed(1).replace(".", ",")}k
                </text>
                <text
                  x={cx - 1}
                  y="198"
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="10.5"
                  fontWeight="700"
                >
                  {w.id}
                </text>
                <text
                  x={cx - 1}
                  y="212"
                  textAnchor="middle"
                  fill={w.acwrDecHi >= 1.75 ? "#FB7185" : "#94A3B8"}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  Dec {w.acwrDecHi.toFixed(2).replace(".", ",")}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 flex flex-wrap gap-4 font-mono text-[10px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" />
            Base Cronica 28gg (Ingresso)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" />
            Picco 7gg Assorbito
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-500" />
            Picco 7gg in Zona Rossa (ACWR DecHI ≥ 1,80)
          </span>
        </div>
      </div>

      {/* Selected Window Detail Card */}
      <div className="mt-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500">
              {active.archetype} · {active.surface}
            </p>
            <h5 className="mt-0.5 text-sm font-extrabold text-slate-900 sm:text-base">
              {active.fullTitle}
            </h5>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${STATUS_BADGE[active.status].cls}`}
          >
            {STATUS_BADGE[active.status].label}
          </span>
        </div>

        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <p className="font-mono text-[9.5px] uppercase text-slate-400">
              Base Cronica Ingresso
            </p>
            <p className="mt-0.5 font-mono text-sm font-extrabold text-slate-900">
              {active.chronicEntry.toLocaleString("it-IT")} AU
            </p>
            <p className="font-mono text-[10px] text-slate-500">
              {active.chronicEntryDec} DecHI/sett
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <p className="font-mono text-[9.5px] uppercase text-slate-400">
              Picco Acuto 7gg
            </p>
            <p className="mt-0.5 font-mono text-sm font-extrabold text-[#185CFF]">
              {active.acutePeak.toLocaleString("it-IT")} AU
            </p>
            <p className="font-mono text-[10px] text-slate-500">
              {active.decHiPeak.toLocaleString("it-IT")} DecHI ·{" "}
              {active.tlHighPeak.toLocaleString("it-IT")} TL High
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <p className="font-mono text-[9.5px] uppercase text-slate-400">
              ACWR TL vs DecHI
            </p>
            <p className="mt-0.5 font-mono text-sm font-extrabold text-slate-900">
              {active.acwrTl.toFixed(2).replace(".", ",")} vs{" "}
              <span
                className={
                  active.acwrDecHi >= 1.75
                    ? "text-rose-600"
                    : active.acwrDecHi >= 1.55
                    ? "text-amber-600"
                    : "text-emerald-600"
                }
              >
                {active.acwrDecHi.toFixed(2).replace(".", ",")}
              </span>
            </p>
            <p className="font-mono text-[10px] text-slate-500">
              TL High: {active.acwrTlHigh.toFixed(2).replace(".", ",")}
            </p>
          </div>
          <div className="rounded-lg border border-slate-200 bg-white p-2.5">
            <p className="font-mono text-[9.5px] uppercase text-slate-400">
              Base Fine Blocco
            </p>
            <p className="mt-0.5 font-mono text-xs font-bold text-slate-800">
              {active.chronicExit}
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-slate-700">
          {active.outcome}
        </p>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Divergenza Multi-Parametrica ACWR (TL vs TL High vs DecHI)       */
/* -------------------------------------------------------------------------- */
export function Chart2AcwrMultiParamDivergence() {
  const [showTlHigh, setShowTlHigh] = useState(true);

  const scaleY = (v: number) => 190 - ((v - 0.8) / 1.35) * 164;

  return (
    <ResearchChartShell
      code="2"
      title="Divergenza Multi-Parametrica dell'ACWR: Volume Globale (TL) vs Frenate Intense (DecHI)"
      subtitle="In C6 l'ACWR TL resta sotto 1,50 (1,49), ma TL High (1,79) e DecHI (1,80) segnalano già piena Zona Rossa Tissutale (>1,60)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <button
          type="button"
          onClick={() => setShowTlHigh((p) => !p)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
            showTlHigh
              ? "border-amber-300 bg-amber-50 text-amber-800"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          {showTlHigh ? "Nascondi ACWR TL High" : "Mostra ACWR TL High"}
        </button>
      }
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <svg viewBox="0 0 620 220" className="w-full min-w-[480px]">
          {/* Risk Bands */}
          {/* Danger > 1.60 */}
          <rect
            x="48"
            y={scaleY(2.15)}
            width="552"
            height={scaleY(1.6) - scaleY(2.15)}
            fill="#F43F5E"
            opacity="0.1"
          />
          <text
            x="594"
            y={scaleY(2.03)}
            textAnchor="end"
            fill="#BE123C"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            TISSUE DANGER ZONE (&gt;1,60)
          </text>

          {/* Competitive Peak 1.30 - 1.60 */}
          <rect
            x="48"
            y={scaleY(1.6)}
            width="552"
            height={scaleY(1.3) - scaleY(1.6)}
            fill="#F59E0B"
            opacity="0.1"
          />
          <text
            x="54"
            y={scaleY(1.52)}
            textAnchor="start"
            fill="#B45309"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            COMPETITIVE PEAK (1,30–1,60)
          </text>

          {/* Optimal 0.80 - 1.30 */}
          <rect
            x="48"
            y={scaleY(1.3)}
            width="552"
            height={scaleY(0.8) - scaleY(1.3)}
            fill="#10B981"
            opacity="0.09"
          />
          <text
            x="594"
            y={scaleY(0.92)}
            textAnchor="end"
            fill="#047857"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            OPTIMAL SWEET SPOT (0,80–1,30)
          </text>

          {/* Y ticks */}
          {[0.8, 1.0, 1.3, 1.6, 1.9, 2.1].map((tick) => {
            const y = scaleY(tick);
            return (
              <g key={tick}>
                <line
                  x1="48"
                  y1={y}
                  x2="600"
                  y2={y}
                  stroke="#CBD5E1"
                  strokeDasharray="3 3"
                />
                <text
                  x="42"
                  y={y + 3}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="9.5"
                  fontFamily="monospace"
                >
                  {tick.toFixed(1).replace(".", ",")}
                </text>
              </g>
            );
          })}

          {/* Series Polylines */}
          {/* ACWR TL */}
          <polyline
            fill="none"
            stroke="#185CFF"
            strokeWidth="2.4"
            points={WINDOWS.map((w, i) => {
              const x = 96 + i * 92;
              return `${x},${scaleY(w.acwrTl).toFixed(1)}`;
            }).join(" ")}
          />

          {/* ACWR TL High */}
          {showTlHigh && (
            <polyline
              fill="none"
              stroke="#D97706"
              strokeWidth="2"
              strokeDasharray="4 3"
              points={WINDOWS.map((w, i) => {
                const x = 96 + i * 92;
                return `${x},${scaleY(w.acwrTlHigh).toFixed(1)}`;
              }).join(" ")}
            />
          )}

          {/* ACWR DecHI */}
          <polyline
            fill="none"
            stroke="#E11D48"
            strokeWidth="2.8"
            points={WINDOWS.map((w, i) => {
              const x = 96 + i * 92;
              return `${x},${scaleY(w.acwrDecHi).toFixed(1)}`;
            }).join(" ")}
          />

          {/* Dots & Labels */}
          {WINDOWS.map((w, i) => {
            const x = 96 + i * 92;
            const yTl = scaleY(w.acwrTl);
            const yDec = scaleY(w.acwrDecHi);
            const yHigh = scaleY(w.acwrTlHigh);
            return (
              <g key={w.id}>
                <circle
                  cx={x}
                  cy={yTl}
                  r="4.5"
                  fill="#185CFF"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={yTl + 14}
                  textAnchor="middle"
                  fill="#185CFF"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {w.acwrTl.toFixed(2).replace(".", ",")}
                </text>

                {showTlHigh && (
                  <circle
                    cx={x}
                    cy={yHigh}
                    r="3.8"
                    fill="#D97706"
                    stroke="#FFFFFF"
                    strokeWidth="1.2"
                  />
                )}

                <circle
                  cx={x}
                  cy={yDec}
                  r="5"
                  fill="#E11D48"
                  stroke="#FFFFFF"
                  strokeWidth="1.5"
                />
                <text
                  x={x}
                  y={yDec - 8}
                  textAnchor="middle"
                  fill="#BE123C"
                  fontSize="9.5"
                  fontWeight="700"
                  fontFamily="monospace"
                >
                  {w.acwrDecHi.toFixed(2).replace(".", ",")}
                </text>

                <text
                  x={x}
                  y="208"
                  textAnchor="middle"
                  fill="#0F172A"
                  fontSize="10"
                  fontWeight="700"
                >
                  {w.id}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-2 flex flex-wrap gap-4 font-mono text-[10.5px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#185CFF]">
            <span className="h-2.5 w-2.5 rounded-full bg-[#185CFF]" />
            ACWR Training Load 3D (Globale)
          </span>
          {showTlHigh && (
            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-700">
              <span className="h-2.5 w-2.5 rounded-full bg-amber-600" />
              ACWR TL High (&gt;1,5 g)
            </span>
          )}
          <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
            <span className="h-2.5 w-2.5 rounded-full bg-rose-600" />
            ACWR Decelerazioni Intense (DecHI · +0,26..+0,38 vs TL)
          </span>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Onda dello Scudo Cronico: Virtuosa vs Fragile                    */
/* -------------------------------------------------------------------------- */
type WaveScenario = "virtuous" | "fragile";

const WAVE_DATA: Record<
  WaveScenario,
  {
    title: string;
    caption: string;
    points: { step: string; chronic: number; acute: number; note?: string }[];
  }
> = {
  virtuous: {
    title: "Traiettoria Virtuosa — Scarico Attivo al 60%–68% (Primavera/Estate)",
    caption:
      "Dopo picchi fino a 22.009 AU, il carico scende a 8.086–10.040 AU/sett (non a zero): la base cronica resta sopra 12.632–13.374 AU, pronta per il blocco Slam successivo.",
    points: [
      { step: "Pre-C1", chronic: 15852, acute: 14900 },
      { step: "Picco C1", chronic: 15600, acute: 16230, note: "ACWR 1,10" },
      { step: "Scarico 1", chronic: 13374, acute: 9400, note: "Attivo 60%" },
      { step: "Pre-C2", chronic: 13476, acute: 13800 },
      { step: "Picco C2", chronic: 16819, acute: 22009, note: "22k retti" },
      { step: "Scarico 2", chronic: 13150, acute: 10040, note: "Attivo 65%" },
      { step: "Picco C3", chronic: 14777, acute: 20638, note: "Finale Slam" },
      { step: "Post-C3", chronic: 12632, acute: 8086, note: "Base salva" },
    ],
  },
  fragile: {
    title: "Traiettoria Fragile — Stop / Uscite Precoci → Erosione → Spike Indoor",
    caption:
      "L'inattività o le eliminazioni al 1° turno erodono lo scudo da 14.106 a 8.695–9.793 AU: al primo doppio torneo indoor (15.278 AU), ACWR DecHI esplode a 1,80 → ritiro e crollo a 7.206 AU.",
    points: [
      { step: "Post-Slam", chronic: 14106, acute: 13200 },
      { step: "Stop 0 AU", chronic: 11200, acute: 1200, note: "Stop totale" },
      { step: "Rientro 1T", chronic: 9650, acute: 6800, note: "Uscita 1T" },
      { step: "Erosione", chronic: 8695, acute: 7400, note: "Scudo <9k" },
      { step: "Pre-C6", chronic: 9793, acute: 10530 },
      { step: "Spike C6", chronic: 10200, acute: 15278, note: "Ritiro 40'" },
      { step: "Post-C6", chronic: 7206, acute: 2269, note: "Crollo −51%" },
    ],
  },
};

export function Chart3ChronicShieldWave() {
  const [scenario, setScenario] = useState<WaveScenario>("virtuous");
  const current = WAVE_DATA[scenario];
  const pts = current.points;
  const maxVal = 24000;
  const xStart = 60;
  const xSpan = 530;

  const getX = (i: number) =>
    xStart + (i / (pts.length - 1)) * xSpan;
  const getY = (v: number) => 176 - (v / maxVal) * 146;

  const areaPath = [
    `M ${getX(0)} 176`,
    ...pts.map((p, i) => `L ${getX(i).toFixed(1)} ${getY(p.chronic).toFixed(1)}`),
    `L ${getX(pts.length - 1)} 176 Z`,
  ].join(" ");

  const chronicLine = pts
    .map((p, i) => `${getX(i).toFixed(1)},${getY(p.chronic).toFixed(1)}`)
    .join(" ");

  return (
    <ResearchChartShell
      code="3"
      title='L&apos;Onda Stagionale dello "Scudo Cronico" (28gg) vs Picchi Acuti (7gg)'
      subtitle="Confronta la gestione virtuosa con scarico attivo al 60%–68% rispetto alla trappola dello stop totale ed erosione autunnale"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setScenario("virtuous")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              scenario === "virtuous"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Virtuosa (Scarico 65%)
          </button>
          <button
            type="button"
            onClick={() => setScenario("fragile")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              scenario === "fragile"
                ? "bg-rose-600 text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Fragile (Erosione C6)
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-[#0B1528] p-4">
        <p className="mb-3 font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
          {current.title}
        </p>

        <svg viewBox="0 0 620 212" className="w-full min-w-[500px]">
          {[0, 6000, 12000, 18000, 24000].map((tick) => {
            const y = getY(tick);
            return (
              <g key={tick}>
                <line
                  x1="48"
                  y1={y}
                  x2="604"
                  y2={y}
                  stroke="#1E293B"
                  strokeDasharray="3 3"
                />
                <text
                  x="42"
                  y={y + 3}
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {tick === 0 ? "0" : `${tick / 1000}k`}
                </text>
              </g>
            );
          })}

          {/* Chronic Shield Area */}
          <path d={areaPath} fill="#38BDF8" opacity="0.18" />
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.5"
            points={chronicLine}
          />

          {/* Acute Bars & Labels */}
          {pts.map((p, i) => {
            const x = getX(i);
            const barH = (p.acute / maxVal) * 146;
            const barY = 176 - barH;
            const isDanger = scenario === "fragile" && (p.step === "Spike C6" || p.step === "Post-C6");
            return (
              <g key={`${scenario}-${p.step}`}>
                <motion.rect
                  initial={{ height: 0, y: 176 }}
                  animate={{ height: barH, y: barY }}
                  transition={{ duration: 0.4, delay: i * 0.03 }}
                  x={x - 10}
                  width="20"
                  rx="3"
                  fill={isDanger ? "#F43F5E" : "#185CFF"}
                  opacity="0.88"
                />
                <circle
                  cx={x}
                  cy={getY(p.chronic)}
                  r="4"
                  fill="#38BDF8"
                  stroke="#0B1528"
                  strokeWidth="1.5"
                />
                {p.note && (
                  <text
                    x={x}
                    y={Math.min(barY, getY(p.chronic)) - 7}
                    textAnchor="middle"
                    fill={isDanger ? "#FDA4AF" : "#E6FF00"}
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {p.note}
                  </text>
                )}
                <text
                  x={x}
                  y="194"
                  textAnchor="middle"
                  fill="#E2E8F0"
                  fontSize="9.5"
                  fontWeight="600"
                >
                  {p.step}
                </text>
                <text
                  x={x}
                  y="206"
                  textAnchor="middle"
                  fill="#94A3B8"
                  fontSize="8"
                  fontFamily="monospace"
                >
                  {(p.chronic / 1000).toFixed(1).replace(".", ",")}k base
                </text>
              </g>
            );
          })}
        </svg>

        <p className="mt-3 text-xs leading-relaxed text-slate-300">
          {current.caption}
        </p>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Quadrante Decisionale MOV3 (Base Cronica × ACWR DecHI)           */
/* -------------------------------------------------------------------------- */
type QuadrantKey = "ready" | "depletion" | "decond" | "redzone";

const QUADRANTS: Record<
  QuadrantKey,
  {
    code: string;
    short: string;
    title: string;
    criteria: string;
    badgeCls: string;
    boxCls: string;
    action: string;
    priority: string;
  }
> = {
  ready: {
    code: "SCENARIO 01",
    short: "1. Prontezza Slam",
    title: "Scudo Alto (≥ 13.000 AU) + ACWR DecHI < 1,50",
    criteria: "Base Cronica ≥ 13.000 AU/sett · ACWR DecHI < 1,50",
    badgeCls: "bg-emerald-50 text-emerald-800 border-emerald-200",
    boxCls: "border-emerald-200 bg-emerald-50/40",
    action:
      "Piena capacità strutturale di sostenere 5–7 match ravvicinati (titolo ATP 500 o seconda settimana Slam). Mantenere routine pre-match e priorità al recupero metabolico/nutrizionale nelle 48 ore tra i turni.",
    priority: "Recupero energetico & gestione sonno intra-torneo",
  },
  depletion: {
    code: "SCENARIO 02",
    short: "2. Post-Finale",
    title: "Scudo Alto (≥ 13.000 AU) + ACWR DecHI 1,55 – 1,85",
    criteria: "Deplezione Competitiva Post-Finale / Post-Slam",
    badgeCls: "bg-blue-50 text-[#185CFF] border-blue-200",
    boxCls: "border-blue-200 bg-blue-50/40",
    action:
      "Programmare nei 5–7 giorni successivi uno scarico attivo al 60%–65% (8.500–10.000 AU/sett) tagliando drasticamente gli urti eccentrici (DecHI < 250/sett). Evitare sia un torneo immediato sia lo stop assoluto a 0 AU.",
    priority: "Micro-tapering attivo (60%–65%) senza erodere la base",
  },
  decond: {
    code: "SCENARIO 03",
    short: "3. Uscita 1° Turno",
    title: "Scudo Eroso (< 10.500 AU) per Uscita Precoce al 1° Turno",
    criteria: "Allerta De-Condizionamento Silenzioso (< 400 DecHI/sett)",
    badgeCls: "bg-amber-50 text-amber-800 border-amber-200",
    boxCls: "border-amber-200 bg-amber-50/40",
    action:
      "Inserire entro 48–72 ore blocchi compensativi on-court ad alta densità (TL High >1,5 g e decelerazioni controllate) per ricostruire un pavimento di almeno 450–500 DecHI/sett prima del torneo successivo ('vaccino eccentrico').",
    priority: "Top-up eccentrico controllato per proteggere il denominatore",
  },
  redzone: {
    code: "SCENARIO 04",
    short: "4. Zona Rossa",
    title: "Scudo Eroso (< 10.500 AU) + Torneo Profondo (ACWR DecHI ≥ 1,75)",
    criteria: "Zona Rossa Tissutale (es. C5 / C6 Indoor)",
    badgeCls: "bg-rose-50 text-rose-800 border-rose-200",
    boxCls: "border-rose-200 bg-rose-50/40",
    action:
      "Massima allerta clinica fisioterapica, eliminazione di qualsiasi volume accessorio (niente doppio, warm-up ridotti a micro-attivazioni neurali) e rivalutazione immediata della settimana successiva per ridurre il rischio di lesioni o ritiri.",
    priority: "Protezione muscolo-tendinea immediata & taglio volumi accessori",
  },
};

export function Chart4Mov3AcwrDecisionMatrix() {
  const [selected, setSelected] = useState<QuadrantKey>("redzone");
  const current = QUADRANTS[selected];

  return (
    <ResearchChartShell
      code="4"
      title="Il Quadrante Decisionale MOV3: Base Cronica (AU) × ACWR Decelerazioni Intense"
      subtitle="Seleziona uno dei 4 scenari operativi del circuito ATP per visualizzare la condotta consigliata a staff tecnico, preparatore e fisioterapista"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(["ready", "depletion", "decond", "redzone"] as QuadrantKey[]).map(
            (key) => {
              const q = QUADRANTS[key];
              const isAct = selected === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                    isAct
                      ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span
                    className={`block font-mono text-[9.5px] uppercase ${
                      isAct ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {q.code}
                  </span>
                  <span className="mt-0.5 block">{q.short}</span>
                </button>
              );
            }
          )}
        </div>

        <div className={`rounded-xl border p-5 ${current.boxCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-base font-extrabold text-slate-900">
              {current.title}
            </h5>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${current.badgeCls}`}
            >
              {current.criteria}
            </span>
          </div>

          <p className="mt-3 text-sm leading-relaxed text-slate-800">
            {current.action}
          </p>

          <div className="mt-3 border-t border-slate-200/80 pt-3 font-mono text-[11px] font-bold text-[#185CFF]">
            PRIORITÀ OPERATIVA: {current.priority}
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

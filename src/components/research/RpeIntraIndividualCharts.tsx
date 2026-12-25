"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResearchChartShell,
  SvgScatterPlot,
  generateCorrelatedPoints,
} from "./ChartPrimitives";

const DATASET_TAG = "Dataset Sport di Squadra · N = 87 (24 Sessioni)";

/* -------------------------------------------------------------------------- */
/* CHART 1 — La "Nuvola Piatta" (N = 87) & 8 Correlazioni Aggregate           */
/* -------------------------------------------------------------------------- */
const GROUP_CORRELATIONS = [
  { label: "Potenza Metabolica Media (W/kg)", r: 0.09, rText: "r = +0,09" },
  { label: "Distanza Relativa (m/min)", r: 0.09, rText: "r = +0,09" },
  { label: "Distanza Totale (m)", r: 0.1, rText: "r = +0,10" },
  { label: "Accelerazioni Intense (%)", r: -0.03, rText: "r = -0,03" },
  { label: "Decelerazioni Intense (%)", r: 0.1, rText: "r = +0,10" },
  { label: "Cambi di Direzione W>20 (/min)", r: 0.1, rText: "r = +0,10" },
  { label: "Azioni Intense (/min)", r: 0.14, rText: "r = +0,14" },
  { label: "Durata Totale Seduta (s)", r: 0.03, rText: "r = +0,03" },
];

const ptsFlatCloud = generateCorrelatedPoints({
  count: 87,
  xMin: 4.3,
  xMax: 10.6,
  yMin: 4.0,
  yMax: 10.0,
  slopeStartY: 6.45,
  slopeEndY: 6.95,
  spreadY: 2.3,
  seed: 8701,
});

export function Chart1GroupFlatCloud() {
  const [view, setView] = useState<"scatter" | "bars">("scatter");

  return (
    <ResearchChartShell
      code="1"
      title='La "Nuvola Piatta": Carico Esterno GPS vs RPE Aggregato di Squadra (N = 87)'
      subtitle="Aggregando 87 osservazioni di 25 atleti in 24 sessioni, tutte le correlazioni trasversali sono prossime a zero (r da -0,03 a +0,14; R² < 2%)"
      datasetTag={DATASET_TAG}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setView("scatter")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              view === "scatter"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Scatter (W/kg vs RPE)
          </button>
          <button
            type="button"
            onClick={() => setView("bars")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              view === "bars"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Tutte le 8 Metriche
          </button>
        </div>
      }
    >
      {view === "scatter" ? (
        <div className="space-y-4">
          <SvgScatterPlot
            points={ptsFlatCloud}
            xMin={4.0}
            xMax={11.0}
            yMin={3.5}
            yMax={10.5}
            xLabel="Potenza Metabolica Media della Seduta (W/kg)"
            yLabel="RPE Dichiarato (Scala Borg CR-10)"
            rText="r = +0,09 · R² = 0,008 (varianza spiegata < 1%)"
            trendLine={{ x1: 4.3, y1: 6.45, x2: 10.6, y2: 6.95 }}
            accentColor="#64748B"
            height={240}
          />
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {GROUP_CORRELATIONS.slice(0, 4).map((m) => (
              <div
                key={m.label}
                className="rounded-lg border border-slate-200 bg-[#F8FAFC] p-2.5"
              >
                <p className="text-[10.5px] font-medium leading-tight text-slate-600">
                  {m.label}
                </p>
                <p className="mt-1 font-mono text-xs font-extrabold text-slate-900">
                  {m.rText}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-2.5">
          {GROUP_CORRELATIONS.map((m) => {
            const absPct = Math.max(4, Math.abs(m.r) * 100);
            return (
              <div
                key={m.label}
                className="grid grid-cols-1 gap-1.5 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5 sm:grid-cols-[230px_1fr_76px] sm:items-center"
              >
                <span className="text-xs font-semibold text-slate-800">
                  {m.label}
                </span>
                <div className="relative h-3.5 w-full overflow-hidden rounded bg-slate-200/80">
                  <div className="absolute inset-y-0 left-1/2 w-px bg-slate-400" />
                  <div
                    className={`absolute inset-y-0.5 rounded-sm ${
                      m.r >= 0 ? "bg-[#185CFF]" : "bg-rose-500"
                    }`}
                    style={
                      m.r >= 0
                        ? { left: "50%", width: `${absPct / 2}%` }
                        : {
                            left: `${50 - absPct / 2}%`,
                            width: `${absPct / 2}%`,
                          }
                    }
                  />
                </div>
                <span className="text-right font-mono text-xs font-extrabold text-slate-900">
                  {m.rText}
                </span>
              </div>
            );
          })}
          <p className="pt-1 font-mono text-[10.5px] text-slate-500">
            Scala barra: da -1,00 a +1,00 (centro = 0,00). Tutte le metriche
            aggregate restano compresse attorno allo zero.
          </p>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Confronto "A Specchio" Intra-Seduta (3 Sessioni Reali)           */
/* -------------------------------------------------------------------------- */
const SESSIONS = [
  {
    id: "s09",
    tabLabel: "Sessione #09 (69 min)",
    title: "Sessione #09 · Durata 69 min (4.152 s)",
    highlight:
      "Scarto di +6,0 punti Borg (da 4,0 a 10,0) nella stessa seduta, con Atleta 14 che dichiara il massimale pur producendo -12% di potenza metabolica.",
    athletes: [
      { code: "Atleta 02", mp: 6.0, pace: "62,2 m/min", extra: "4.303 m", rpe: 4.0 },
      { code: "Atleta 01", mp: 6.0, pace: "63,4 m/min", extra: "4.385 m", rpe: 4.0 },
      { code: "Atleta 08", mp: 6.0, pace: "64,4 m/min", extra: "4.454 m", rpe: 7.0 },
      { code: "Atleta 14", mp: 5.3, pace: "56,1 m/min", extra: "3.884 m", rpe: 10.0 },
    ],
  },
  {
    id: "s11",
    tabLabel: "Sessione #11 (52 min)",
    title: "Sessione #11 · Durata 52 min (3.130 s)",
    highlight:
      "Andamento inverso perfetto: Atleta 19 sviluppa il carico esterno più elevato (8,8 W/kg · 4.836 m) ma dichiara 3 punti RPE in meno di Atleta 05 (7,5 W/kg).",
    athletes: [
      { code: "Atleta 19", mp: 8.8, pace: "92,7 m/min", extra: "4.836 m", rpe: 5.0 },
      { code: "Atleta 09", mp: 8.1, pace: "84,8 m/min", extra: "4.424 m", rpe: 6.5 },
      { code: "Atleta 17", mp: 8.4, pace: "88,1 m/min", extra: "4.596 m", rpe: 7.0 },
      { code: "Atleta 05", mp: 7.5, pace: "77,5 m/min", extra: "4.042 m", rpe: 8.0 },
    ],
  },
  {
    id: "s21",
    tabLabel: "Sessione #21 (38 min)",
    title: "Sessione #21 · Alta Densità · Durata 38 min (2.273 s)",
    highlight:
      "Anche in una seduta breve ad altissima densità (~9–9,4 W/kg), Atleta 19 dichiara 5,0 con 100,5 m/min e 13,1 CdD >30°/min mentre Atleta 11 dichiara 8,0.",
    athletes: [
      { code: "Atleta 19", mp: 9.4, pace: "100,5 m/min", extra: "13,1 CdD >30°/min", rpe: 5.0 },
      { code: "Atleta 05", mp: 9.2, pace: "95,2 m/min", extra: "9,0 CdD >30°/min", rpe: 7.0 },
      { code: "Atleta 11", mp: 8.7, pace: "89,9 m/min", extra: "10,6 CdD >30°/min", rpe: 8.0 },
    ],
  },
];

export function Chart2MirrorIntraSession() {
  const [sessionId, setSessionId] = useState("s09");
  const session = SESSIONS.find((s) => s.id === sessionId) ?? SESSIONS[0];

  return (
    <ResearchChartShell
      code="2"
      title='Confronto "A Specchio" Intra-Seduta: Stesso Allenamento, Percezioni Opposte'
      subtitle={session.title}
      datasetTag={DATASET_TAG}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          {SESSIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => setSessionId(s.id)}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                sessionId === s.id
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {s.tabLabel}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-3">
        {session.athletes.map((a) => (
          <div
            key={`${session.id}-${a.code}`}
            className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 md:grid-cols-[120px_1fr_1fr]"
          >
            <div>
              <p className="font-mono text-xs font-extrabold text-slate-900">
                {a.code}
              </p>
              <p className="mt-0.5 font-mono text-[10px] text-slate-500">
                {a.pace} · {a.extra}
              </p>
            </div>

            {/* External Load: Potenza Metabolica */}
            <div>
              <div className="flex justify-between font-mono text-[10.5px]">
                <span className="text-slate-500">Carico Esterno (W/kg)</span>
                <span className="font-bold text-[#185CFF]">
                  {a.mp.toFixed(1).replace(".", ",")} W/kg
                </span>
              </div>
              <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded bg-blue-100">
                <motion.div
                  key={`${session.id}-${a.code}-mp`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(a.mp / 10.5) * 100}%` }}
                  transition={{ duration: 0.45 }}
                  className="h-full rounded bg-[#185CFF]"
                />
              </div>
            </div>

            {/* Internal Perceived Load: RPE */}
            <div>
              <div className="flex justify-between font-mono text-[10.5px]">
                <span className="text-slate-500">RPE Dichiarato (CR-10)</span>
                <span
                  className={`font-extrabold ${
                    a.rpe >= 8
                      ? "text-rose-600"
                      : a.rpe >= 6.5
                      ? "text-amber-600"
                      : "text-emerald-700"
                  }`}
                >
                  {a.rpe.toFixed(1).replace(".", ",")} / 10
                </span>
              </div>
              <div className="mt-1.5 h-3.5 w-full overflow-hidden rounded bg-slate-200">
                <motion.div
                  key={`${session.id}-${a.code}-rpe`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(a.rpe / 10) * 100}%` }}
                  transition={{ duration: 0.45 }}
                  className={`h-full rounded ${
                    a.rpe >= 8
                      ? "bg-rose-600"
                      : a.rpe >= 6.5
                      ? "bg-amber-500"
                      : "bg-emerald-500"
                  }`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50/70 p-3.5 text-xs leading-relaxed text-amber-950">
        <strong>Evidenza chiave:</strong> {session.highlight}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Matrice / Heatmap Coefficienti r (Squadra vs 5 Archetipi)        */
/* -------------------------------------------------------------------------- */
const HEATMAP_COLS = [
  "W/kg",
  "m/min",
  "Dist. Tot",
  "Decel. %",
  "CdD >30°/m",
  "Azioni/m",
  "Durata",
];

interface ArchetypeRow {
  id: string;
  label: string;
  nLabel: string;
  archetype: string;
  values: number[];
  insight: string;
  implication: string;
}

const HEATMAP_ROWS: ArchetypeRow[] = [
  {
    id: "team",
    label: "Media Squadra",
    nLabel: "N = 87",
    archetype: "Aggregato Trasversale (Segnale Cancellato)",
    values: [0.09, 0.09, 0.1, 0.1, 0.1, 0.14, 0.03],
    insight:
      "Sovrapponendo 25 scale soggettive diverse e 5 profili di sensibilità opposti, tutte le correlazioni collassano attorno allo zero.",
    implication:
      "Usare la media RPE di squadra per giudicare la seduta produce rumore statistico e decisioni di carico imprecise.",
  },
  {
    id: "a01",
    label: "Atleta 01",
    nLabel: "n = 8",
    archetype: "Sensibilità a Densità di Azioni & Cambi di Direzione",
    values: [0.61, 0.58, 0.67, 0.44, 0.75, 0.71, -0.06],
    insight:
      "Il suo RPE scala fortemente con CdD >30°/min (r = +0,75), Azioni Intense/min (r = +0,71), Distanza Totale (+0,67) e Potenza Metabolica (+0,61), restando indifferente alla durata (-0,06).",
    implication:
      "Monitorare la densità di azioni e cambi di direzione nei microcicli ravvicinati; tolleranza elevata alla durata pura.",
  },
  {
    id: "a02",
    label: "Atleta 02",
    nLabel: "n = 8",
    archetype: "Sensibilità al Ritmo Metabolico Continuo",
    values: [0.6, 0.66, 0.42, 0.18, 0.25, 0.48, 0.12],
    insight:
      "Il suo RPE risponde linearmente al ritmo continuo (m/min r = +0,66; W/kg r = +0,60; tempo >18 W/kg r = +0,52), con correlazione quasi nulla con le accelerazioni intense (+0,04).",
    implication:
      "Regolare il carico agendo sul ritmo medio delle esercitazioni (m/min e blocchi continui) più che sui picchi isolati.",
  },
  {
    id: "a03",
    label: "Atleta 03",
    nLabel: "n = 5",
    archetype: "Sensibilità al Costo Eccentrico & Alta Intensità",
    values: [0.62, 0.49, 0.2, 0.71, 0.54, 0.68, -0.57],
    insight:
      "Poco sensibile al volume chilometrico totale (r = +0,20), accusa fatica marcata quando aumentano le decelerazioni intense (r = +0,71), il tempo >18 W/kg (+0,69) e la densità con pause ridotte (-0,57 sulla durata).",
    implication:
      "Dosare con cura il carico eccentrico/frenante e garantire finestre di recupero adeguato tra blocchi ad alta densità.",
  },
  {
    id: "a04",
    label: "Atleta 04",
    nLabel: "n = 4",
    archetype: "Sensibilità al Volume Estensivo & Deplezione",
    values: [-0.52, -0.38, 0.47, -0.22, -0.31, -0.4, 0.64],
    insight:
      "Comportamento opposto ai profili esplosivi: tollera bene sedute brevi ad alto wattaggio (r = -0,52 con W/kg), ma l'RPE cresce con il prolungarsi della durata totale (r = +0,64) e della distanza cumulativa (+0,47).",
    implication:
      "Limitare la durata estensiva delle sessioni nei giorni di scarico; prediligere sedute più brevi ma qualitativamente intense.",
  },
  {
    id: "a05",
    label: "Atleta 05",
    nLabel: "n = 6",
    archetype: "Profilo Disaccoppiato / Stress Non-Locomotore",
    values: [0.1, 0.09, -0.14, 0.06, -0.08, 0.11, -0.05],
    insight:
      "Correlazioni prossime a zero con tutte le metriche GPS di corsa lineare: fasi statiche, contrasti isometrici, duelli ravvicinati o fatica interna pregressa saturano l'RPE (fino a 10/10) anche con output GPS moderato.",
    implication:
      "Integrare il GPS con il monitoraggio dei carichi non-locomotori (contatti, duelli, lavoro isometrico) e valutare lo Z-Score RPE come sentinella precoce.",
  },
];

function cellStyle(r: number) {
  if (r >= 0.6) return "bg-emerald-600 text-white font-extrabold";
  if (r >= 0.4) return "bg-emerald-100 text-emerald-900 font-bold";
  if (r <= -0.45) return "bg-blue-700 text-white font-extrabold";
  if (r <= -0.2) return "bg-blue-100 text-blue-900 font-bold";
  return "bg-slate-100 text-slate-600 font-medium";
}

export function Chart3PearsonHeatmap() {
  const [selectedId, setSelectedId] = useState("a01");
  const active =
    HEATMAP_ROWS.find((r) => r.id === selectedId) ?? HEATMAP_ROWS[1];

  return (
    <ResearchChartShell
      code="3"
      title="Matrice Heatmap dei Coefficienti r di Pearson: Media Squadra vs 5 Archetipi Individuali"
      subtitle="Clicca su una riga per ispezionare la firma meccanica individuale e le implicazioni operative per lo staff"
      datasetTag={DATASET_TAG}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[620px] border-collapse text-center font-mono text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-[#0B1528] text-[10px] uppercase tracking-wider text-slate-200">
              <th className="px-3 py-2.5 text-left">Profilo</th>
              {HEATMAP_COLS.map((c) => (
                <th key={c} className="px-2 py-2.5">
                  {c}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {HEATMAP_ROWS.map((row) => {
              const isSelected = row.id === selectedId;
              return (
                <tr
                  key={row.id}
                  onClick={() => setSelectedId(row.id)}
                  className={`cursor-pointer transition-colors ${
                    isSelected
                      ? "ring-2 ring-inset ring-[#185CFF]"
                      : "hover:bg-slate-50"
                  }`}
                >
                  <td className="px-3 py-2.5 text-left">
                    <span className="font-bold text-slate-900">
                      {row.label}
                    </span>
                    <span className="ml-1.5 text-[10px] text-slate-500">
                      ({row.nLabel})
                    </span>
                  </td>
                  {row.values.map((val, idx) => (
                    <td key={idx} className="p-1.5">
                      <span
                        className={`block rounded-md py-1.5 text-[11px] ${cellStyle(val)}`}
                      >
                        {val >= 0 ? `+${val.toFixed(2).replace(".", ",")}` : val.toFixed(2).replace(".", ",")}
                      </span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Selected Profile Diagnostic Card */}
      <div className="mt-4 rounded-xl border border-[#185CFF]/25 bg-[#F4F7FF] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono text-xs font-extrabold uppercase tracking-wider text-[#185CFF]">
            {active.label} ({active.nLabel}) — {active.archetype}
          </p>
        </div>
        <p className="mt-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
          {active.insight}
        </p>
        <p className="mt-2 border-t border-[#185CFF]/15 pt-2 text-xs text-slate-700">
          <strong className="font-mono text-[10.5px] uppercase text-[#0B1528]">
            Implicazione Staff:
          </strong>{" "}
          {active.implication}
        </p>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Simulatore Z-Score Intra-Individuale (Stesso Voto Grezzo)        */
/* -------------------------------------------------------------------------- */
const ZSCORE_ATHLETES = [
  {
    code: "Atleta 01",
    mean: 6.38,
    sd: 1.6,
    range: "Range 4–9",
  },
  {
    code: "Atleta 02",
    mean: 6.63,
    sd: 1.33,
    range: "Moda 6,5–7,0",
  },
  {
    code: "Atleta 10",
    mean: 8.0,
    sd: 0.71,
    range: "Range 7–9",
  },
];

function classifyZ(z: number) {
  if (z > 1.5)
    return {
      label: "Overload Individuale (> +1,5 SD)",
      badge: "bg-rose-600 text-white",
      bar: "bg-rose-600",
    };
  if (z > 1.0)
    return {
      label: "Attenzione (+1,0 .. +1,5 SD)",
      badge: "bg-amber-500 text-white",
      bar: "bg-amber-500",
    };
  if (z < -1.0)
    return {
      label: "Zona Scarico (< -1,0 SD)",
      badge: "bg-sky-600 text-white",
      bar: "bg-sky-500",
    };
  return {
    label: "Fascia Normale (-1,0 .. +1,0 SD)",
    badge: "bg-emerald-600 text-white",
    bar: "bg-emerald-500",
  };
}

export function Chart4ZScoreSimulator() {
  const [rawRpe, setRawRpe] = useState<7 | 8 | 9>(7);

  return (
    <ResearchChartShell
      code="4"
      title='Simulatore Z-Score Intra-Individuale: Stesso Voto Grezzo, Significato Opposto'
      subtitle="Seleziona un voto grezzo RPE (7,0 · 8,0 · 9,0) per osservare la reale deviazione rispetto alla baseline storica di ciascun atleta"
      datasetTag={DATASET_TAG}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          {([7, 8, 9] as const).map((val) => (
            <button
              key={val}
              type="button"
              onClick={() => setRawRpe(val)}
              className={`rounded-md px-3 py-1 font-semibold transition-colors ${
                rawRpe === val
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              RPE {val},0
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        {ZSCORE_ATHLETES.map((a) => {
          const z = (rawRpe - a.mean) / a.sd;
          const zClamped = Math.max(-2.5, Math.min(2.5, z));
          const barHalfPct = (Math.abs(zClamped) / 2.5) * 50;
          const info = classifyZ(z);
          return (
            <div
              key={`${rawRpe}-${a.code}`}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <span className="font-mono text-sm font-extrabold text-slate-900">
                    {a.code}
                  </span>
                  <span className="ml-2 font-mono text-[11px] text-slate-500">
                    Baseline μ = {a.mean.toFixed(2).replace(".", ",")} ±{" "}
                    {a.sd.toFixed(2).replace(".", ",")} ({a.range})
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="rounded bg-[#0B1528] px-2.5 py-0.5 font-mono text-xs font-extrabold text-[#E6FF00]">
                    Z = {z >= 0 ? `+${z.toFixed(2).replace(".", ",")}` : z.toFixed(2).replace(".", ",")}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] font-bold ${info.badge}`}
                  >
                    {info.label}
                  </span>
                </div>
              </div>

              {/* Diverging Z-Score Bar (-2.5 to +2.5 SD) */}
              <div className="relative mt-3 h-5 w-full overflow-hidden rounded bg-slate-200/80">
                {/* Normal band -1 to +1 SD (30% to 70%) */}
                <div
                  className="absolute inset-y-0 border-x border-emerald-400/70 bg-emerald-100/40"
                  style={{ left: "30%", width: "40%" }}
                />
                {/* Zero center line */}
                <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-slate-700" />
                <motion.div
                  key={`${rawRpe}-${a.code}-z`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.max(1.5, barHalfPct)}%` }}
                  transition={{ duration: 0.4 }}
                  className={`absolute inset-y-0.5 rounded-sm ${info.bar}`}
                  style={
                    z >= 0
                      ? { left: "50%" }
                      : { right: "50%" }
                  }
                />
              </div>

              <div className="mt-1 flex justify-between font-mono text-[9.5px] text-slate-400">
                <span>-2,5 SD</span>
                <span>-1,0 SD</span>
                <span className="font-bold text-slate-600">0,0</span>
                <span>+1,0 SD</span>
                <span>+2,5 SD</span>
              </div>
            </div>
          );
        })}
      </div>
    </ResearchChartShell>
  );
}

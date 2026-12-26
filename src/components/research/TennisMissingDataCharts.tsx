"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG =
  "Audit Metodologico ATP · 440 Sessioni · 564 Giorni · 245 Test LOO";
const SOURCE_CAPTION =
  "Fonte dati: MOV3 Project S.r.l. — Data Science & Performance Lab (2026)";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Radiografia Copertura Telemetrica (N = 440 Sessioni)             */
/* -------------------------------------------------------------------------- */
interface CoverageCategory {
  id: string;
  label: string;
  measured: number;
  total: number;
  measuredPct: number;
  missingPct: number;
  riskNote: string;
}

const COVERAGE_CATEGORIES: CoverageCategory[] = [
  {
    id: "torneo",
    label: "Practice On-Site / Torneo",
    measured: 83,
    total: 114,
    measuredPct: 72.8,
    missingPct: 27.2,
    riskNote:
      "Copertura elevata negli allenamenti in sede di torneo; le omissioni residui riguardano brevi rifiniture pre-match o sparring improvvisati.",
  },
  {
    id: "set",
    label: "Practice Match / Set",
    measured: 53,
    total: 85,
    measuredPct: 62.4,
    missingPct: 37.6,
    riskNote:
      "I set di allenamento generano 1,03 DecHI/min: ignorare il 37,6% non indossato sottostima sensibilmente il carico preparatorio.",
  },
  {
    id: "base",
    label: "Drills / Tennis Base",
    measured: 44,
    total: 77,
    measuredPct: 57.1,
    missingPct: 42.9,
    riskNote:
      "Sessioni tecniche a minore intensità eccentrica (0,58 DecHI/min), ma essenziali per mantenere continuità del volume cronico.",
  },
  {
    id: "singolare",
    label: "Match Singolare Ufficiale",
    measured: 59,
    total: 119,
    measuredPct: 49.6,
    missingPct: 50.4,
    riskNote:
      "Metà dei singolari (60/119, picco nei Grand Slam 3 su 5) si disputa senza corpetto, ma concentra la massima intensità (6,31 TL High/min e 1,47 DecHI/min) con durata ATP certificata al 100%.",
  },
  {
    id: "doppio",
    label: "Match Doppio Ufficiale",
    measured: 6,
    total: 32,
    measuredPct: 18.8,
    missingPct: 81.2,
    riskNote:
      "81,2% senza sensore (26/32): pur avendo TL/min più contenuto (21,71), aggiunge 0,94 DecHI/min di carico cumulativo nei tornei multi-impegno.",
  },
];

export function Chart1TelemetryCoverage() {
  const [selectedId, setSelectedId] = useState<string>("singolare");
  const active =
    COVERAGE_CATEGORIES.find((c) => c.id === selectedId) ??
    COVERAGE_CATEGORIES[3];

  return (
    <ResearchChartShell
      code="1"
      title="Radiografia della Copertura Telemetrica Reale nel Circuito ATP (N = 440 Sessioni)"
      subtitle="Distribuzione tra acquisizioni dirette con sensore IMU/GPS (257 · 58,4%) e sessioni con durata certificata ATP senza corpetto (183 · 41,6%)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-3">
        <div className="flex flex-wrap gap-4 text-[11px]">
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#185CFF]">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" />
            Sensore Diretto Indossato (58,4% globale)
          </span>
          <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
            <span className="h-2.5 w-2.5 rounded-sm bg-rose-400" />
            Senza Sensore — Durata Certificata ATP (41,6% globale)
          </span>
        </div>

        {COVERAGE_CATEGORIES.map((cat) => {
          const isSel = cat.id === selectedId;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedId(cat.id)}
              className={`block w-full rounded-xl border p-3.5 text-left transition-all ${
                isSel
                  ? "border-[#185CFF] bg-blue-50/40 shadow-sm"
                  : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
              }`}
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-bold text-slate-900">{cat.label}</span>
                <span className="font-mono text-[11px] text-slate-600">
                  <strong className="text-[#185CFF]">
                    {cat.measured}/{cat.total} ({cat.measuredPct.toFixed(1).replace(".", ",")}%)
                  </strong>{" "}
                  sensore ·{" "}
                  <strong className="text-rose-600">
                    {cat.total - cat.measured} ({cat.missingPct.toFixed(1).replace(".", ",")}%)
                  </strong>{" "}
                  gap
                </span>
              </div>

              <div className="mt-2 flex h-4 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.measuredPct}%` }}
                  transition={{ duration: 0.45 }}
                  className="h-full bg-[#185CFF]"
                />
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${cat.missingPct}%` }}
                  transition={{ duration: 0.45, delay: 0.05 }}
                  className="h-full bg-rose-400/90"
                />
              </div>
            </button>
          );
        })}

        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E6FF00]">
            IMPATTO OPERATIVO // {active.label}
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
            {active.riskNote}
          </p>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Simulazione 564 Giorni: Zero-Filling vs Continuo Ibrido          */
/* -------------------------------------------------------------------------- */
type Chart2Tab = "cases" | "confusion";

export function Chart2ZeroFillingDisaster() {
  const [tab, setTab] = useState<Chart2Tab>("cases");

  return (
    <ResearchChartShell
      code="2"
      title="Il Disastro Matematico dello Zero-Filling su 564 Giorni Consecutivi"
      subtitle={
        tab === "cases"
          ? "I due errori opposti sui casi reali: Falso Spike 1,84 in C1 (denominatore mutilato) e Falso Scarico 0,42 in C3 (numeratore azzerato)"
          : "Audit stagionale su 564 giorni: 55,5% di errata classificazione ACWR (313 giorni) e sottostima media cronica del −45,4%"
      }
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setTab("cases")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              tab === "cases"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Casi Reali (C1 vs C3)
          </button>
          <button
            type="button"
            onClick={() => setTab("confusion")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              tab === "confusion"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Audit 564 Giorni (55,5%)
          </button>
        </div>
      }
    >
      {tab === "cases" ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {/* Case C1: False Red Spike */}
          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4">
            <span className="rounded-full border border-rose-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700">
              ERRORE 1 // BOMBA SUL DENOMINATORE (GG 8–28)
            </span>
            <h5 className="mt-2 text-sm font-extrabold text-slate-900">
              Torneo ATP 500 Vinto (C1 · 5/5 Match Sensore)
            </h5>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              I buchi delle 3 settimane precedenti mutilano la Base Cronica da{" "}
              <strong>15.852 AU</strong> a <strong>9.906 AU</strong>: al rientro
              con sensore esplode un <strong>falso allarme rosso</strong>.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="font-bold text-rose-700">
                    Solo-Sensore (Zero-Filling)
                  </span>
                  <span className="font-extrabold text-rose-700">
                    ACWR 1,84 (FALSO ROSSO)
                  </span>
                </div>
                <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-rose-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "92%" }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded-full bg-rose-600"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="font-bold text-emerald-700">
                    Continuo Ibrido MOV3
                  </span>
                  <span className="font-extrabold text-emerald-700">
                    ACWR 1,10 (SWEET SPOT)
                  </span>
                </div>
                <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-emerald-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "55%" }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="h-full rounded-full bg-emerald-600"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Case C3: False Underload */}
          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
            <span className="rounded-full border border-amber-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-amber-800">
              ERRORE 2 // FALSO SCARICO SUL NUMERATORE (GG 1–7)
            </span>
            <h5 className="mt-2 text-sm font-extrabold text-slate-900">
              Finale Grand Slam 3 su 5 (C3 · 20.638 AU Reali)
            </h5>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              Senza imputazione delle gare Slam, il tracciato legge appena{" "}
              <strong>1.882 AU</strong> invece di <strong>20.638 AU</strong>,
              classificando la settimana più dura dell&apos;anno come
              &ldquo;de-allenamento&rdquo;.
            </p>

            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="font-bold text-amber-800">
                    Solo-Sensore (Zero-Filling)
                  </span>
                  <span className="font-extrabold text-amber-800">
                    ACWR 0,42 (FALSO UNDERLOAD)
                  </span>
                </div>
                <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-amber-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "21%" }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded-full bg-amber-500"
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-mono text-[11px]">
                  <span className="font-bold text-[#185CFF]">
                    Continuo Ibrido MOV3
                  </span>
                  <span className="font-extrabold text-[#185CFF]">
                    ACWR 1,42 (PICCO SLAM)
                  </span>
                </div>
                <div className="mt-1 h-3 w-full overflow-hidden rounded-full bg-blue-100">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: "71%" }}
                    transition={{ duration: 0.45, delay: 0.08 }}
                    className="h-full rounded-full bg-[#185CFF]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-5 text-white">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
            Ripartizione dei 564 Giorni Consecutivi — Zero-Filling vs Reale
          </p>

          {/* Stacked Bar */}
          <div className="mt-4 flex h-9 w-full overflow-hidden rounded-xl bg-slate-800 font-mono text-[10px] font-bold">
            <div
              className="flex items-center justify-center bg-emerald-500 text-slate-950"
              style={{ width: "44.5%" }}
            >
              251 gg Corretti (44,5%)
            </div>
            <div
              className="flex items-center justify-center bg-rose-500 text-white"
              style={{ width: "17.9%" }}
            >
              101 Falsi Rossi
            </div>
            <div
              className="flex items-center justify-center bg-amber-400 text-slate-950"
              style={{ width: "22.3%" }}
            >
              126 Falsi Underload
            </div>
            <div
              className="flex items-center justify-center bg-slate-500 text-white"
              style={{ width: "15.3%" }}
            >
              86 Altri
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
              <p className="font-mono text-[9.5px] uppercase text-slate-400">
                Giorni Errati Totali
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-rose-400">
                313 / 564 (55,5%)
              </p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
              <p className="font-mono text-[9.5px] uppercase text-slate-400">
                Base Cronica Media
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-amber-300">
                −45,4%
              </p>
              <p className="font-mono text-[9.5px] text-slate-400">
                6.328 vs 11.468 AU
              </p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
              <p className="font-mono text-[9.5px] uppercase text-slate-400">
                Errore Medio ACWR
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-sky-300">
                ±0,52 pt
              </p>
            </div>
            <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
              <p className="font-mono text-[9.5px] uppercase text-slate-400">
                90° Percentile Errore
              </p>
              <p className="mt-1 font-mono text-lg font-extrabold text-rose-400">
                ±1,14 pt
              </p>
            </div>
          </div>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Benchmark Leave-One-Out (n = 245) su 4 Metodi                    */
/* -------------------------------------------------------------------------- */
type MetricKey = "dechi" | "acchi" | "tlhigh" | "tl" | "rates";

interface MethodBench {
  method: string;
  mae: number;
  maeLabel: string;
  r: string;
  matchBias: string;
  isMov3?: boolean;
}

const LOO_BENCHMARKS: Record<
  Exclude<MetricKey, "rates">,
  {
    title: string;
    unit: string;
    maxMae: number;
    highlightNote: string;
    rows: MethodBench[];
  }
> = {
  dechi: {
    title: "Decelerazioni Intense (DecHI)",
    unit: "eventi / sessione",
    maxMae: 90,
    highlightNote:
      "Errore dimezzato (−52%) rispetto alla durata generica (15,0 vs 31,4 eventi), r = 0,943 e bias sui Match azzerato da −55,1 a +0,1 eventi.",
    rows: [
      { method: "0. Zero-Filling", mae: 85.8, maeLabel: "85,8", r: "—", matchBias: "−182,8" },
      { method: "1. Media Globale Fissa", mae: 49.8, maeLabel: "49,8", r: "0,000", matchBias: "−97,0" },
      { method: "2. Durata × Tasso Generico", mae: 31.4, maeLabel: "31,4", r: "0,826", matchBias: "−55,1" },
      { method: "3. Modello Stratificato MOV3", mae: 15.0, maeLabel: "15,0", r: "0,943", matchBias: "+0,1", isMov3: true },
    ],
  },
  acchi: {
    title: "Accelerazioni Intense (AccHI)",
    unit: "eventi / sessione",
    maxMae: 75,
    highlightNote:
      "MAE dimezzato da 30,3 (r = 0,789, bias Match −51,7) a 14,1 eventi (r = 0,938, bias Match +0,1).",
    rows: [
      { method: "0. Zero-Filling", mae: 71.2, maeLabel: "71,2", r: "—", matchBias: "−148,0" },
      { method: "1. Media Globale Fissa", mae: 44.6, maeLabel: "44,6", r: "0,000", matchBias: "−81,2" },
      { method: "2. Durata × Tasso Generico", mae: 30.3, maeLabel: "30,3", r: "0,789", matchBias: "−51,7" },
      { method: "3. Modello Stratificato MOV3", mae: 14.1, maeLabel: "14,1", r: "0,938", matchBias: "+0,1", isMov3: true },
    ],
  },
  tlhigh: {
    title: "Fascia Esplosiva TL High (>1,5 g)",
    unit: "AU / sessione",
    maxMae: 420,
    highlightNote:
      "MAE ridotto del −31,7% (103,8 vs 152,0 AU), r sale da 0,763 a 0,869 ed elimina la sottostima sistematica di −255,2 AU sui singolari ufficiali.",
    rows: [
      { method: "0. Zero-Filling", mae: 398.0, maeLabel: "398,0 AU", r: "—", matchBias: "−764,0 AU" },
      { method: "1. Media Globale Fissa", mae: 215.4, maeLabel: "215,4 AU", r: "0,000", matchBias: "−396,0 AU" },
      { method: "2. Durata × Tasso Generico", mae: 152.0, maeLabel: "152,0 AU", r: "0,763", matchBias: "−255,2 AU" },
      { method: "3. Modello Stratificato MOV3", mae: 103.8, maeLabel: "103,8 AU", r: "0,869", matchBias: "+0,5 AU", isMov3: true },
    ],
  },
  tl: {
    title: "Training Load Totale (AU)",
    unit: "AU / sessione",
    maxMae: 2200,
    highlightNote:
      "r = 0,952 e MedAPE 10,1%: il modello stratificato azzera il bias residuo sui Match da −56,3 AU a +0,8 AU.",
    rows: [
      { method: "0. Zero-Filling", mae: 2141.7, maeLabel: "2.141,7 AU", r: "—", matchBias: "−2.999,0 AU" },
      { method: "1. Media Globale Fissa", mae: 757.1, maeLabel: "757,1 AU", r: "0,000", matchBias: "−895,0 AU" },
      { method: "2. Durata × Tasso Generico", mae: 234.7, maeLabel: "234,7 AU", r: "0,948", matchBias: "−56,3 AU" },
      { method: "3. Modello Stratificato MOV3", mae: 231.4, maeLabel: "231,4 AU", r: "0,952", matchBias: "+0,8 AU", isMov3: true },
    ],
  },
};

const CLASS_RATES = [
  { cls: "Drills / Tennis Base (n=44)", tl: "24,24", tlHigh: "2,41", dec: "0,58", acc: "0,23", hml: "1,59" },
  { cls: "Practice On-Site / Torneo (n=83)", tl: "25,84", tlHigh: "2,96", dec: "0,70", acc: "0,54", hml: "2,22" },
  { cls: "Practice Match / Set (n=53)", tl: "24,84", tlHigh: "3,91", dec: "1,03", acc: "0,83", hml: "2,72" },
  { cls: "Match Doppio (n=6)", tl: "21,71", tlHigh: "2,57", dec: "0,94", acc: "0,73", hml: "2,08" },
  { cls: "Match Singolare Ufficiale (n=59)", tl: "25,79", tlHigh: "6,31 (2,6×)", dec: "1,47 (2,5×)", acc: "1,22 (5,3×)", hml: "4,00", highlight: true },
];

export function Chart3LooBenchmark() {
  const [metric, setMetric] = useState<MetricKey>("dechi");

  return (
    <ResearchChartShell
      code="3"
      title="Benchmark Validazione Leave-One-Out (n = 245 Sessioni Misurate)"
      subtitle="Confronto MAE, correlazione (r) e bias sui Match tra 4 metodi di imputazione + tabella dei tassi al minuto stratificati"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-medium">
          {(
            [
              { id: "dechi", label: "DecHI" },
              { id: "acchi", label: "AccHI" },
              { id: "tlhigh", label: "TL High" },
              { id: "tl", label: "TL Totale" },
              { id: "rates", label: "Tassi / min" },
            ] as { id: MetricKey; label: string }[]
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMetric(btn.id)}
              className={`rounded-md px-2 py-1 transition-colors ${
                metric === btn.id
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
      {metric === "rates" ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[540px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[10px] uppercase text-slate-500">
              <tr>
                <th className="px-3.5 py-2.5">Classe Contestuale (n = 245)</th>
                <th className="px-3 py-2.5">TL/min</th>
                <th className="px-3 py-2.5">TL High/min</th>
                <th className="px-3 py-2.5">DecHI/min</th>
                <th className="px-3 py-2.5">AccHI/min</th>
                <th className="px-3 py-2.5">HML m/min</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11.5px]">
              {CLASS_RATES.map((row) => (
                <tr
                  key={row.cls}
                  className={row.highlight ? "bg-blue-50/70 font-bold" : ""}
                >
                  <td className="px-3.5 py-2.5 font-sans font-semibold text-slate-900">
                    {row.cls}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">{row.tl}</td>
                  <td
                    className={`px-3 py-2.5 ${
                      row.highlight ? "text-[#185CFF]" : "text-slate-700"
                    }`}
                  >
                    {row.tlHigh}
                  </td>
                  <td
                    className={`px-3 py-2.5 ${
                      row.highlight ? "text-rose-600" : "text-slate-700"
                    }`}
                  >
                    {row.dec}
                  </td>
                  <td
                    className={`px-3 py-2.5 ${
                      row.highlight ? "text-amber-700" : "text-slate-700"
                    }`}
                  >
                    {row.acc}
                  </td>
                  <td className="px-3 py-2.5 text-slate-700">{row.hml}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-2.5">
            {LOO_BENCHMARKS[metric].rows.map((row) => {
              const pct = Math.min(
                100,
                (row.mae / LOO_BENCHMARKS[metric].maxMae) * 100
              );
              return (
                <div
                  key={row.method}
                  className={`rounded-xl border p-3.5 ${
                    row.isMov3
                      ? "border-[#185CFF] bg-blue-50/50"
                      : "border-slate-200 bg-slate-50/50"
                  }`}
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <span
                      className={`font-bold ${
                        row.isMov3 ? "text-[#185CFF]" : "text-slate-800"
                      }`}
                    >
                      {row.method}
                    </span>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
                      <span>
                        MAE:{" "}
                        <strong
                          className={
                            row.isMov3 ? "text-[#185CFF]" : "text-slate-900"
                          }
                        >
                          {row.maeLabel}
                        </strong>
                      </span>
                      <span className="text-slate-500">
                        r = <strong className="text-slate-800">{row.r}</strong>
                      </span>
                      <span
                        className={
                          row.isMov3
                            ? "font-bold text-emerald-700"
                            : "text-rose-600"
                        }
                      >
                        Bias Match: {row.matchBias}
                      </span>
                    </div>
                  </div>
                  <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      key={`${metric}-${row.method}`}
                      initial={{ width: 0 }}
                      animate={{ width: `${pct}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full rounded-full"
                      style={{
                        backgroundColor: row.isMov3 ? "#185CFF" : "#94A3B8",
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <p className="rounded-xl border border-emerald-200 bg-emerald-50/60 px-4 py-3 text-xs leading-relaxed text-emerald-950">
            <strong className="font-mono text-[10px] uppercase tracking-wider text-emerald-800">
              RISULTATO LOO ({LOO_BENCHMARKS[metric].title}):{" "}
            </strong>
            {LOO_BENCHMARKS[metric].highlightNote}
          </p>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Le "Due Leggi di Separazione" MOV3 Analytics                     */
/* -------------------------------------------------------------------------- */
type TrackKey = "trackA" | "trackB";

export function Chart4DataGovernanceSchema() {
  const [active, setActive] = useState<TrackKey>("trackA");

  return (
    <ResearchChartShell
      code="4"
      title='Protocollo di Governance MOV3: Le "Due Leggi di Separazione" nei Database Ibridi'
      subtitle="Quando ESCLUDERE tassativamente i dati imputati (Binario A) e quando INCLUDERLI con flag certificato (Binario B)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <button
          type="button"
          onClick={() => setActive("trackA")}
          className={`rounded-xl border p-5 text-left transition-all ${
            active === "trackA"
              ? "border-rose-500 bg-rose-50/50 shadow-sm"
              : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
          }`}
        >
          <span className="inline-block rounded-full border border-rose-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-rose-700">
            BINARIO A // FILTRO: IMPUTED = NO
          </span>
          <h5 className="mt-2.5 text-base font-extrabold text-slate-900">
            Solo Dati Sensore Reali
          </h5>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
            <li>• Analisi inferenziale &amp; confronto tra superfici (Hard/Clay/Grass)</li>
            <li>• Profilazione biomeccanica, Vmax e Worst-Case Scenarios (5s–1min)</li>
            <li>• Screening di asimmetrie bilaterali acute e picchi stocastici</li>
          </ul>
          <p className="mt-3 border-t border-rose-200/70 pt-2.5 text-[11px] font-medium text-rose-900">
            <strong>Perché escludere le stime:</strong> le ricostruzioni lineari
            ridurrebbero artificialmente la varianza reale introducendo
            circolarità statistica.
          </p>
        </button>

        <button
          type="button"
          onClick={() => setActive("trackB")}
          className={`rounded-xl border p-5 text-left transition-all ${
            active === "trackB"
              ? "border-[#185CFF] bg-blue-50/50 shadow-sm"
              : "border-slate-200 bg-slate-50/50 hover:bg-slate-50"
          }`}
        >
          <span className="inline-block rounded-full border border-blue-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-[#185CFF]">
            BINARIO B // FILTRO: IBRIDO FLAGGATO (IMPUTED = Y/N)
          </span>
          <h5 className="mt-2.5 text-base font-extrabold text-slate-900">
            Serie Continua Ibrida (Sensore + Stratificato)
          </h5>
          <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-slate-700">
            <li>• Serie storiche longitudinali &amp; Base Cronica a 28 giorni</li>
            <li>• Calcolo rolling ACWR (TL, TL High &gt;1,5 g, DecHI)</li>
            <li>• Gestione micro-tapering e triage recupero a 48 ore</li>
          </ul>
          <p className="mt-3 border-t border-blue-200/70 pt-2.5 text-[11px] font-medium text-blue-950">
            <strong>Perché includere le stime:</strong> preserva l&apos;integrità
            del denominatore cronico ed elimina il 55,5% degli errori decisionali
            lungo la stagione.
          </p>
        </button>
      </div>
    </ResearchChartShell>
  );
}

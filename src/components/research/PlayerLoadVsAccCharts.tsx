"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG = "Dataset Sport di Squadra · 6 Archetipi (RDM, 2024)";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Scostamento % dalla Media Squadra in Gara (P1..P6)               */
/* -------------------------------------------------------------------------- */
const MATCH_ARCHETYPES = [
  {
    code: "P1",
    name: "Interno / Spazio Stretto",
    vaPct: -4,
    vaAu: 2065,
    plPct: -20,
    plAu: 421,
  },
  {
    code: "P2",
    name: "Centrale / Transizione Corta",
    vaPct: -9,
    vaAu: 1957,
    plPct: -11,
    plAu: 468,
  },
  {
    code: "P3",
    name: "Box-to-Box / Misto",
    vaPct: 3,
    vaAu: 2216,
    plPct: 10,
    plAu: 579,
  },
  {
    code: "P4",
    name: "Regista Dinamico / Alta Frequenza",
    vaPct: 14,
    vaAu: 2452,
    plPct: 6,
    plAu: 558,
  },
  {
    code: "P5",
    name: "Creatore / Spazio Intermedio",
    vaPct: -2,
    vaAu: 2108,
    plPct: 15,
    plAu: 605,
  },
  {
    code: "P6",
    name: "Esterno / Campo Aperto & Sprint",
    vaPct: 1,
    vaAu: 2173,
    plPct: 30,
    plAu: 684,
  },
];

export function Chart1MatchArchetypesDivergence() {
  const [mode, setMode] = useState<"pct" | "au">("pct");

  return (
    <ResearchChartShell
      code="1"
      title="Gara Ufficiale: Scostamento dalla Media Squadra per i 6 Archetipi (P1–P6)"
      subtitle="Volume Accelerativo compatto (-9% .. +14%, media 2.151 AU) vs Player Load fortemente polarizzato (-20% .. +30%, media 526 AU, SD 17%)"
      datasetTag={DATASET_TAG}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode("pct")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              mode === "pct"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            % Scostamento
          </button>
          <button
            type="button"
            onClick={() => setMode("au")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              mode === "au"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Valori Assoluti (AU)
          </button>
        </div>
      }
    >
      <div className="mb-3 flex flex-wrap items-center gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> Volume
          Accelerativo (Media 2.151 AU)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> Player Load
          (Media 526 AU · SD 17%)
        </span>
      </div>

      <div className="space-y-3">
        {MATCH_ARCHETYPES.map((a) => {
          const vaHalf = (Math.abs(a.vaPct) / 35) * 50;
          const plHalf = (Math.abs(a.plPct) / 35) * 50;

          return (
            <div
              key={`${mode}-${a.code}`}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
            >
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-bold text-slate-900">
                  <span className="font-mono text-[#185CFF]">{a.code}</span> —{" "}
                  {a.name}
                </span>
                <span className="font-mono text-[11px] text-slate-600">
                  Vol. Acc:{" "}
                  <strong className="text-[#185CFF]">
                    {mode === "pct"
                      ? `${a.vaPct >= 0 ? "+" : ""}${a.vaPct}%`
                      : `${a.vaAu.toLocaleString("it-IT")} AU`}
                  </strong>{" "}
                  · PL:{" "}
                  <strong className="text-slate-900">
                    {mode === "pct"
                      ? `${a.plPct >= 0 ? "+" : ""}${a.plPct}%`
                      : `${a.plAu} AU`}
                  </strong>
                </span>
              </div>

              {mode === "pct" ? (
                <div className="space-y-1.5">
                  <div className="relative h-3.5 w-full overflow-hidden rounded bg-blue-100/60">
                    <div className="absolute inset-y-0 left-1/2 w-px bg-slate-500" />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(1.5, vaHalf)}%` }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-y-0.5 rounded-sm bg-[#185CFF]"
                      style={a.vaPct >= 0 ? { left: "50%" } : { right: "50%" }}
                    />
                  </div>
                  <div className="relative h-3.5 w-full overflow-hidden rounded bg-slate-200/80">
                    <div className="absolute inset-y-0 left-1/2 w-px bg-slate-500" />
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(1.5, plHalf)}%` }}
                      transition={{ duration: 0.45 }}
                      className="absolute inset-y-0.5 rounded-sm bg-[#0B1528]"
                      style={a.plPct >= 0 ? { left: "50%" } : { right: "50%" }}
                    />
                  </div>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <div className="h-3.5 w-full overflow-hidden rounded bg-blue-100/60">
                    <div
                      className="h-full rounded bg-[#185CFF]"
                      style={{ width: `${(a.vaAu / 2600) * 100}%` }}
                    />
                  </div>
                  <div className="h-3.5 w-full overflow-hidden rounded bg-slate-200/80">
                    <div
                      className="h-full rounded bg-[#0B1528]"
                      style={{ width: `${(a.plAu / 720) * 100}%` }}
                    />
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {mode === "pct" && (
        <div className="mt-2 flex justify-between font-mono text-[9.5px] text-slate-400">
          <span>-35%</span>
          <span>-17%</span>
          <span className="font-bold text-slate-600">0% (Media Match)</span>
          <span>+17%</span>
          <span>+35%</span>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — % del Proprio Riferimento Gara (Tipo 1 vs Tipo 2)                */
/* -------------------------------------------------------------------------- */
const TRAINING_COMPARISON = {
  t1: {
    label: "Allenamento Tipo 1",
    subtitle:
      "Media squadra: Player Load 98% (media ruoli 101%) vs Volume Accelerativo 83% — inversione sugli estremi (P1/P2 >100%, P6/P5/P3 77%–88%)",
    rows: [
      { code: "P1", name: "Interno / Spazio Stretto", pl: 118, va: 84 },
      { code: "P2", name: "Centrale / Transizione Corta", pl: 108, va: 89 },
      { code: "P3", name: "Box-to-Box / Misto", pl: 88, va: 82 },
      { code: "P4", name: "Regista Dinamico", pl: 98, va: 76 },
      { code: "P5", name: "Creatore / Spazio Intermedio", pl: 85, va: 91 },
      { code: "P6", name: "Esterno / Campo Aperto", pl: 77, va: 79 },
    ],
  },
  t2: {
    label: "Allenamento Tipo 2",
    subtitle:
      "Media squadra: Player Load 81%–82% vs Volume Accelerativo 67% — solo P4 supera il 100% del proprio riferimento gara in Player Load",
    rows: [
      { code: "P1", name: "Interno / Spazio Stretto", pl: 94, va: 66 },
      { code: "P2", name: "Centrale / Transizione Corta", pl: 88, va: 73 },
      { code: "P3", name: "Box-to-Box / Misto", pl: 74, va: 65 },
      { code: "P4", name: "Regista Dinamico", pl: 103, va: 64 },
      { code: "P5", name: "Creatore / Spazio Intermedio", pl: 72, va: 75 },
      { code: "P6", name: "Esterno / Campo Aperto", pl: 63, va: 61 },
    ],
  },
};

export function Chart2TrainingVsMatchIndividual() {
  const [session, setSession] = useState<"t1" | "t2">("t1");
  const current = TRAINING_COMPARISON[session];

  return (
    <ResearchChartShell
      code="2"
      title="% del Proprio Riferimento Gara per Archetipo — Allenamento Tipo 1 vs Tipo 2"
      subtitle={current.subtitle}
      datasetTag={DATASET_TAG}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setSession("t1")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              session === "t1"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Allenamento Tipo 1
          </button>
          <button
            type="button"
            onClick={() => setSession("t2")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              session === "t2"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Allenamento Tipo 2
          </button>
        </div>
      }
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
        <div className="flex flex-wrap gap-4">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> Player Load
            (% Match Individuale)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> Volume
            Accelerativo (% Match Individuale)
          </span>
        </div>
        <span className="font-mono text-[10.5px] font-bold text-rose-600">
          --- Target 100% Match Individuale
        </span>
      </div>

      {/* Scale 0 to 130% -> 100% marker at 76.92% */}
      <div className="space-y-3">
        {current.rows.map((r) => (
          <div
            key={`${session}-${r.code}`}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
          >
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <span className="font-bold text-slate-900">
                <span className="font-mono text-[#185CFF]">{r.code}</span> —{" "}
                {r.name}
              </span>
              <span className="font-mono text-[11px]">
                PL:{" "}
                <strong
                  className={
                    r.pl > 100
                      ? "text-rose-600"
                      : r.pl < 85
                      ? "text-amber-600"
                      : "text-slate-900"
                  }
                >
                  {r.pl}%
                </strong>{" "}
                · Vol. Acc:{" "}
                <strong className="text-[#185CFF]">{r.va}%</strong>
              </span>
            </div>

            <div className="relative space-y-1.5">
              {/* Vertical 100% dashed reference line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 z-10 border-l-2 border-dashed border-rose-500"
                style={{ left: "76.92%" }}
              />
              <div className="h-3.5 w-full overflow-hidden rounded bg-slate-200/80">
                <motion.div
                  key={`${session}-${r.code}-pl`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(r.pl / 130) * 100}%` }}
                  transition={{ duration: 0.45 }}
                  className={`h-full rounded ${
                    r.pl > 100 ? "bg-rose-600" : "bg-[#0B1528]"
                  }`}
                />
              </div>
              <div className="h-3.5 w-full overflow-hidden rounded bg-blue-100/70">
                <motion.div
                  key={`${session}-${r.code}-va`}
                  initial={{ width: 0 }}
                  animate={{ width: `${(r.va / 130) * 100}%` }}
                  transition={{ duration: 0.45 }}
                  className="h-full rounded bg-[#185CFF]"
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Matrice Comparativa Gara / Tipo 1 / Tipo 2 & Compressione SD     */
/* -------------------------------------------------------------------------- */
export function Chart3CoherenceAndDispersion() {
  const ratioGroups = [
    { label: "Gara Ufficiale", va: 100, pl: 100 },
    { label: "Allenamento Tipo 1", va: 83, pl: 98 },
    { label: "Allenamento Tipo 2", va: 67, pl: 81 },
  ];

  const sdBars = [
    { label: "Gara Ufficiale", sd: 17, note: "Forte polarizzazione ruoli" },
    { label: "Allenamento Tipo 1", sd: 10, note: "Range 9%–11% (compressa)" },
    { label: "Allenamento Tipo 2", sd: 10, note: "Range 9%–11% (compressa)" },
  ];

  return (
    <ResearchChartShell
      code="3"
      title="Coerenza tra Sedute (Tipo 2 / Tipo 1 = 81%–82%) vs Gap dalla Gara (15–18 pt) & Compressione SD"
      subtitle="Tra allenamenti i due indici scalano in parallelo, ma rispetto alla Gara emerge uno scarto sistematico di 15–18 punti e il dimezzamento della SD"
      datasetTag={DATASET_TAG}
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Left panel: Ratios vs Match */}
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-700">
            Rapporto sul Match (100%)
          </p>
          <div className="mt-4 space-y-3.5">
            {ratioGroups.map((g) => (
              <div key={g.label} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-slate-900">{g.label}</span>
                  <span className="font-mono text-[11px]">
                    Vol. Acc <strong className="text-[#185CFF]">{g.va}%</strong>{" "}
                    · PL <strong className="text-slate-900">{g.pl}%</strong>
                  </span>
                </div>
                <div className="space-y-1">
                  <div className="h-3 w-full overflow-hidden rounded bg-blue-100">
                    <div
                      className="h-full rounded bg-[#185CFF]"
                      style={{ width: `${g.va}%` }}
                    />
                  </div>
                  <div className="h-3 w-full overflow-hidden rounded bg-slate-200">
                    <div
                      className="h-full rounded bg-[#0B1528]"
                      style={{ width: `${g.pl}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#185CFF]/25 bg-[#F4F7FF] px-3 py-2 font-mono text-[11px]">
            <span className="font-semibold text-slate-700">
              Rapporto Interno Tipo 2 / Tipo 1:
            </span>
            <span className="font-extrabold text-[#185CFF]">
              Vol. Acc 81% · PL 82%
            </span>
          </div>
        </div>

        {/* Right panel: SD Compression */}
        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#E6FF00]">
            Dispersione Inter-Individuale Player Load (SD %)
          </p>
          <p className="mt-1 text-xs text-slate-300">
            Negli allenamenti collettivi gli spazi più standardizzati dimezzano
            la variabilità rispetto alla Gara Ufficiale.
          </p>
          <div className="mt-5 space-y-4">
            {sdBars.map((s) => (
              <div key={s.label} className="space-y-1.5">
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-bold text-white">{s.label}</span>
                  <span className="font-mono text-xs font-extrabold text-[#E6FF00]">
                    SD {s.sd === 17 ? "17%" : "9%–11%"}
                  </span>
                </div>
                <div className="h-4 w-full overflow-hidden rounded bg-white/10">
                  <div
                    className={`h-full rounded ${
                      s.sd === 17 ? "bg-[#E6FF00]" : "bg-[#38BDF8]"
                    }`}
                    style={{ width: `${(s.sd / 20) * 100}%` }}
                  />
                </div>
                <p className="font-mono text-[10px] text-slate-400">{s.note}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Matrice Operativa a 4 Quadranti (PL % Match × Vol. Acc % Match)  */
/* -------------------------------------------------------------------------- */
const QUADRANTS = [
  {
    id: "q1",
    code: "QUADRANTE 01",
    title: "Vol. Acc Alto + PL Contenuto",
    badge: "Alta Densità Spazi Stretti",
    diagnosis:
      "Alta densità accelerativa e frenante in spazi ridotti senza velocità di punta (es. duelli ravvicinati e continui cambi di inerzia).",
    action:
      "Monitorare lo stress neuromuscolare eccentrico/concentrico locale anche se il Player Load complessivo appare moderato.",
    accent: "border-sky-300 bg-sky-50/70",
  },
  {
    id: "q2",
    code: "QUADRANTE 02",
    title: "PL Alto (>100%) + Vol. Acc Moderato",
    badge: "Tipico su P1 / P2 in Tipo 1",
    diagnosis:
      "Eccesso di corsa ritmica lineare e impatti verticali rispetto al modello di gara del proprio archetipo.",
    action:
      "Tagliare volume locomotore generico non specifico per proteggere la freschezza neuromuscolare degli archetipi di spazio stretto.",
    accent: "border-rose-300 bg-rose-50/70",
  },
  {
    id: "q3",
    code: "QUADRANTE 03",
    title: "PL < 85% su Campo Aperto (P6/P5)",
    badge: "Falso Positivo Collettivo",
    diagnosis:
      "Con media di squadra apparentemente vicina al 100%, i profili esterni risultano sistematicamente sotto-esposti rispetto alla loro gara.",
    action:
      "Inserire integrazioni individuali ad alta velocità (high-speed top-up) per mantenere la tolleranza tissutale agli sprint di gara.",
    accent: "border-amber-300 bg-amber-50/70",
  },
  {
    id: "q4",
    code: "QUADRANTE 04",
    title: "Allineamento Congiunto (85%–100%)",
    badge: "Stimolo Specifico Ottimale",
    diagnosis:
      "Piena coerenza sia sugli impatti verticali di corsa (Player Load) sia sulla densità accelerativa profonda del ruolo (Volume Accelerativo).",
    action:
      "Mantenere l'architettura dell'esercitazione come riferimento qualitativo per i microcicli di preparazione alla gara.",
    accent: "border-emerald-300 bg-emerald-50/70",
  },
];

export function Chart4DiagnosticQuadrants() {
  const [selected, setSelected] = useState("q2");
  const active = QUADRANTS.find((q) => q.id === selected) ?? QUADRANTS[0];

  return (
    <ResearchChartShell
      code="4"
      title="Matrice Operativa a 4 Quadranti: Player Load (% Match) × Volume Accelerativo (% Match)"
      subtitle="Seleziona un quadrante per visualizzare la diagnosi biomeccanica e l'azione correttiva per lo staff"
      datasetTag={DATASET_TAG}
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {QUADRANTS.map((q) => {
          const isSelected = q.id === selected;
          return (
            <button
              key={q.id}
              type="button"
              onClick={() => setSelected(q.id)}
              className={`rounded-xl border p-4 text-left transition-all ${
                isSelected
                  ? "border-[#185CFF] bg-[#0B1528] text-white shadow-md"
                  : `${q.accent} text-slate-900 hover:border-[#185CFF]/60`
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                    isSelected ? "text-[#E6FF00]" : "text-slate-600"
                  }`}
                >
                  {q.code}
                </span>
                <span
                  className={`rounded-full px-2 py-0.5 font-mono text-[9.5px] font-bold ${
                    isSelected
                      ? "bg-white/10 text-[#93C5FD]"
                      : "bg-white text-slate-700"
                  }`}
                >
                  {q.badge}
                </span>
              </div>
              <p className="mt-2 text-sm font-extrabold">{q.title}</p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[#185CFF]/25 bg-[#F4F7FF] p-4">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#185CFF]">
          {active.code} // {active.title}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-slate-800 sm:text-sm">
          <strong>Diagnosi:</strong> {active.diagnosis}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-800 sm:text-sm">
          <strong>Azione Operativa:</strong> {active.action}
        </p>
      </div>
    </ResearchChartShell>
  );
}

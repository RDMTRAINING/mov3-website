"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG = "Studio Sperimentale Multi-Sensore · RDM (2018)";
const SOURCE_CAPTION = "Fonte dati: Di Maio (2018) — RDM";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Tracciati Accelerometrici Triassiali (Condizione A vs B)         */
/* -------------------------------------------------------------------------- */
type ImuAxis = "res" | "z" | "ml" | "ap";

const IMU_AXIS_LABELS: Record<ImuAxis, { label: string; color: string; desc: string }> = {
  res: {
    label: "Risultante",
    color: "#185CFF",
    desc: "Modulo risultante 3D: picco impulsivo acuto d'ingaggio in Condizione A vs densità prolungata in Condizione B.",
  },
  z: {
    label: "Verticale (Z)",
    color: "#E11D48",
    desc: "Asse verticale: vettore marcato dal basso verso l'alto nell'ingaggio reale; micro-oscillazioni continue sulle corde.",
  },
  ml: {
    label: "Medio-Laterale (X)",
    color: "#D97706",
    desc: "Asse medio-laterale: forte incremento di micro-correzioni posturali ad alta frequenza per governare l'instabilità.",
  },
  ap: {
    label: "Antero-Posteriore (Y)",
    color: "#059669",
    desc: "Asse antero-posteriore: spinta orizzontale con rapido decadimento in A vs tensione modulata continua in B.",
  },
};

function buildWavePath(values: number[], w: number, h: number): string {
  const padX = 16;
  const padY = 14;
  const plotW = w - padX * 2;
  const plotH = h - padY * 2;
  return values
    .map((v, i) => {
      const x = padX + (i / (values.length - 1)) * plotW;
      const y = padY + plotH - v * plotH;
      return `${i === 0 ? "M" : "L"} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(" ");
}

const IMU_REAL: Record<ImuAxis, number[]> = {
  res: [0.12, 0.25, 0.96, 0.84, 0.62, 0.54, 0.45, 0.36, 0.28, 0.22, 0.16, 0.12],
  z: [0.1, 0.22, 0.92, 0.72, 0.52, 0.44, 0.36, 0.28, 0.2, 0.16, 0.12, 0.1],
  ml: [0.08, 0.14, 0.48, 0.42, 0.3, 0.26, 0.22, 0.18, 0.15, 0.12, 0.1, 0.08],
  ap: [0.1, 0.2, 0.78, 0.68, 0.5, 0.4, 0.32, 0.25, 0.2, 0.15, 0.12, 0.1],
};

const IMU_ROPES: Record<ImuAxis, number[]> = {
  res: [
    0.2, 0.46, 0.34, 0.62, 0.48, 0.74, 0.52, 0.78, 0.58, 0.82, 0.6, 0.85, 0.62,
    0.84, 0.66, 0.88, 0.64, 0.8, 0.56, 0.4,
  ],
  z: [
    0.18, 0.42, 0.3, 0.58, 0.42, 0.68, 0.46, 0.72, 0.5, 0.76, 0.54, 0.78, 0.56,
    0.76, 0.6, 0.82, 0.58, 0.74, 0.48, 0.34,
  ],
  ml: [
    0.16, 0.52, 0.32, 0.68, 0.44, 0.78, 0.5, 0.84, 0.56, 0.86, 0.58, 0.88, 0.62,
    0.85, 0.66, 0.9, 0.6, 0.78, 0.5, 0.36,
  ],
  ap: [
    0.14, 0.36, 0.28, 0.48, 0.38, 0.54, 0.42, 0.58, 0.44, 0.62, 0.46, 0.64, 0.48,
    0.6, 0.5, 0.66, 0.48, 0.56, 0.4, 0.28,
  ],
};

export function Chart1ImuComparison() {
  const [axis, setAxis] = useState<ImuAxis>("res");
  const cfg = IMU_AXIS_LABELS[axis];

  return (
    <ResearchChartShell
      code="1"
      title="Tracciati Accelerometrici Triassiali Comparati (IMU 3D)"
      subtitle={cfg.desc}
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[10.5px]">
          {(Object.keys(IMU_AXIS_LABELS) as ImuAxis[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => setAxis(k)}
              className={`rounded-md px-2 py-1 font-semibold transition-colors ${
                axis === k
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {IMU_AXIS_LABELS[k].label}
            </button>
          ))}
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-slate-900">
              Condizione A — Contrasto Reale (~4 s)
            </span>
            <span className="rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[9.5px] font-bold text-[#E6FF00]">
              Picco Impulsivo Unico
            </span>
          </div>
          <svg viewBox="0 0 320 140" className="mt-2 h-32 w-full">
            <line x1="16" y1="126" x2="304" y2="126" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="16" y1="70" x2="304" y2="70" stroke="#E2E8F0" strokeDasharray="3 3" />
            <path
              d={buildWavePath(IMU_REAL[axis], 320, 140)}
              fill="none"
              stroke={cfg.color}
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="160" y="138" textAnchor="middle" className="fill-slate-400 font-mono text-[8.5px]">
              0 s ─────────────── Ingaggio iniziale ─────────────── 4 s
            </text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#185CFF]/25 bg-[#0B1528] p-4 text-white">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] font-bold text-white">
              Condizione B — Instabilità Vincolata (~15 s)
            </span>
            <span className="rounded bg-[#185CFF] px-2 py-0.5 font-mono text-[9.5px] font-bold text-white">
              Micro-Correzioni Dense
            </span>
          </div>
          <svg viewBox="0 0 320 140" className="mt-2 h-32 w-full">
            <line x1="16" y1="126" x2="304" y2="126" stroke="rgba(255,255,255,0.2)" strokeWidth="1" />
            <line x1="16" y1="70" x2="304" y2="70" stroke="rgba(255,255,255,0.12)" strokeDasharray="3 3" />
            <path
              d={buildWavePath(IMU_ROPES[axis], 320, 140)}
              fill="none"
              stroke={axis === "res" ? "#38BDF8" : cfg.color}
              strokeWidth="2.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <text x="160" y="138" textAnchor="middle" className="fill-slate-400 font-mono text-[8.5px]">
              0 s ────────── Oscillazioni multi-planari continue ────────── 15 s
            </text>
          </svg>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Baropodometria Dinamica (PEDAR): Curve Sx/Dx & Somma Forze 9 s   */
/* -------------------------------------------------------------------------- */
const LEFT_REAL = [0.15, 0.92, 0.2, 0.78, 0.18, 0.68, 0.16, 0.56, 0.15];
const RIGHT_REAL = [0.76, 0.18, 0.85, 0.2, 0.72, 0.18, 0.62, 0.16, 0.5];

const LEFT_ROPES = [0.46, 0.58, 0.62, 0.65, 0.68, 0.74, 0.8, 0.88, 0.94];
const RIGHT_ROPES = [0.44, 0.55, 0.6, 0.63, 0.7, 0.76, 0.82, 0.86, 0.92];

export function Chart2BaropodometryKinetics() {
  const [view, setView] = useState<"curves" | "sum">("curves");

  return (
    <ResearchChartShell
      code="2"
      title="Baropodometria Dinamica (PEDAR): Coordinazione Sx/Dx & Forza Plantare Cumulata (9 s)"
      subtitle={
        view === "curves"
          ? "Condizione A: alternanza sinusoidale con picco precoce · Condizione B: co-contrazione bipodalica continua senza scarico con picco tardivo"
          : "Integrale discreto della forza sui frame di acquisizione (ΣF) su finestra omogenea di 9 s: +25,4% nella spinta su corde instabili"
      }
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setView("curves")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              view === "curves"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Curve Sx vs Dx
          </button>
          <button
            type="button"
            onClick={() => setView("sum")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              view === "sum"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Forza Cumulata (9 s)
          </button>
        </div>
      }
    >
      {view === "curves" ? (
        <div className="space-y-3">
          <div className="flex flex-wrap gap-4 text-[11px] text-slate-600">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#185CFF]" /> Piede
              Sinistro (Sx)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-500" /> Piede
              Destro (Dx)
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="font-mono text-[11px] font-bold text-slate-900">
                Condizione A — Alternanza Sinusoidale (Picco Iniziale)
              </p>
              <svg viewBox="0 0 320 140" className="mt-2 h-32 w-full">
                <line x1="16" y1="124" x2="304" y2="124" stroke="#CBD5E1" />
                <path
                  d={buildWavePath(LEFT_REAL, 320, 140)}
                  fill="none"
                  stroke="#185CFF"
                  strokeWidth="2.4"
                />
                <path
                  d={buildWavePath(RIGHT_REAL, 320, 140)}
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth="2.4"
                  strokeDasharray="5 3"
                />
                <circle cx="52" cy="23" r="4.5" fill="#E6FF00" stroke="#0B1528" strokeWidth="1.5" />
                <text x="62" y="26" className="fill-slate-800 font-mono text-[8.5px] font-bold">
                  Picco Precoce
                </text>
              </svg>
            </div>

            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
              <p className="font-mono text-[11px] font-bold text-slate-900">
                Condizione B — Carico Bipodalico Continuo (Picco Finale)
              </p>
              <svg viewBox="0 0 320 140" className="mt-2 h-32 w-full">
                <line x1="16" y1="124" x2="304" y2="124" stroke="#CBD5E1" />
                <path
                  d={buildWavePath(LEFT_ROPES, 320, 140)}
                  fill="none"
                  stroke="#185CFF"
                  strokeWidth="2.4"
                />
                <path
                  d={buildWavePath(RIGHT_ROPES, 320, 140)}
                  fill="none"
                  stroke="#E11D48"
                  strokeWidth="2.4"
                  strokeDasharray="5 3"
                />
                <circle cx="304" cy="21" r="4.5" fill="#E6FF00" stroke="#0B1528" strokeWidth="1.5" />
                <text x="294" y="24" textAnchor="end" className="fill-slate-800 font-mono text-[8.5px] font-bold">
                  Picco Tardivo
                </text>
              </svg>
            </div>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {[
            {
              label: "Condizione A — Contrasto Reale (Finestra 9 s)",
              val: 1517825,
              badge: "Baseline 100%",
              color: "bg-[#0B1528]",
            },
            {
              label: "Condizione B — Instabilità Vincolata Corde (Finestra 9 s)",
              val: 1903885,
              badge: "+25,4%",
              color: "bg-[#185CFF]",
            },
          ].map((r) => (
            <div key={r.label} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
                <span className="font-bold text-slate-900">{r.label}</span>
                <span className="inline-flex items-center gap-2 font-mono font-extrabold text-slate-900">
                  {r.val.toLocaleString("it-IT")} N·frame
                  <span className="rounded bg-[#0B1528] px-2 py-0.5 text-[10px] font-bold text-[#E6FF00]">
                    {r.badge}
                  </span>
                </span>
              </div>
              <div className="h-8 w-full overflow-hidden rounded-lg bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(r.val / 2100000) * 100}%` }}
                  transition={{ duration: 0.55 }}
                  className={`h-full rounded-lg ${r.color}`}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Profilo Comparativo sEMG sui 4 Muscoli (VM, RF, GL, GM)          */
/* -------------------------------------------------------------------------- */
const SEMG_MUSCLES = [
  {
    code: "VM",
    name: "Vasto Mediale",
    ratio: 1.45,
    ratioText: "1,45× (+44,7%)",
    absText: "0,55 mV (Corde) vs 0,38 mV (Contrasto)",
    role: "Estensore monoarticolare del ginocchio: l'aumento del +44,7% riflette la co-attivazione continua per stabilizzare l'asse femoro-rotuleo senza fase di scarico.",
  },
  {
    code: "RF",
    name: "Retto Femorale",
    ratio: 1.35,
    ratioText: "~1,35× (Incremento marcato)",
    absText: "Incremento netto sotto tensione isometrico-dinamica prolungata",
    role: "Muscolo biarticolare anca-ginocchio: sostiene il trasferimento di forza tra bacino e arto inferiore durante la spinta continua in instabilità.",
  },
  {
    code: "GL",
    name: "Gastrocnemio Laterale",
    ratio: 2.0,
    ratioText: "2,0× (+100%)",
    absText: "Attivazione media raddoppiata nella spinta su corde",
    role: "Stabilizzatore laterale della tibio-tarsica: controlla le micro-oscillazioni medio-laterali dell'appoggio fisso a terra.",
  },
  {
    code: "GM",
    name: "Gastrocnemio Mediale",
    ratio: 3.0,
    ratioText: "3,0× (+200%)",
    absText: "Attivazione media triplicata nella spinta su corde",
    role: "Flessore plantare primario nella spinta vincolata: con piedi bloccati a terra e vincoli anteriori instabili diventa il fulcro principale di regolazione propriocettiva.",
  },
];

export function Chart3SemgProfile() {
  const [selected, setSelected] = useState("VM");
  const active =
    SEMG_MUSCLES.find((m) => m.code === selected) ?? SEMG_MUSCLES[0];

  return (
    <ResearchChartShell
      code="3"
      title="Reclutamento Neuromuscolare sEMG sui 4 Distretti (Rapporto vs Contrasto Reale = 1,0×)"
      subtitle="Clicca su ciascun distretto muscolare per leggere l'interpretazione neurofisiologica"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-3">
        {SEMG_MUSCLES.map((m) => {
          const isSelected = m.code === selected;
          return (
            <button
              key={m.code}
              type="button"
              onClick={() => setSelected(m.code)}
              className={`block w-full rounded-xl border p-3.5 text-left transition-all ${
                isSelected
                  ? "border-[#185CFF] bg-[#F4F7FF] shadow-xs"
                  : "border-slate-200 bg-[#F8FAFC] hover:border-slate-300"
              }`}
            >
              <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-bold text-slate-900">
                  <span className="font-mono text-[#185CFF]">{m.code}</span> —{" "}
                  {m.name}
                </span>
                <span className="rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#E6FF00]">
                  {m.ratioText}
                </span>
              </div>

              {/* Relative bar (0 to 3.2x, 1.0x baseline at 31.25%) */}
              <div className="relative h-4 w-full overflow-hidden rounded bg-slate-200/80">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 z-10 border-l-2 border-dashed border-slate-700"
                  style={{ left: "31.25%" }}
                />
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(m.ratio / 3.2) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.55 }}
                  className={`h-full rounded ${
                    m.ratio >= 2 ? "bg-[#185CFF]" : "bg-[#0B1528]"
                  }`}
                />
              </div>
              <p className="mt-1.5 font-mono text-[10.5px] text-slate-500">
                {m.absText}
              </p>
            </button>
          );
        })}
      </div>

      <div className="mt-4 rounded-xl border border-[#185CFF]/25 bg-[#0B1528] p-4 text-white">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#E6FF00]">
          {active.code} // {active.name} — {active.ratioText}
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-slate-200 sm:text-sm">
          {active.role}
        </p>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Matrice Decisionale 6 Dimensioni (Condizione A vs Condizione B)  */
/* -------------------------------------------------------------------------- */
const DECISION_MATRIX = [
  {
    dim: "Specificità coordinativa del passo-spinta alternato",
    condA: "Massima (ciclo passo-spinta alternato)",
    condB: "Bassa (appoggio bipodalico fisso)",
  },
  {
    dim: "Picco iniziale di superamento dell'inerzia",
    condA: "Superiore (picco precoce all'ingaggio)",
    condB: "Progressivo / Tardivo (fase finale)",
  },
  {
    dim: "Tempo sotto tensione & Forza plantare cumulata (9 s)",
    condA: "Moderato (1.517.825 N·frame)",
    condB: "Superiore +25,4% (1.903.885 N·frame)",
  },
  {
    dim: "Drive sEMG Quadricipite & Stabilizzatori Caviglia",
    condA: "Standard specifico (Baseline 1,0×)",
    condB: "Massimo (VM +44,7% · GL 2× · GM 3×)",
  },
  {
    dim: "Costo traumatico da collisione articolare / rachide",
    condA: "Elevato (impatto umano diretto)",
    condB: "Nullo (0 collisioni)",
  },
  {
    dim: "Collocazione ideale nel microciclo / Return-to-Play",
    condA: "Sedute tecnico-tattiche specifiche di gara",
    condB: "Potenziamento neuromuscolare, stiffness caviglia/ginocchio & RTP contact-free",
  },
];

export function Chart4DecisionMatrix() {
  return (
    <ResearchChartShell
      code="4"
      title="Matrice Decisionale Multi-Dimensionale: Contrasto Reale vs Instabilità Vincolata"
      subtitle="Guida operativa su 6 dimensioni per integrare correttamente i due mezzi nella periodizzazione e nel Return-to-Play"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-[#0B1528] font-mono text-[10px] uppercase tracking-wider text-slate-200">
              <th className="px-3.5 py-3">Dimensione Operativa</th>
              <th className="px-3.5 py-3">Condizione A (Contrasto Reale)</th>
              <th className="px-3.5 py-3 text-[#E6FF00]">
                Condizione B (Corde Instabili)
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {DECISION_MATRIX.map((row) => (
              <tr key={row.dim} className="bg-white hover:bg-[#F8FAFC]">
                <td className="px-3.5 py-3 font-bold text-slate-900">
                  {row.dim}
                </td>
                <td className="px-3.5 py-3 text-slate-700">{row.condA}</td>
                <td className="px-3.5 py-3 font-semibold text-[#185CFF]">
                  {row.condB}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ResearchChartShell>
  );
}

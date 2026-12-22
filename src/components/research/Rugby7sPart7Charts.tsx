"use client";

import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 7.1 — Distribuzione W/R Ratio + Recuperi Passivi 0–5 W >40"          */
/* -------------------------------------------------------------------------- */
const WR_DIST = [
  { bin: "0–0,6", pct: 6 },
  { bin: "0,6–0,8", pct: 29 },
  { bin: "0,8–1,0", pct: 38 },
  { bin: "1,0–1,2", pct: 18 },
  { bin: "> 1,2", pct: 9 },
];

export function Chart71WorkRestAndPassiveRecoveries() {
  return (
    <ResearchChartShell
      code="7.1"
      title='Distribuzione del Rapporto W/R sul Match & Recuperi Passivi (0–5 W >40")'
      subtitle="Rapporto medio 1 : 1,1 con moda nella fascia 0,8–1,0 (38%); appena 5 recuperi realmente passivi >40 s nell'intera gara"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.4fr_1fr]">
        <div>
          <p className="mb-3 font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
            Distribuzione Rapporto Work / Rest per Match
          </p>
          <div className="grid grid-cols-5 gap-2">
            {WR_DIST.map((d) => (
              <div
                key={d.bin}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5"
              >
                <span className="font-mono text-[10px] text-slate-500">
                  {d.bin}
                </span>
                <div className="my-2.5 flex h-28 w-full items-end justify-center">
                  <motion.div
                    initial={{ height: 0 }}
                    whileInView={{ height: `${(d.pct / 42) * 100}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.55 }}
                    className={`w-7 rounded-t-md ${
                      d.bin === "0,8–1,0" ? "bg-[#185CFF]" : "bg-[#0B1528]"
                    }`}
                  />
                </div>
                <span className="font-mono text-xs font-extrabold text-slate-900">
                  {d.pct}%
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1528] p-5 text-white">
          <div>
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E6FF00]">
              Recuperi Passivi (0–5 W &gt; 40&quot;)
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Escluso l&apos;intervallo tra 1° e 2° tempo
            </p>
          </div>
          <div className="mt-4 grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="font-mono text-[10px] text-slate-300">Match</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#E6FF00]">
                5
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="font-mono text-[10px] text-slate-300">1° Half</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                3
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-3">
              <p className="font-mono text-[10px] text-slate-300">2° Half</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                2
              </p>
            </div>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 7.2 — Fasce <20 W (Secondi) e Ripartizione % sul Tempo Totale        */
/* -------------------------------------------------------------------------- */
export function Chart72LowPowerZones() {
  const secRows = [
    { label: "0–5 W (Passivo / Cammino)", sec: 375, color: "bg-slate-500" },
    { label: "5–10 W (Jogging / Riposizionamento)", sec: 265, color: "bg-sky-500" },
    { label: "10–20 W (Recupero Attivo / Micro-pause)", sec: 154, color: "bg-[#185CFF]" },
  ];

  // Donut circumference = 2 * pi * 42 = 263.89
  const C = 263.89;
  const seg1 = 0.47 * C; // 0-10 W
  const seg2 = 0.19 * C; // 10-20 W
  const seg3 = 0.34 * C; // >20 W (33% displayed, 1% rounding gap closed cleanly)

  return (
    <ResearchChartShell
      code="7.2"
      title="Secondi nelle Fasce <20 W e Ripartizione % sul Tempo Totale di Gara"
      subtitle="Totale <20 W = 794 s (di cui 640 s tra 0–10 W); sul tempo totale il 47% è sotto i 10 W, il 19% tra 10–20 W e il 33% >20 W"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="space-y-3.5">
          {secRows.map((r) => (
            <div key={r.label} className="space-y-1.5">
              <div className="flex items-baseline justify-between gap-2 text-xs">
                <span className="font-semibold text-slate-800">{r.label}</span>
                <span className="font-mono font-bold text-slate-900">
                  {r.sec} s
                </span>
              </div>
              <div className="h-5 w-full overflow-hidden rounded-lg bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${(r.sec / 410) * 100}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className={`h-full rounded-lg ${r.color}`}
                />
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-3 pt-1 font-mono text-[11px] text-slate-600">
            <span className="rounded bg-[#F8FAFC] border border-slate-200 px-2.5 py-1">
              Totale 0–10 W: <strong>640 s</strong>
            </span>
            <span className="rounded bg-[#F8FAFC] border border-slate-200 px-2.5 py-1">
              Totale 0–20 W: <strong>794 s</strong>
            </span>
          </div>
        </div>

        {/* SVG Donut */}
        <div className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <div className="relative h-36 w-36">
            <svg viewBox="0 0 110 110" className="h-full w-full -rotate-90">
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#64748B"
                strokeWidth="14"
                strokeDasharray={`${seg1} ${C}`}
                strokeDashoffset={0}
              />
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#38BDF8"
                strokeWidth="14"
                strokeDasharray={`${seg2} ${C}`}
                strokeDashoffset={-seg1}
              />
              <circle
                cx="55"
                cy="55"
                r="42"
                fill="none"
                stroke="#185CFF"
                strokeWidth="14"
                strokeDasharray={`${seg3} ${C}`}
                strokeDashoffset={-(seg1 + seg2)}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-lg font-extrabold text-slate-900">
                47%
              </span>
              <span className="font-mono text-[9px] uppercase text-slate-500">
                0–10 W
              </span>
            </div>
          </div>
          <div className="mt-3 flex flex-wrap justify-center gap-3 font-mono text-[10.5px]">
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-slate-500" /> 0–10 W (47%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-sky-400" /> 10–20 W (19%)
            </span>
            <span className="inline-flex items-center gap-1.5 text-slate-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> &gt;20 W (33%)
            </span>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 7.3 — No-Play Time vs Secondi a Bassa Potenza sul Match Totale       */
/* -------------------------------------------------------------------------- */
export function Chart73NoPlayVsLowPower() {
  const rows = [
    { label: "Average game no-play time", val: 499, color: "bg-[#0B1528]" },
    { label: "0–10 W seconds in total match time", val: 640, color: "bg-sky-500" },
    { label: "0–20 W seconds in total match time", val: 794, color: "bg-[#185CFF]" },
  ];

  return (
    <ResearchChartShell
      code="7.3"
      title="Confronto tra Tempo di Non-Gioco (No-Play Time) e Secondi a Bassa Potenza"
      subtitle="Lo scarto tra 794 s sotto i 20 W e 499 s di non-gioco rivela 295 s trascorsi sotto i 20 W durante il gioco effettivo"
    >
      <div className="space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="space-y-1.5">
            <div className="flex items-baseline justify-between gap-2">
              <span className="text-xs font-semibold text-slate-800 sm:text-sm">
                {r.label}
              </span>
              <span className="font-mono text-sm font-extrabold text-slate-900">
                {r.val} s
              </span>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-lg bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(r.val / 840) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`h-full rounded-lg ${r.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 7.4 — Ripartizione del Tempo Effettivo di Gioco (<20 W vs >20 W)     */
/* -------------------------------------------------------------------------- */
export function Chart74GameTimePowerSplit() {
  return (
    <ResearchChartShell
      code="7.4"
      title="Ripartizione del Tempo Effettivo di Gioco: Sotto i 20 W vs Sopra i 20 W"
      subtitle="Il 68% del tempo effettivo (295 s) scorre sotto i 20 W (posizionamento, recupero attivo, fasi statiche/contatto) e il 32% (141 s) sopra i 20 W"
    >
      <div className="space-y-4">
        <div className="flex h-12 w-full overflow-hidden rounded-xl border border-slate-200">
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "68%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.65 }}
            className="flex items-center justify-center bg-[#0B1528] px-3 font-mono text-xs font-bold text-white sm:text-sm"
          >
            &lt; 20 W · 295 s (68%)
          </motion.div>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "32%" }}
            viewport={{ once: true }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="flex items-center justify-center bg-[#185CFF] px-3 font-mono text-xs font-bold text-white sm:text-sm"
          >
            &gt; 20 W · 141 s (32%)
          </motion.div>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
            <p className="font-mono text-[10.5px] font-bold uppercase text-slate-500">
              Game Time &lt; 20 W
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
              295 s <span className="text-sm text-slate-500">(68%)</span>
            </p>
            <p className="mt-1 text-xs text-slate-600">
              Include riposizionamento tattico, corsa sub-soglia e fasi di forza
              statica/contatto a bassa potenza cinematica.
            </p>
          </div>
          <div className="rounded-xl border border-[#185CFF]/25 bg-[#F4F7FF] p-4">
            <p className="font-mono text-[10.5px] font-bold uppercase text-[#185CFF]">
              Game Time &gt; 20 W
            </p>
            <p className="mt-1 font-mono text-2xl font-extrabold text-[#185CFF]">
              141 s <span className="text-sm text-slate-600">(32%)</span>
            </p>
            <p className="mt-1 text-xs text-slate-700">
              Quota effettiva di alta potenza metabolica (accelerazioni intense
              e alta velocità) concentrata in poco più di due minuti netti.
            </p>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

"use client";

import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 8.1 — Volume e Densità dei Cambi di Direzione (>30° vs >20 W)        */
/* -------------------------------------------------------------------------- */
export function Chart81CodVolumeAndDensity() {
  return (
    <ResearchChartShell
      code="8.1"
      title="Volume Totale e Densità al Minuto dei Cambi di Direzione (CoD)"
      subtitle="237 CoD >30° sul match totale (14/min) e 38 CoD intensi >20 W nel gioco effettivo (5/min = 1 ogni 12 s)"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
            CoD &gt; 30° (Tutti gli angoli · Tempo Totale)
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] text-slate-500">Volume Match</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-slate-900">
                237
              </p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] text-slate-500">Densità</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-slate-700">
                14<span className="text-xs font-semibold">/min</span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-600">
            Rapportati al tempo totale perché includono i cambi di traiettoria
            nelle fasi di riposizionamento a gioco fermo.
          </p>
        </div>

        <div className="rounded-xl border border-[#185CFF]/25 bg-[#F4F7FF] p-5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#185CFF]">
            CoD Intensi (&gt; 20 W · Tempo Effettivo)
          </p>
          <div className="mt-4 grid grid-cols-2 gap-3">
            <div className="rounded-lg border border-[#185CFF]/20 bg-white p-3">
              <p className="font-mono text-[10px] text-slate-500">Volume Match</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-[#185CFF]">
                38
              </p>
            </div>
            <div className="rounded-lg border border-[#185CFF]/20 bg-white p-3">
              <p className="font-mono text-[10px] text-slate-500">Densità</p>
              <p className="mt-1 font-mono text-3xl font-extrabold text-[#0B1528]">
                5<span className="text-xs font-semibold">/min</span>
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs font-medium text-slate-700">
            Equivale a <strong>1 cambio di direzione intenso ogni 12 secondi</strong>{" "}
            di gioco effettivo.
          </p>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 8.2 — Angoli Chiusi 135°–180° sul Totale dei CoD Intensi (>20 W)     */
/* -------------------------------------------------------------------------- */
export function Chart82ShuttleAnglesFocus() {
  return (
    <ResearchChartShell
      code="8.2"
      title="Incidenza degli Angoli Chiusi (135°–180°) sui Cambi di Direzione Intensi (>20 W)"
      subtitle="Solo 4 cambi intensi su 38 (~10%) avvengono tra 135° e 180°: il 90% dei CoD di gara si sviluppa su angoli più aperti"
    >
      <div className="space-y-4">
        <div className="space-y-2">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-slate-800">
              Totale CoD Intensi (&gt;20 W) nel Match
            </span>
            <span className="font-mono font-bold text-slate-900">
              38 (100%)
            </span>
          </div>
          <div className="h-8 w-full overflow-hidden rounded-lg bg-slate-100">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "100%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="flex h-full items-center justify-end bg-[#185CFF] px-3 font-mono text-xs font-bold text-white"
            >
              38 CoD Intensi
            </motion.div>
          </div>
        </div>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between text-xs">
            <span className="font-semibold text-rose-700">
              Di cui ad angolo chiuso 135°–180° (tipo Shuttle Run)
            </span>
            <span className="font-mono font-bold text-rose-700">
              4 (~10,5%)
            </span>
          </div>
          <div className="h-8 w-full overflow-hidden rounded-lg bg-rose-50">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: "10.5%" }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex h-full min-w-[44px] items-center justify-center bg-rose-600 font-mono text-xs font-bold text-white"
            >
              4
            </motion.div>
          </div>
        </div>

        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs leading-relaxed text-amber-950">
          <strong>Implicazione applicativa:</strong> Allenare i cambi di
          direzione del Rugby Sevens esclusivamente tramite corse a navetta
          lineari (<em>shuttle run</em> a 180°) riproduce appena il{" "}
          <strong>10%</strong> dei cambi intensi reali della gara, trascurando
          il 90% dei cambi d&apos;angolo aperti/curvilinei ad alta velocità di
          ingresso.
        </div>
      </div>
    </ResearchChartShell>
  );
}

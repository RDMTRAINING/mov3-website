"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResearchChartShell,
  SvgScatterPlot,
  generateCorrelatedPoints,
} from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 9.1 — Panoramica 90 Tempi Monitorati & 532 Possessi                  */
/* -------------------------------------------------------------------------- */
export function Chart91SampleOverview() {
  return (
    <ResearchChartShell
      code="9.1"
      title="Campione Analizzato: 90 Tempi di Gara e 532 Possessi Complessivi"
      subtitle="Incrocio tra match analysis e telemetria GPS su finestre effettive di 3–4 minuti"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <p className="font-mono text-[10.5px] font-bold uppercase text-slate-500">
            Esito dei 90 Tempi
          </p>
          <div className="mt-3 grid grid-cols-3 gap-2 text-center">
            <div className="rounded-lg bg-emerald-50 border border-emerald-200 p-2">
              <p className="font-mono text-[9.5px] text-emerald-700">Won</p>
              <p className="font-mono text-xl font-extrabold text-emerald-800">34</p>
            </div>
            <div className="rounded-lg bg-rose-50 border border-rose-200 p-2">
              <p className="font-mono text-[9.5px] text-rose-700">Lost</p>
              <p className="font-mono text-xl font-extrabold text-rose-800">50</p>
            </div>
            <div className="rounded-lg bg-slate-100 border border-slate-200 p-2">
              <p className="font-mono text-[9.5px] text-slate-600">Draw</p>
              <p className="font-mono text-xl font-extrabold text-slate-800">6</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <p className="font-mono text-[10.5px] font-bold uppercase text-slate-500">
            Possesso Medio per Frazione
          </p>
          <div className="mt-3 flex h-8 w-full overflow-hidden rounded-lg font-mono text-xs font-bold">
            <div className="flex w-[44%] items-center justify-center bg-[#185CFF] text-white">
              44%
            </div>
            <div className="flex w-[56%] items-center justify-center bg-[#0B1528] text-white">
              56%
            </div>
          </div>
          <p className="mt-2.5 font-mono text-[11px] text-slate-600">
            Possesso: <strong>82 s</strong> · Non possesso: <strong>103 s</strong>
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <p className="font-mono text-[10.5px] font-bold uppercase text-slate-500">
            532 Singoli Possessi
          </p>
          <div className="mt-3 space-y-1.5 font-mono text-xs">
            <div className="flex justify-between rounded bg-white px-2.5 py-1.5 border border-slate-200">
              <span className="text-slate-600">Italia</span>
              <span className="font-bold text-[#185CFF]">255 (media 20 s)</span>
            </div>
            <div className="flex justify-between rounded bg-white px-2.5 py-1.5 border border-slate-200">
              <span className="text-slate-600">Avversari</span>
              <span className="font-bold text-slate-900">277 (media 22 s)</span>
            </div>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 9.2 — Distribuzione Durata Singoli Possessi (Italia vs Avversari)    */
/* -------------------------------------------------------------------------- */
const POSSESSION_DUR = [
  { bin: '< 10"', ita: 27, opp: 20 },
  { bin: '10"–20"', ita: 33, opp: 33 },
  { bin: '20"–30"', ita: 17, opp: 22 },
  { bin: '30"–45"', ita: 18, opp: 14 },
  { bin: '> 45"', ita: 6, opp: 10 },
];

export function Chart92PossessionDurationDist() {
  return (
    <ResearchChartShell
      code="9.2"
      title="Distribuzione Percentuale della Durata dei Singoli Possessi (Italia vs Avversari)"
      subtitle="Il 60% dei possessi Italia dura <20 s (27% + 33%), mentre gli avversari sostengono più possessi oltre i 45 s (10% vs 6%)"
    >
      <div className="mb-3 flex items-center gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> Italia (n = 255)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> Avversari (n = 277)
        </span>
      </div>
      <div className="space-y-3">
        {POSSESSION_DUR.map((p) => (
          <div
            key={p.bin}
            className="grid grid-cols-[72px_1fr] items-center gap-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5"
          >
            <span className="font-mono text-xs font-bold text-slate-900">
              {p.bin}
            </span>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded bg-blue-100">
                  <div
                    className="h-full rounded bg-[#185CFF]"
                    style={{ width: `${(p.ita / 38) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                  {p.ita}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
                  <div
                    className="h-full rounded bg-[#0B1528]"
                    style={{ width: `${(p.opp / 38) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] font-bold text-slate-800">
                  {p.opp}%
                </span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 9.3 — 4 Scatter Correlazione Possesso / Punti                        */
/* -------------------------------------------------------------------------- */
const ptsDiffPoss = generateCorrelatedPoints({
  count: 85,
  xMin: 12,
  xMax: 88,
  yMin: -32,
  yMax: 32,
  slopeStartY: -5,
  slopeEndY: 5,
  spreadY: 22,
  seed: 9301,
});
const ptsScoredPoss = generateCorrelatedPoints({
  count: 85,
  xMin: 12,
  xMax: 88,
  yMin: 0,
  yMax: 35,
  slopeStartY: 3,
  slopeEndY: 23,
  spreadY: 9.5,
  seed: 9302,
});
const ptsConcededPoss = generateCorrelatedPoints({
  count: 85,
  xMin: 12,
  xMax: 88,
  yMin: 0,
  yMax: 35,
  slopeStartY: 5,
  slopeEndY: 21,
  spreadY: 11.5,
  seed: 9303,
});
const ptsScoredDur = generateCorrelatedPoints({
  count: 85,
  xMin: 8,
  xMax: 52,
  yMin: 0,
  yMax: 35,
  slopeStartY: 5,
  slopeEndY: 19,
  spreadY: 11,
  seed: 9304,
});

export function Chart93PossessionPointsScatters() {
  return (
    <ResearchChartShell
      code="9.3"
      title="Correlazioni tra Possesso Palla e Punti Segnati / Subiti (90 Tempi)"
      subtitle="Nessuna correlazione lineare con la differenza punti (R = 0,10); correlazione moderata solo con i punti segnati (R = 0,59)"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-slate-700">
            Differenza Punti vs % Possesso
          </p>
          <SvgScatterPlot
            points={ptsDiffPoss}
            xMin={0}
            xMax={100}
            yMin={-35}
            yMax={35}
            xLabel="% Possesso Palla"
            yLabel="Differenza Punti"
            rText="R = 0,10 (nulla)"
            trendLine={{ x1: 10, y1: -4, x2: 90, y2: 4 }}
            accentColor="#64748B"
            height={200}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-[#185CFF]">
            Punti Fatti vs % Possesso
          </p>
          <SvgScatterPlot
            points={ptsScoredPoss}
            xMin={0}
            xMax={100}
            yMin={0}
            yMax={35}
            xLabel="% Possesso Palla"
            yLabel="Punti Fatti"
            rText="R = 0,59 (moderata)"
            trendLine={{ x1: 10, y1: 3, x2: 90, y2: 24 }}
            accentColor="#185CFF"
            height={200}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-rose-700">
            Punti Subiti vs % Possesso Avversario
          </p>
          <SvgScatterPlot
            points={ptsConcededPoss}
            xMin={0}
            xMax={100}
            yMin={0}
            yMax={35}
            xLabel="% Possesso Avversario"
            yLabel="Punti Subiti"
            rText="R = 0,46 (moderata-bassa)"
            trendLine={{ x1: 10, y1: 5, x2: 90, y2: 21 }}
            accentColor="#E11D48"
            height={200}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-sky-700">
            Punti Fatti vs Durata Media Possesso
          </p>
          <SvgScatterPlot
            points={ptsScoredDur}
            xMin={5}
            xMax={55}
            yMin={0}
            yMax={35}
            xLabel="Durata Media Possesso (s)"
            yLabel="Punti Fatti"
            rText="R = 0,41 (bassa-moderata)"
            trendLine={{ x1: 8, y1: 5, x2: 52, y2: 19 }}
            accentColor="#0284C7"
            height={200}
          />
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 9.4 — % Media Possesso in Base al Risultato (± dev.st.)              */
/* -------------------------------------------------------------------------- */
export function Chart94PossessionByOutcome() {
  const rows = [
    { label: "Won matches (Vinti)", mean: 58, sd: 19, rel: "~32% della media", color: "bg-emerald-600" },
    { label: "Drawn matches (Pareggiati)", mean: 43, sd: 11, rel: "~26% della media", color: "bg-slate-600" },
    { label: "Lost matches (Persi)", mean: 35, sd: 14, rel: "~40% della media", color: "bg-rose-600" },
  ];

  return (
    <ResearchChartShell
      code="9.4"
      title="% Media di Possesso Palla in Base all'Esito della Frazione (± dev.st.)"
      subtitle="Nelle gare vinte il possesso medio è più alto (58% vs 35%), ma l'ampia dev.st. (14%–19%) conferma il peso decisivo dell'efficacia tattica"
    >
      <div className="space-y-4">
        {rows.map((r) => (
          <div key={r.label} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
              <span className="font-bold text-slate-900">{r.label}</span>
              <span className="font-mono font-bold text-slate-800">
                {r.mean}%{" "}
                <span className="font-normal text-slate-500">
                  (± {r.sd}% · variabilità {r.rel})
                </span>
              </span>
            </div>
            <div className="relative h-7 w-full overflow-hidden rounded-lg bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${r.mean}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`h-full rounded-lg ${r.color}`}
              />
              <div
                className="pointer-events-none absolute top-1/2 h-0.5 -translate-y-1/2 bg-amber-400"
                style={{
                  left: `${Math.max(0, r.mean - r.sd)}%`,
                  width: `${Math.min(100, r.mean + r.sd) - Math.max(0, r.mean - r.sd)}%`,
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 9.5 & 9.6 — Indipendenza Totale GPS da Possesso (9.5) e Risultato(9.6)*/
/* -------------------------------------------------------------------------- */
const GPS_VS_POSS = [
  { id: "dist", label: "Distanza Totale", r: "R = 0,02", yLabel: "Distanza (m)", yMin: 580, yMax: 1080, seed: 9501 },
  { id: "mp", label: "Potenza Metabolica (Game)", r: "R = 0,17", yLabel: "MP Game (W)", yMin: 13, yMax: 22, seed: 9502 },
  { id: "act", label: "N. Azioni Intense", r: "R = 0,09", yLabel: "Azioni >20 W", yMin: 12, yMax: 34, seed: 9503 },
  { id: "spd", label: "Secondi >16 km/h (Game)", r: "R = 0,09", yLabel: "Sec >16 km/h", yMin: 14, yMax: 52, seed: 9504 },
  { id: "acc", label: "Secondi Acc Intense (>50%)", r: "R = 0,03", yLabel: "Acc >50% (s)", yMin: 12, yMax: 36, seed: 9505 },
];

const GPS_VS_SCORE = [
  { id: "dist", label: "Distanza", r: "R = 0,07", yLabel: "Distanza (m)", yMin: 580, yMax: 1080, seed: 9601 },
  { id: "mp", label: "Potenza Metabolica (Game)", r: "R = 0,002", yLabel: "MP Game (W)", yMin: 13, yMax: 22, seed: 9602 },
  { id: "act", label: "N. Azioni Intense", r: "R = 0,02", yLabel: "Azioni >20 W", yMin: 12, yMax: 34, seed: 9603 },
  { id: "acc", label: "Accelerazioni Intense", r: "R = 0,03", yLabel: "Acc >50% (s)", yMin: 12, yMax: 36, seed: 9604 },
  { id: "spd", label: "Esposizione >16 km/h (Game)", r: "R = -0,06", yLabel: "Sec >16 km/h", yMin: 14, yMax: 52, seed: 9605 },
];

export function Chart95GpsVsPossession() {
  const [activeId, setActiveId] = useState(GPS_VS_POSS[4].id);
  const current = GPS_VS_POSS.find((x) => x.id === activeId) ?? GPS_VS_POSS[0];
  const midY = (current.yMin + current.yMax) / 2;
  const pts = generateCorrelatedPoints({
    count: 85,
    xMin: 8,
    xMax: 92,
    yMin: current.yMin,
    yMax: current.yMax,
    slopeStartY: midY - (current.yMax - current.yMin) * 0.03,
    slopeEndY: midY + (current.yMax - current.yMin) * 0.03,
    spreadY: (current.yMax - current.yMin) * 0.36,
    seed: current.seed,
  });

  return (
    <ResearchChartShell
      code="9.5"
      title="Possesso Palla (0–100%) vs 5 Parametri GPS di Squadra — Correlazione ~ Zero"
      subtitle="Attaccare e difendere nel Sevens richiedono il medesimo dispendio locomotore: es. ~24 s di accelerazioni intense sia col 10% sia col 90% di possesso"
    >
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {GPS_VS_POSS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              activeId === item.id
                ? "border-[#185CFF] bg-[#F4F7FF] shadow-xs"
                : "border-slate-200 bg-[#F8FAFC] hover:border-slate-300"
            }`}
          >
            <p className="text-[10.5px] font-semibold leading-tight text-slate-700">
              {item.label}
            </p>
            <p className="mt-1 font-mono text-xs font-extrabold text-[#185CFF]">
              {item.r}
            </p>
          </button>
        ))}
      </div>
      <SvgScatterPlot
        points={pts}
        xMin={0}
        xMax={100}
        yMin={current.yMin}
        yMax={current.yMax}
        xLabel="% Possesso Palla nella Frazione"
        yLabel={current.yLabel}
        rText={`${current.label} · ${current.r}`}
        trendLine={{
          x1: 5,
          y1: midY - (current.yMax - current.yMin) * 0.02,
          x2: 95,
          y2: midY + (current.yMax - current.yMin) * 0.02,
        }}
        accentColor="#185CFF"
        height={215}
      />
    </ResearchChartShell>
  );
}

export function Chart96GpsVsResult() {
  const [activeId, setActiveId] = useState(GPS_VS_SCORE[1].id);
  const current = GPS_VS_SCORE.find((x) => x.id === activeId) ?? GPS_VS_SCORE[0];
  const midY = (current.yMin + current.yMax) / 2;
  const pts = generateCorrelatedPoints({
    count: 85,
    xMin: -36,
    xMax: 36,
    yMin: current.yMin,
    yMax: current.yMax,
    slopeStartY: midY,
    slopeEndY: midY,
    spreadY: (current.yMax - current.yMin) * 0.36,
    seed: current.seed,
  });

  return (
    <ResearchChartShell
      code="9.6"
      title="Risultato (Differenza Punti -40 / +40) vs 5 Parametri GPS — Totale Indipendenza"
      subtitle="Correre di più o esprimere più Watt non determina il risultato finale: tutte le correlazioni sono prossime a zero (da -0,06 a 0,07)"
    >
      <div className="mb-4 grid grid-cols-2 gap-2 sm:grid-cols-5">
        {GPS_VS_SCORE.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveId(item.id)}
            className={`rounded-xl border p-2.5 text-left transition-all ${
              activeId === item.id
                ? "border-[#0B1528] bg-[#0B1528] text-white"
                : "border-slate-200 bg-[#F8FAFC] text-slate-700 hover:border-slate-300"
            }`}
          >
            <p className="text-[10.5px] font-semibold leading-tight">
              {item.label}
            </p>
            <p
              className={`mt-1 font-mono text-xs font-extrabold ${
                activeId === item.id ? "text-[#E6FF00]" : "text-slate-900"
              }`}
            >
              {item.r}
            </p>
          </button>
        ))}
      </div>
      <SvgScatterPlot
        points={pts}
        xMin={-40}
        xMax={40}
        yMin={current.yMin}
        yMax={current.yMax}
        xLabel="Differenza Punti nella Frazione (-40 a +40)"
        yLabel={current.yLabel}
        rText={`${current.label} · ${current.r}`}
        trendLine={{ x1: -36, y1: midY, x2: 36, y2: midY }}
        accentColor="#0B1528"
        height={215}
      />
    </ResearchChartShell>
  );
}

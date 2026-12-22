"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 10.1 — Distanza (m) e Durata Totale (s): Union vs Sevens             */
/* -------------------------------------------------------------------------- */
export function Chart101UnionVsSevensDistTime() {
  const [metric, setMetric] = useState<"dist" | "time">("dist");

  const rows =
    metric === "dist"
      ? [
          { label: "Match Union (15s)", val: 5756, unit: "m", max: 11000, badge: "Base", color: "bg-slate-700" },
          { label: "Match Sevens (1 gara)", val: 1673, unit: "m", max: 11000, badge: "", color: "bg-sky-500" },
          { label: "Day Sevens (3 gare)", val: 5019, unit: "m", max: 11000, badge: "", color: "bg-[#185CFF]" },
          { label: "Tournament Sevens (6 gare)", val: 10038, unit: "m", max: 11000, badge: "+75% vs Union", color: "bg-[#0B1528]" },
        ]
      : [
          { label: "Match Union (15s)", val: 5067, unit: "s", max: 6200, badge: "Base", color: "bg-slate-700" },
          { label: "Match Sevens (1 gara)", val: 950, unit: "s", max: 6200, badge: "", color: "bg-sky-500" },
          { label: "Day Sevens (3 gare)", val: 2850, unit: "s", max: 6200, badge: "", color: "bg-[#185CFF]" },
          { label: "Tournament Sevens (6 gare)", val: 5700, unit: "s", max: 6200, badge: "+12% vs Union", color: "bg-[#0B1528]" },
        ];

  return (
    <ResearchChartShell
      code="10.1"
      title="Confronto Distanza Percorsa e Durata Totale: Rugby Union vs Rugby Sevens"
      subtitle="Un torneo Sevens (6 gare) accumula +75% di distanza in appena +12% di tempo totale: densità da 67 m/min (Union) a 106–109 m/min (Sevens)"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMetric("dist")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              metric === "dist"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Distanza (m)
          </button>
          <button
            type="button"
            onClick={() => setMetric("time")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              metric === "time"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Durata Totale (s)
          </button>
        </div>
      }
    >
      <div className="space-y-3.5">
        {rows.map((r) => (
          <div key={`${metric}-${r.label}`} className="space-y-1.5">
            <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs sm:text-sm">
              <span className="font-semibold text-slate-800">{r.label}</span>
              <span className="inline-flex items-center gap-2 font-mono font-extrabold text-slate-900">
                {r.val.toLocaleString("it-IT")} {r.unit}
                {r.badge && (
                  <span className="rounded bg-[#0B1528] px-2 py-0.5 text-[10px] font-bold text-[#E6FF00]">
                    {r.badge}
                  </span>
                )}
              </span>
            </div>
            <div className="h-7 w-full overflow-hidden rounded-lg bg-slate-100">
              <motion.div
                key={`${metric}-${r.label}-bar`}
                initial={{ width: 0 }}
                animate={{ width: `${(r.val / r.max) * 100}%` }}
                transition={{ duration: 0.5 }}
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
/* CHART 10.2 — Azioni Intense (>20 W): Volume e Densità (Union vs Sevens)    */
/* -------------------------------------------------------------------------- */
export function Chart102UnionVsSevensActions() {
  const volumes = [
    { label: "Match Union", val: 134, color: "bg-slate-700" },
    { label: "Match Sevens", val: 44, color: "bg-sky-500" },
    { label: "Day Sevens (3)", val: 132, color: "bg-[#185CFF]" },
    { label: "Tournament Sevens (6)", val: 264, color: "bg-[#0B1528]" },
  ];

  return (
    <ResearchChartShell
      code="10.2"
      title="Azioni Intense (>20 W): Volume Cumulato (+97%) e Densità al Minuto (+75%)"
      subtitle="In un torneo Sevens si eseguono 264 azioni intense contro 134 di una gara Union, con densità sul tempo totale di 2,8 vs 1,6 azioni/min"
    >
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1.35fr_1fr]">
        <div className="space-y-3">
          {volumes.map((v) => (
            <div key={v.label} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="font-semibold text-slate-800">{v.label}</span>
                <span className="font-mono font-bold text-slate-900">
                  {v.val} azioni
                </span>
              </div>
              <div className="h-5 w-full overflow-hidden rounded bg-slate-100">
                <div
                  className={`h-full rounded ${v.color}`}
                  style={{ width: `${(v.val / 280) * 100}%` }}
                />
              </div>
            </div>
          ))}
        </div>

        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
            Densità sul Tempo Totale
          </p>
          <div className="my-4 grid grid-cols-2 gap-3 text-center">
            <div className="rounded-lg border border-slate-200 bg-white p-3">
              <p className="font-mono text-[10px] text-slate-500">Match Union</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-slate-800">
                1,6
              </p>
              <p className="font-mono text-[9.5px] text-slate-400">azioni/min</p>
            </div>
            <div className="rounded-lg border border-[#185CFF]/25 bg-[#F4F7FF] p-3">
              <p className="font-mono text-[10px] text-[#185CFF]">Match Sevens</p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#185CFF]">
                2,8
              </p>
              <p className="font-mono text-[9.5px] text-slate-500">azioni/min</p>
            </div>
          </div>
          <span className="inline-flex justify-center rounded-md bg-[#0B1528] py-1 font-mono text-xs font-bold text-[#E6FF00]">
            +75% densità · +97% volume torneo
          </span>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 10.3 — Potenza Metabolica & Rapporto Recupero/Lavoro (Union vs 7s)   */
/* -------------------------------------------------------------------------- */
export function Chart103MpAndWorkRestGap() {
  const cards = [
    {
      title: "MP Tempo Totale",
      union: "6,4 W",
      sevens: "10,5 W",
      delta: "+64%",
      uPct: 54,
      sPct: 88,
    },
    {
      title: "MP Tempo Effettivo",
      union: "12,4 W",
      sevens: "17,3 W",
      delta: "+39%",
      uPct: 62,
      sPct: 87,
    },
    {
      title: "Minuti Recupero / 1 min Lavoro",
      union: "2,8 min",
      sevens: "1,1 min",
      delta: "-61% recupero",
      uPct: 90,
      sPct: 35,
    },
  ];

  return (
    <ResearchChartShell
      code="10.3"
      title="Potenza Metabolica (Total & Game Time) e Crollo del Rapporto Recupero : Lavoro"
      subtitle="Il divario di MP esplode sul tempo totale (+64%) perché nel Sevens si passa da 2,8 min di recupero per minuto attivo (Union) a solo 1,1 min"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono text-[10.5px] font-bold uppercase text-slate-600">
                {c.title}
              </p>
              <span className="shrink-0 rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[10px] font-bold text-[#E6FF00]">
                {c.delta}
              </span>
            </div>
            <div className="mt-4 space-y-3">
              <div>
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-slate-500">Rugby Union</span>
                  <span className="font-bold text-slate-800">{c.union}</span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-slate-600"
                    style={{ width: `${c.uPct}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between font-mono text-xs">
                  <span className="font-semibold text-[#185CFF]">Rugby Sevens</span>
                  <span className="font-bold text-[#185CFF]">{c.sevens}</span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-blue-100">
                  <div
                    className="h-full rounded-full bg-[#185CFF]"
                    style={{ width: `${c.sPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 10.4 — Alte Velocità: Backs Union vs Rugby Sevens (+283% a +367%)    */
/* -------------------------------------------------------------------------- */
const SPEED_GAP = [
  {
    band: "> 16 km/h",
    unionMatch: "182 m",
    sevensMatch: "170 m",
    unionRate: 6.0,
    sevensRate: 23.0,
    delta: "+283%",
  },
  {
    band: "> 20 km/h",
    unionMatch: "60 m",
    sevensMatch: "57 m",
    unionRate: 1.8,
    sevensRate: 7.6,
    delta: "+322%",
  },
  {
    band: "> 24 km/h",
    unionMatch: "19 m",
    sevensMatch: "21 m",
    unionRate: 0.6,
    sevensRate: 2.8,
    delta: "+367%",
  },
];

export function Chart104SpeedGapBacksUnionVsSevens() {
  return (
    <ResearchChartShell
      code="10.4"
      title="Esposizione alle Alte Velocità: Backs Rugby Union vs Rugby Sevens"
      subtitle="A parità di metri assoluti in una singola gara, la densità al minuto di gioco effettivo nel Sevens esplode fino a +367% oltre i 24 km/h"
    >
      <div className="space-y-4">
        {SPEED_GAP.map((s) => (
          <div
            key={s.band}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-sm font-extrabold text-slate-900">
                Soglia {s.band}
              </span>
              <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                <span className="text-slate-500">
                  Match: Union {s.unionMatch} vs 7s {s.sevensMatch}
                </span>
                <span className="rounded bg-[#0B1528] px-2 py-0.5 font-bold text-[#E6FF00]">
                  {s.delta} m/min eff.
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] text-slate-500">
                  Backs Union
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-slate-200">
                  <div
                    className="h-full rounded bg-slate-600"
                    style={{ width: `${(s.unionRate / s.sevensRate) * 100}%` }}
                  />
                </div>
                <span className="w-20 text-right font-mono text-xs font-bold text-slate-800">
                  {s.unionRate.toFixed(1).replace(".", ",")} m/min
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] font-semibold text-[#185CFF]">
                  Rugby Sevens
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-blue-100">
                  <div
                    className="h-full rounded bg-[#185CFF]"
                    style={{ width: "100%" }}
                  />
                </div>
                <span className="w-20 text-right font-mono text-xs font-extrabold text-[#185CFF]">
                  {s.sevensRate.toFixed(1).replace(".", ",")} m/min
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
/* CHART 10.5 — Confronto Impatti (Tackle rec, Tackle, Breakdown)             */
/* -------------------------------------------------------------------------- */
const IMPACTS = [
  { label: "Backs Union (1 match)", rec: 5, tackle: 6, bd: 7, tot: 18 },
  { label: "Forwards Union (1 match)", rec: 7, tackle: 7, bd: 17, tot: 31 },
  { label: "Sevens — Singolo Match", rec: 3, tackle: 4, bd: 3, tot: 10 },
  { label: "Sevens — 1 Giorno (3 match)", rec: 9, tackle: 12, bd: 9, tot: 30 },
  { label: "Sevens — Torneo (6 match)", rec: 18, tackle: 24, bd: 18, tot: 60 },
];

export function Chart105ImpactsComparison() {
  return (
    <ResearchChartShell
      code="10.5"
      title="Confronto Situazioni di Impatto (Escluse Mischie Ordinate)"
      subtitle="Un torneo completo di Sevens (2 giorni, 6 gare) accumula 60 eventi di contatto (24 placcaggi, 18 subiti, 18 breakdown)"
    >
      <div className="mb-3 flex flex-wrap gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-sky-500" /> Tackle received
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> Tackle fatti
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> Breakdown
        </span>
      </div>

      <div className="space-y-3">
        {IMPACTS.map((row) => (
          <div
            key={row.label}
            className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3"
          >
            <div className="mb-1.5 flex flex-wrap items-baseline justify-between gap-2 text-xs">
              <span className="font-bold text-slate-900">{row.label}</span>
              <span className="font-mono text-slate-600">
                Rec <strong>{row.rec}</strong> · Tkl <strong>{row.tackle}</strong>{" "}
                · BD <strong>{row.bd}</strong> →{" "}
                <strong className="text-slate-900">Tot {row.tot}</strong>
              </span>
            </div>
            <div className="flex h-5 w-full overflow-hidden rounded bg-slate-200/70">
              <div
                className="bg-sky-500"
                style={{ width: `${(row.rec / 62) * 100}%` }}
              />
              <div
                className="bg-[#185CFF]"
                style={{ width: `${(row.tackle / 62) * 100}%` }}
              />
              <div
                className="bg-[#0B1528]"
                style={{ width: `${(row.bd / 62) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

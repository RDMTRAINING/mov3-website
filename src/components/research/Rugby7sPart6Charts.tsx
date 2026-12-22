"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 6.1 — Panoramica Azioni Intense (Numero, Densità, Durata Media)      */
/* -------------------------------------------------------------------------- */
export function Chart61IntenseActionsOverview() {
  const cards = [
    {
      title: "1° Half",
      count: "23",
      density: "6,2 /min",
      duration: "3,7 s",
      accent: "text-[#185CFF]",
    },
    {
      title: "2° Half",
      count: "21",
      density: "5,8 /min",
      duration: "3,3 s",
      accent: "text-sky-600",
    },
    {
      title: "Match Totale",
      count: "44",
      density: "~6,0 /min",
      duration: "3,5 s",
      accent: "text-slate-900",
    },
  ];

  return (
    <ResearchChartShell
      code="6.1"
      title="Panoramica Azioni Intense (>20 W): Volume, Densità e Durata Media"
      subtitle="Circa 44 azioni intense a partita (~6 azioni/min effettivo), con una lieve flessione di ~10% nella ripresa"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.title}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-500">
              {c.title}
            </p>
            <p className={`mt-2 font-mono text-3xl font-extrabold ${c.accent}`}>
              {c.count}{" "}
              <span className="text-xs font-semibold text-slate-500">
                azioni
              </span>
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2 border-t border-slate-200 pt-3">
              <div>
                <p className="font-mono text-[9.5px] uppercase text-slate-400">
                  Densità
                </p>
                <p className="font-mono text-xs font-bold text-slate-900">
                  {c.density}
                </p>
              </div>
              <div>
                <p className="font-mono text-[9.5px] uppercase text-slate-400">
                  Durata media
                </p>
                <p className="font-mono text-xs font-bold text-slate-900">
                  {c.duration}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 6.2 — Distribuzione Numero di Azioni Intense (1° Half vs 2° Half)    */
/* -------------------------------------------------------------------------- */
const COUNT_DIST = [
  { bin: "10–15", h1: 6, h2: 14 },
  { bin: "15–20", h1: 27, h2: 42 },
  { bin: "20–25", h1: 41, h2: 25 },
  { bin: "25–30", h1: 20, h2: 15 },
  { bin: "30–35", h1: 4, h2: 3 },
  { bin: "> 35", h1: 1, h2: 1 },
];

export function Chart62ActionCountDistribution() {
  return (
    <ResearchChartShell
      code="6.2"
      title="Distribuzione del Numero di Azioni Intense per Frazione (1° Half vs 2° Half)"
      subtitle="Nel 2° tempo la fascia 10–20 azioni sale dal 33% al 56%, mentre diminuiscono i tempi ad altissimo volume (20–30 azioni)"
    >
      <div className="mb-3 flex items-center gap-4 text-[11px] text-slate-600">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> 1° Half
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> 2° Half
        </span>
      </div>
      <div className="space-y-3">
        {COUNT_DIST.map((c) => (
          <div
            key={c.bin}
            className="grid grid-cols-[64px_1fr] items-center gap-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5"
          >
            <span className="font-mono text-xs font-bold text-slate-900">
              {c.bin}
            </span>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded bg-blue-100">
                  <div
                    className="h-full rounded bg-[#185CFF]"
                    style={{ width: `${(c.h1 / 46) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                  {c.h1}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
                  <div
                    className="h-full rounded bg-[#0B1528]"
                    style={{ width: `${(c.h2 / 46) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] font-bold text-slate-800">
                  {c.h2}%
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
/* CHART 6.3 — Durata Azioni (1° vs 2° Half) + Quota Individuale >3"          */
/* -------------------------------------------------------------------------- */
const DURATION_DIST = [
  { bin: '1"–2"', h1: 0, h2: 2 },
  { bin: '2"–3"', h1: 28, h2: 39 },
  { bin: '3"–4"', h1: 55, h2: 45 },
  { bin: '> 4"', h1: 17, h2: 15 },
];

const SHARE_GT3 = [
  { bin: "0–20%", pct: 1 },
  { bin: "20–30%", pct: 8 },
  { bin: "30–40%", pct: 28 },
  { bin: "40–50%", pct: 36 },
  { bin: "50–60%", pct: 19 },
  { bin: "> 60%", pct: 8 },
];

export function Chart63DurationAndShareGt3() {
  const [tab, setTab] = useState<"duration" | "gt3">("duration");

  return (
    <ResearchChartShell
      code="6.3"
      title='Durata delle Azioni Intense (1° vs 2° Half) & Quota Individuale >3"'
      subtitle={
        tab === "duration"
          ? 'Nella ripresa le azioni brevi sotto i 3" crescono dal 28% al 41%; sul match totale il 69% del volume dura >3"'
          : 'Distribuzione individuale della quota di azioni >3" sul totale (media individuale 63% sul volume di azioni)'
      }
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setTab("duration")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              tab === "duration"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Durata 1° vs 2°H
          </button>
          <button
            type="button"
            onClick={() => setTab("gt3")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              tab === "gt3"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Distrib. % &gt;3&quot;
          </button>
        </div>
      }
    >
      {tab === "duration" ? (
        <div className="space-y-3">
          {DURATION_DIST.map((d) => (
            <div
              key={d.bin}
              className="grid grid-cols-[64px_1fr] items-center gap-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5"
            >
              <span className="font-mono text-xs font-bold text-slate-900">
                {d.bin}
              </span>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="h-3 flex-1 overflow-hidden rounded bg-blue-100">
                    <div
                      className="h-full rounded bg-[#185CFF]"
                      style={{ width: `${(d.h1 / 60) * 100}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                    {d.h1}%
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
                    <div
                      className="h-full rounded bg-[#0B1528]"
                      style={{ width: `${(d.h2 / 60) * 100}%` }}
                    />
                  </div>
                  <span className="w-10 text-right font-mono text-[11px] font-bold text-slate-800">
                    {d.h2}%
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {SHARE_GT3.map((s) => (
            <div
              key={s.bin}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
            >
              <span className="font-mono text-[10px] font-semibold text-slate-500">
                {s.bin}
              </span>
              <div className="my-2.5 flex h-24 w-full items-end justify-center">
                <div
                  className="w-8 rounded-t-md bg-[#185CFF]"
                  style={{ height: `${Math.max(4, (s.pct / 40) * 100)}%` }}
                />
              </div>
              <span className="font-mono text-xs font-extrabold text-slate-900">
                {s.pct}%
              </span>
            </div>
          ))}
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 6.4 — Zone di Potenza (20–35 W vs >35 W): Totale, Reparti, Tempi     */
/* -------------------------------------------------------------------------- */
export function Chart64PowerZonesBreakdown() {
  const [view, setView] = useState<"total" | "roles" | "halves">("total");

  const rows =
    view === "total"
      ? [
          { label: "Totale Match", z1: 82, z1Dur: "3,0 s", z2: 18, z2Dur: "4,4 s" },
        ]
      : view === "roles"
      ? [
          { label: "Backs (Trequarti)", z1: 80, z1Dur: "3,0 s", z2: 20, z2Dur: "4,5 s" },
          { label: "Forwards (Avanti)", z1: 84, z1Dur: "2,9 s", z2: 16, z2Dur: "4,2 s" },
        ]
      : [
          { label: "1° Half", z1: 82, z1Dur: "—", z2: 18, z2Dur: "—" },
          { label: "2° Half", z1: 83, z1Dur: "—", z2: 17, z2Dur: "—" },
        ];

  return (
    <ResearchChartShell
      code="6.4"
      title="Ripartizione e Durata delle Azioni Intense: 20–35 W vs >35 W"
      subtitle="Oltre i 35 W ricade il 18% delle azioni, ma la durata media sale da 3,0 s a 4,4 s grazie agli ampi spazi del Sevens"
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          {(
            [
              ["total", "Totale"],
              ["roles", "Reparti"],
              ["halves", "1° vs 2°H"],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setView(k)}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                view === k
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        {rows.map((r) => (
          <div
            key={`${view}-${r.label}`}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold text-slate-900">
                {r.label}
              </span>
              <span className="font-mono text-xs text-slate-600">
                20–35 W: <strong className="text-[#185CFF]">{r.z1}%</strong>
                {r.z1Dur !== "—" && ` (${r.z1Dur})`} · &gt;35 W:{" "}
                <strong className="text-slate-900">{r.z2}%</strong>
                {r.z2Dur !== "—" && ` (${r.z2Dur})`}
              </span>
            </div>
            <div className="flex h-8 w-full overflow-hidden rounded-lg">
              <motion.div
                key={`${view}-${r.label}-1`}
                initial={{ width: 0 }}
                animate={{ width: `${r.z1}%` }}
                transition={{ duration: 0.45 }}
                className="flex items-center justify-center bg-[#185CFF] font-mono text-xs font-bold text-white"
              >
                {r.z1}%
              </motion.div>
              <motion.div
                key={`${view}-${r.label}-2`}
                initial={{ width: 0 }}
                animate={{ width: `${r.z2}%` }}
                transition={{ duration: 0.45 }}
                className="flex items-center justify-center bg-[#0B1528] font-mono text-xs font-bold text-[#E6FF00]"
              >
                {r.z2}%
              </motion.div>
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 6.5 — Azioni Intense Dipendenti dall'Alta Velocità (51% media)       */
/* -------------------------------------------------------------------------- */
const SPEED_DEP_DIST = [
  { bin: "0–40%", val: 13 },
  { bin: "40–50%", val: 28 },
  { bin: "50–60%", val: 51 },
  { bin: "60–70%", val: 46 },
  { bin: "> 70%", val: 3 },
];

const SIX_PLAYERS_SPEED_DEP = [
  { p: "P1", mean: 54, sd: 10 },
  { p: "P2", mean: 58, sd: 8 },
  { p: "P3", mean: 48, sd: 11 },
  { p: "P4", mean: 49, sd: 8 },
  { p: "P5", mean: 55, sd: 13 },
  { p: "P6", mean: 53, sd: 13 },
];

export function Chart65SpeedDependentActions() {
  const [tab, setTab] = useState<"dist" | "players">("dist");

  return (
    <ResearchChartShell
      code="6.5"
      title="Quota di Azioni Intense Dipendenti dall'Alta Velocità (Media Generale: 51%)"
      subtitle="Forwards 53% vs Backs 50%, con marcata variabilità individuale tra le partite (dev.st. 8%–13%)"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setTab("dist")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              tab === "dist"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Distribuzione &amp; Reparti
          </button>
          <button
            type="button"
            onClick={() => setTab("players")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              tab === "players"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            6 Giocatori (± dev.st.)
          </button>
        </div>
      }
    >
      {tab === "dist" ? (
        <div className="space-y-5">
          <div className="grid grid-cols-5 gap-2.5">
            {SPEED_DEP_DIST.map((d) => (
              <div
                key={d.bin}
                className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-2.5"
              >
                <span className="font-mono text-[10px] text-slate-500">
                  {d.bin}
                </span>
                <div className="my-2 flex h-24 w-full items-end justify-center">
                  <div
                    className={`w-7 rounded-t-md ${
                      d.bin === "50–60%" ? "bg-[#185CFF]" : "bg-slate-600"
                    }`}
                    style={{ height: `${Math.max(5, (d.val / 56) * 100)}%` }}
                  />
                </div>
                <span className="font-mono text-xs font-extrabold text-slate-900">
                  {d.val}%
                </span>
              </div>
            ))}
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-3.5 text-center text-white">
              <p className="font-mono text-[10px] uppercase text-slate-300">
                Media Generale
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#E6FF00]">
                51%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-center">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Forwards
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                53%
              </p>
            </div>
            <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 text-center">
              <p className="font-mono text-[10px] uppercase text-slate-500">
                Backs
              </p>
              <p className="mt-1 font-mono text-2xl font-extrabold text-[#185CFF]">
                50%
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {SIX_PLAYERS_SPEED_DEP.map((pl) => (
            <div
              key={pl.p}
              className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs font-bold text-slate-900">
                  {pl.p}
                </span>
                <span className="font-mono text-sm font-extrabold text-[#185CFF]">
                  {pl.mean}%{" "}
                  <span className="text-[11px] font-normal text-slate-500">
                    ±{pl.sd}%
                  </span>
                </span>
              </div>
              <div className="relative mt-3 h-2.5 w-full rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#185CFF]"
                  style={{ width: `${pl.mean}%` }}
                />
                <div
                  className="absolute top-1/2 h-3.5 w-0.5 -translate-y-1/2 bg-amber-500"
                  style={{ left: `${pl.mean - pl.sd}%` }}
                />
                <div
                  className="absolute top-1/2 h-3.5 w-0.5 -translate-y-1/2 bg-amber-500"
                  style={{ left: `${Math.min(98, pl.mean + pl.sd)}%` }}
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
/* CHART 6.6 — Dashboard 12 Giocatori × 4 Parametri (Numerata vs per Ruolo)   */
/* -------------------------------------------------------------------------- */
interface PlayerMultiRow {
  num: number;
  label: string;
  role: "Pilone" | "Tallonatore" | "Mediano" | "Apertura" | "Centro" | "Ala";
  pct35: number;
  actions: number;
  duration: number;
  sec20: number;
}

const TWELVE_PLAYERS_MULTI: PlayerMultiRow[] = [
  { num: 1, label: "Player 1", role: "Tallonatore", pct35: 18, actions: 25, duration: 3.7, sec20: 93 },
  { num: 2, label: "Player 2", role: "Pilone", pct35: 21, actions: 22, duration: 5.3, sec20: 113 },
  { num: 3, label: "Player 3", role: "Ala", pct35: 21, actions: 21, duration: 5.3, sec20: 110 },
  { num: 4, label: "Player 4", role: "Centro", pct35: 16, actions: 20, duration: 4.5, sec20: 90 },
  { num: 5, label: "Player 5", role: "Mediano", pct35: 16, actions: 20, duration: 4.3, sec20: 87 },
  { num: 6, label: "Player 6", role: "Apertura", pct35: 19, actions: 26, duration: 3.7, sec20: 98 },
  { num: 7, label: "Player 7", role: "Apertura", pct35: 18, actions: 23, duration: 4.7, sec20: 108 },
  { num: 8, label: "Player 8", role: "Pilone", pct35: 15, actions: 20, duration: 4.1, sec20: 83 },
  { num: 9, label: "Player 9", role: "Tallonatore", pct35: 15, actions: 23, duration: 3.8, sec20: 87 },
  { num: 10, label: "Player 10", role: "Centro", pct35: 21, actions: 23, duration: 4.9, sec20: 110 },
  { num: 11, label: "Player 11", role: "Tallonatore", pct35: 13, actions: 20, duration: 3.7, sec20: 76 },
  { num: 12, label: "Player 12", role: "Ala", pct35: 35, actions: 16, duration: 5.2, sec20: 85 },
];

const ROLE_ORDER: PlayerMultiRow["role"][] = [
  "Pilone",
  "Tallonatore",
  "Mediano",
  "Apertura",
  "Centro",
  "Ala",
];

export function Chart66TwelvePlayersMultiparametric() {
  const [sortByRole, setSortByRole] = useState(false);

  const ordered = sortByRole
    ? [...TWELVE_PLAYERS_MULTI].sort(
        (a, b) => ROLE_ORDER.indexOf(a.role) - ROLE_ORDER.indexOf(b.role) || a.num - b.num
      )
    : TWELVE_PLAYERS_MULTI;

  return (
    <ResearchChartShell
      code="6.6"
      title="Analisi Multiparametrica su 12 Giocatori (15 Gare): 4 Parametri a Confronto"
      subtitle="Dataset uniformato tra vista numerata (Player 1–12) e raggruppamento per ruolo specifico"
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setSortByRole(false)}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              !sortByRole
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Ordina 1–12
          </button>
          <button
            type="button"
            onClick={() => setSortByRole(true)}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              sortByRole
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Raggruppa per Ruolo
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[580px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-[#F8FAFC] font-mono text-[10.5px] uppercase tracking-wider text-slate-500">
              <th className="px-3 py-2.5">Giocatore</th>
              <th className="px-3 py-2.5">Ruolo</th>
              <th className="px-3 py-2.5">% &gt;35 W</th>
              <th className="px-3 py-2.5">N. Azioni</th>
              <th className="px-3 py-2.5">Durata</th>
              <th className="px-3 py-2.5">Sec &gt;20 W</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {ordered.map((p) => {
              const isHighlight = p.num === 6 || p.num === 8 || p.num === 12;
              return (
                <tr
                  key={p.num}
                  className={isHighlight ? "bg-[#F4F7FF]/70" : "bg-white"}
                >
                  <td className="px-3 py-2.5 font-mono font-bold text-slate-900">
                    {p.label}
                  </td>
                  <td className="px-3 py-2.5">
                    <span className="inline-flex rounded-md border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10.5px] font-semibold text-slate-700">
                      {p.role}
                    </span>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-[#0B1528]"
                          style={{ width: `${(p.pct35 / 38) * 100}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-slate-900">
                        {p.pct35}%
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5">
                    <div className="flex items-center gap-2">
                      <div className="h-2 w-16 overflow-hidden rounded-full bg-blue-100">
                        <div
                          className="h-full rounded-full bg-[#185CFF]"
                          style={{ width: `${(p.actions / 28) * 100}%` }}
                        />
                      </div>
                      <span className="font-mono font-bold text-[#185CFF]">
                        {p.actions}
                      </span>
                    </div>
                  </td>
                  <td className="px-3 py-2.5 font-mono font-semibold text-slate-800">
                    {p.duration.toFixed(1).replace(".", ",")} s
                  </td>
                  <td className="px-3 py-2.5 font-mono font-extrabold text-slate-900">
                    {p.sec20} s
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[11px] text-slate-500">
        Evidenziati i 3 fenotipi estremi citati nello studio:{" "}
        <strong>Player 6 (Apertura)</strong> massimo numero di azioni (26, 3,7 s),{" "}
        <strong>Player 12 (Ala)</strong> poche azioni (16) ma altissima quota &gt;35 W (35%, 5,2 s),{" "}
        <strong>Player 8 (Pilone)</strong> volumi e potenze contenuti (20 azioni, 15% &gt;35 W).
      </p>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 6.7 — Analisi delle Reiterazioni (Single, Double, Triple, Quad, >4)  */
/* -------------------------------------------------------------------------- */
const REITERATIONS = [
  {
    type: "Single (rec >5\")",
    pct: 49,
    dur: "3,5 s",
    mpAction: 28.8,
    mpRest: 7.0,
    restLabel: "Recupero >5\"",
  },
  {
    type: "Double",
    pct: 25,
    dur: "3,2 s",
    mpAction: 28.9,
    mpRest: 14.0,
    restLabel: "Micro-rec <5\"",
  },
  {
    type: "Triple",
    pct: 13,
    dur: "2,9 s",
    mpAction: 29.2,
    mpRest: 13.3,
    restLabel: "Micro-rec <5\"",
  },
  {
    type: "Quadruple",
    pct: 7,
    dur: "3,2 s",
    mpAction: 29.3,
    mpRest: 13.5,
    restLabel: "Micro-rec <5\"",
  },
  {
    type: "> 4 ripetizioni",
    pct: 6,
    dur: "3,5 s",
    mpAction: 29.1,
    mpRest: 14.2,
    restLabel: "Micro-rec <5\"",
  },
];

export function Chart67ReiterationsAnalysis() {
  return (
    <ResearchChartShell
      code="6.7"
      title='Analisi delle Reiterazioni di Azioni Intense (Recupero <5" vs >5")'
      subtitle='Il 51% delle azioni avviene in reiterazione con micro-pause <5" ad alta Potenza Metabolica (13,3–14,2 W), senza calo dei picchi (~29 W)'
    >
      <div className="space-y-3">
        {REITERATIONS.map((r) => (
          <div
            key={r.type}
            className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5 md:grid-cols-[150px_1fr_auto]"
          >
            <div>
              <p className="font-mono text-xs font-bold text-slate-900">
                {r.type}
              </p>
              <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                Durata singola: <strong>{r.dur}</strong>
              </p>
            </div>

            <div className="flex items-center gap-2.5">
              <div className="h-4 flex-1 overflow-hidden rounded bg-slate-200">
                <div
                  className={`h-full rounded ${
                    r.pct === 49 ? "bg-[#0B1528]" : "bg-[#185CFF]"
                  }`}
                  style={{ width: `${(r.pct / 55) * 100}%` }}
                />
              </div>
              <span className="w-11 text-right font-mono text-xs font-extrabold text-slate-900">
                {r.pct}%
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
              <span className="rounded bg-white px-2 py-1 border border-slate-200 text-slate-800">
                MP azione: <strong>{r.mpAction.toFixed(1).replace(".", ",")} W</strong>
              </span>
              <span
                className={`rounded px-2 py-1 font-bold ${
                  r.mpRest < 10
                    ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                    : "bg-rose-50 text-rose-700 border border-rose-200"
                }`}
              >
                {r.restLabel}: {r.mpRest.toFixed(1).replace(".", ",")} W
              </span>
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 6.8 — Modello Energetico Completo in Joule (Tabella + Barre Match)   */
/* -------------------------------------------------------------------------- */
const JOULE_MODEL = [
  {
    block: "Single",
    events: 12,
    actions: "12 azioni",
    workSec: "3,5 s",
    workJ: 101,
    restSec: "0 s",
    restMp: "—",
    restJ: 0,
    blockDur: "3,5 s",
    blockMp: "28,8 W",
    matchJ: 1210,
    matchSec: "42 s",
    glycolytic: false,
  },
  {
    block: "Double",
    events: 6,
    actions: "12 azioni + 1 rest/ev",
    workSec: "6,4 s",
    workJ: 185,
    restSec: "3,0 s",
    restMp: "14,0 W",
    restJ: 42,
    blockDur: "9 s",
    blockMp: "25 W",
    matchJ: 1350,
    matchSec: "54 s",
    glycolytic: false,
  },
  {
    block: "Triple",
    events: 4,
    actions: "12 azioni + 2 rest/ev",
    workSec: "8,7 s",
    workJ: 254,
    restSec: "7,0 s",
    restMp: "13,3 W",
    restJ: 93,
    blockDur: "16 s",
    blockMp: "22 W",
    matchJ: 1408,
    matchSec: "64 s",
    glycolytic: true,
  },
  {
    block: "Quadruple",
    events: 2,
    actions: "8 azioni + 3 rest/ev",
    workSec: "12,8 s",
    workJ: 375,
    restSec: "8,7 s",
    restMp: "13,5 W",
    restJ: 117,
    blockDur: "22 s",
    blockMp: "22 W",
    matchJ: 968,
    matchSec: "44 s",
    glycolytic: true,
  },
  {
    block: "> 4 azioni",
    events: 1,
    actions: "5 azioni + 4 rest/ev",
    workSec: "17,5 s",
    workJ: 509,
    restSec: "14,8 s",
    restMp: "14,2 W",
    restJ: 210,
    blockDur: "32 s",
    blockMp: "22 W",
    matchJ: 704,
    matchSec: "32 s",
    glycolytic: true,
  },
];

export function Chart68JouleEnergyModel() {
  return (
    <ResearchChartShell
      code="6.8"
      title="Modello Energetico Completo in Joule — Giocatore Tipo (49 Azioni in 25 Eventi)"
      subtitle="Integrazione di lavoro >20 W + micro-recuperi <5″: 7 blocchi per gara (28%) superano i 15 s continui a ~22 W medi"
    >
      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-200 bg-[#0B1528] font-mono text-[10px] uppercase tracking-wider text-slate-200">
              <th className="px-3 py-2.5">Blocco</th>
              <th className="px-3 py-2.5">Eventi (Match)</th>
              <th className="px-3 py-2.5">Lavoro &gt;20 W</th>
              <th className="px-3 py-2.5">Micro-Rest &lt;20 W</th>
              <th className="px-3 py-2.5">Singolo Blocco</th>
              <th className="px-3 py-2.5 text-right">Totale Match</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {JOULE_MODEL.map((row) => (
              <tr
                key={row.block}
                className={row.glycolytic ? "bg-amber-50/40" : "bg-white"}
              >
                <td className="px-3 py-2.5">
                  <span className="font-mono font-bold text-slate-900">
                    {row.block}
                  </span>
                  {row.glycolytic && (
                    <span className="ml-1.5 inline-block rounded bg-amber-100 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-800">
                      &gt;15 s
                    </span>
                  )}
                </td>
                <td className="px-3 py-2.5 font-mono text-slate-700">
                  <strong>{row.events} ev.</strong>{" "}
                  <span className="text-[10.5px] text-slate-500">
                    ({row.actions})
                  </span>
                </td>
                <td className="px-3 py-2.5 font-mono text-slate-800">
                  {row.workSec} · <strong>{row.workJ} J</strong>
                </td>
                <td className="px-3 py-2.5 font-mono text-slate-600">
                  {row.restSec}
                  {row.restMp !== "—" ? ` a ${row.restMp}` : ""} ·{" "}
                  <strong>{row.restJ} J</strong>
                </td>
                <td className="px-3 py-2.5 font-mono text-slate-900">
                  <strong>{row.blockDur}</strong> ·{" "}
                  <span className="text-[#185CFF] font-bold">{row.blockMp}</span>
                </td>
                <td className="px-3 py-2.5 text-right font-mono">
                  <span className="font-extrabold text-slate-900">
                    {row.matchJ} J
                  </span>{" "}
                  <span className="text-[10.5px] text-slate-500">
                    ({row.matchSec})
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Summary bar visual for Match Joules */}
      <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-600">
          Spesa Energetica Cumulata per Tipologia di Blocco nel Match (Joule)
        </p>
        {JOULE_MODEL.map((row) => (
          <div
            key={row.block}
            className="grid grid-cols-[84px_1fr_76px] items-center gap-2.5"
          >
            <span className="font-mono text-[11px] font-bold text-slate-800">
              {row.block}
            </span>
            <div className="h-3.5 overflow-hidden rounded bg-slate-100">
              <div
                className={`h-full rounded ${
                  row.glycolytic ? "bg-[#185CFF]" : "bg-[#0B1528]"
                }`}
                style={{ width: `${(row.matchJ / 1500) * 100}%` }}
              />
            </div>
            <span className="text-right font-mono text-[11px] font-extrabold text-slate-900">
              {row.matchJ} J
            </span>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

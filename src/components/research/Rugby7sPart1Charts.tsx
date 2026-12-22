"use client";

import { useState } from "react";
import { motion } from "framer-motion";

const SOURCE_CAPTION = "Fonte dati: Di Maio (2021) — RDM";

const FIVE_BAND_COLORS = [
  { key: "lt20", label: '<20"', color: "#185CFF" },
  { key: "b20_40", label: '20"-40"', color: "#38BDF8" },
  { key: "b40_60", label: '40"-60"', color: "#0EA5E9" },
  { key: "b60_80", label: '60"-80"', color: "#6366F1" },
  { key: "gt80", label: '>80"', color: "#E6FF00", textDark: true },
] as const;

const THREE_BAND_COLORS = [
  { key: "b0_40", label: '0-40"', color: "#185CFF" },
  { key: "b40_80", label: '40"-80"', color: "#38BDF8" },
  { key: "gt80", label: '>80"', color: "#E6FF00", textDark: true },
] as const;

function ChartShell({
  number,
  title,
  subtitle,
  controls,
  children,
}: {
  number: string;
  title: string;
  subtitle?: string;
  controls?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <figure className="my-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_4px_20px_rgba(15,23,42,0.04)]">
      <div className="flex flex-col justify-between gap-3 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
            GRAFICO {number}
          </p>
          <h4 className="mt-0.5 text-sm font-bold text-slate-900 sm:text-base">
            {title}
          </h4>
          {subtitle && (
            <p className="mt-0.5 text-xs text-slate-500">{subtitle}</p>
          )}
        </div>
        {controls && <div className="shrink-0">{controls}</div>}
      </div>

      <div className="p-5 sm:p-6">{children}</div>

      <figcaption className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 bg-[#F8FAFC]/70 px-5 py-2.5 font-mono text-[10.5px] text-slate-500 sm:px-6">
        <span>{SOURCE_CAPTION}</span>
        <span className="text-slate-400">Dataset Rugby Sevens 2014–2020</span>
      </figcaption>
    </figure>
  );
}

/* ============================================================================
 * GRAFICO 1 & 2 — Total Time / Effective Time (Mean + SD bars)
 * ========================================================================== */
interface TimeStat {
  label: string;
  mean: number;
  sd: number;
  note?: string;
}

function HorizontalTimeBarChart({
  number,
  title,
  subtitle,
  data,
  maxVal,
  barColor,
}: {
  number: string;
  title: string;
  subtitle: string;
  data: TimeStat[];
  maxVal: number;
  barColor: string;
}) {
  return (
    <ChartShell number={number} title={title} subtitle={subtitle}>
      <div className="space-y-4">
        {data.map((row) => {
          const pct = Math.min((row.mean / maxVal) * 100, 100);
          const sdPct = Math.min((row.sd / maxVal) * 100, 30);
          return (
            <div key={row.label} className="space-y-1.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs font-bold text-slate-800 sm:text-sm">
                  {row.label}
                  {row.note && (
                    <span className="ml-2 font-mono text-[10.5px] font-normal text-slate-500">
                      ({row.note})
                    </span>
                  )}
                </span>
                <span className="font-mono text-xs font-bold text-slate-900">
                  {row.mean} s{" "}
                  <span className="font-normal text-slate-500">
                    ± {row.sd} s (dev.st)
                  </span>
                </span>
              </div>

              <div className="relative h-7 w-full overflow-hidden rounded-lg bg-slate-100">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${pct}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="flex h-full items-center justify-end rounded-lg pr-2.5 font-mono text-[11px] font-bold text-white"
                  style={{ backgroundColor: barColor }}
                >
                  {row.mean}s
                </motion.div>
                {/* Visual SD whisker */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-1/2 h-0.5 -translate-y-1/2 bg-[#0B1528]/70"
                  style={{
                    left: `${Math.max(pct - sdPct, 0)}%`,
                    width: `${Math.min(sdPct * 2, 100 - Math.max(pct - sdPct, 0))}%`,
                  }}
                >
                  <span className="absolute -top-1.5 left-0 h-3.5 w-0.5 bg-[#0B1528]/80" />
                  <span className="absolute -top-1.5 right-0 h-3.5 w-0.5 bg-[#0B1528]/80" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ChartShell>
  );
}

export function Chart1TotalTime() {
  return (
    <HorizontalTimeBarChart
      number="01"
      title="Total Time — Durata Totale (secondi + dev.st)"
      subtitle="Confronto tra intero match (15 min 50 s medi), 1° tempo e 2° tempo"
      maxVal={1120}
      barColor="#0B1528"
      data={[
        { label: "Match", mean: 950, sd: 69, note: "15 min 50 s" },
        { label: "1° Half", mean: 467, sd: 52 },
        { label: "2° Half", mean: 484, sd: 95, note: "maggiore oscillazione" },
      ]}
    />
  );
}

export function Chart2EffectiveTime() {
  return (
    <HorizontalTimeBarChart
      number="02"
      title="Effective Time — Tempo Effettivo di Gioco (secondi + dev.st)"
      subtitle="Tempo reale di palla in gioco su Match, 1° Half e 2° Half"
      maxVal={560}
      barColor="#185CFF"
      data={[
        { label: "Match", mean: 443, sd: 46 },
        { label: "1° Half", mean: 219, sd: 33 },
        { label: "2° Half", mean: 223, sd: 58 },
      ]}
    />
  );
}

/* ============================================================================
 * GRAFICO 3 — Work vs Rest (3 Side-by-Side SVG Donut Charts)
 * ========================================================================== */
const WORK_REST_DATA = [
  { label: "Match", work: 47, rest: 53 },
  { label: "1° Half", work: 47, rest: 53 },
  { label: "2° Half", work: 46, rest: 54 },
];

export function Chart3WorkRest() {
  const r = 46;
  const circumference = 2 * Math.PI * r;

  return (
    <ChartShell
      number="03"
      title="Rapporto Work vs Rest (%)"
      subtitle="Equilibrio costante tra tempo effettivo di lavoro e recupero attivo/passivo"
    >
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
        {WORK_REST_DATA.map((item) => {
          const workStroke = (item.work / 100) * circumference;
          return (
            <div
              key={item.label}
              className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
            >
              <p className="font-mono text-xs font-bold uppercase tracking-wider text-slate-800">
                {item.label}
              </p>

              <div className="relative mt-3 h-32 w-32">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  {/* Rest Track */}
                  <circle
                    cx="60"
                    cy="60"
                    r={r}
                    fill="none"
                    stroke="#0B1528"
                    strokeOpacity="0.16"
                    strokeWidth="14"
                  />
                  {/* Work Arc */}
                  <motion.circle
                    cx="60"
                    cy="60"
                    r={r}
                    fill="none"
                    stroke="#185CFF"
                    strokeWidth="14"
                    strokeLinecap="butt"
                    strokeDasharray={`${workStroke} ${circumference}`}
                    initial={{ strokeDashoffset: circumference }}
                    whileInView={{ strokeDashoffset: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.75, ease: "easeOut" }}
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-mono text-xl font-extrabold text-[#185CFF]">
                    {item.work}%
                  </span>
                  <span className="font-mono text-[9.5px] font-semibold text-slate-500">
                    WORK
                  </span>
                </div>
              </div>

              <div className="mt-3 flex items-center gap-4 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#185CFF]" />
                  Work {item.work}%
                </span>
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-600">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#0B1528]/25" />
                  Rest {item.rest}%
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </ChartShell>
  );
}

/* ============================================================================
 * GRAFICO 4 — Sequences & Average Duration (+ dev.st)
 * ========================================================================== */
const SEQ_STATS = [
  { label: "Match", count: 15, countSd: 2, avgDur: 29, avgDurSd: 3 },
  { label: "1° Half", count: 7, countSd: 2, avgDur: 29, avgDurSd: 4 },
  { label: "2° Half", count: 7, countSd: 2, avgDur: 28, avgDurSd: 5 },
];

export function Chart4SequencesAndDuration() {
  return (
    <ChartShell
      number="04"
      title="Sequences and Average Duration (numero sequenze & durata media ± dev.st)"
      subtitle="Analisi su circa 1.200 sequenze — la somma sul match è 15 per arrotondamento dei decimali"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {SEQ_STATS.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-[#0B1528] p-5 text-white"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#E6FF00]">
              {item.label}
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                <p className="font-mono text-[9.5px] uppercase text-slate-400">
                  Sequenze
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                  {item.count}
                </p>
                <p className="font-mono text-[10px] text-[#60A5FA]">
                  dev.st ± {item.countSd}
                </p>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/5 p-3">
                <p className="font-mono text-[9.5px] uppercase text-slate-400">
                  Durata Media
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[#38BDF8]">
                  {item.avgDur}s
                </p>
                <p className="font-mono text-[10px] text-slate-300">
                  dev.st ± {item.avgDurSd}s
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </ChartShell>
  );
}

/* ============================================================================
 * GRAFICO 5 & 6 — Percentage Distribution (5 Bands, Interactive Period Switch)
 * ========================================================================== */
type PeriodKey = "match" | "first" | "second";

const DURATION_DIST: Record<PeriodKey, number[]> = {
  match: [42, 34, 16, 6, 3],
  first: [39, 36, 16, 6, 2],
  second: [44, 31, 15, 6, 3],
};

const RECOVERY_DIST: Record<PeriodKey, number[]> = {
  match: [18, 34, 31, 13, 2],
  first: [18, 37, 30, 12, 2],
  second: [18, 34, 31, 13, 2],
};

function FiveBandDistributionChart({
  number,
  title,
  subtitle,
  dataset,
}: {
  number: string;
  title: string;
  subtitle: string;
  dataset: Record<PeriodKey, number[]>;
}) {
  const [period, setPeriod] = useState<PeriodKey>("match");
  const values = dataset[period];
  const maxPct = 50;

  return (
    <ChartShell
      number={number}
      title={title}
      subtitle={subtitle}
      controls={
        <div
          role="tablist"
          aria-label={`Seleziona periodo per ${title}`}
          className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5"
        >
          {(
            [
              ["match", "Match"],
              ["first", "1° Half"],
              ["second", "2° Half"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={period === key}
              onClick={() => setPeriod(key)}
              className={`rounded-md px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
                period === key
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
      <div className="grid grid-cols-5 items-end gap-2.5 pt-4 sm:gap-4">
        {FIVE_BAND_COLORS.map((band, idx) => {
          const val = values[idx];
          const barHeight = Math.max((val / maxPct) * 180, 10);
          return (
            <div key={band.key} className="flex flex-col items-center">
              <span className="mb-1.5 font-mono text-xs font-extrabold text-slate-900 sm:text-sm">
                {val}%
              </span>
              <div className="flex h-[184px] w-full max-w-[72px] items-end justify-center rounded-lg bg-slate-100 p-1">
                <motion.div
                  key={`${period}-${band.key}`}
                  initial={{ height: 0 }}
                  animate={{ height: barHeight }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="w-full rounded-md"
                  style={{
                    backgroundColor: band.color,
                    border:
                      band.color === "#E6FF00" ? "1px solid #0B1528" : undefined,
                  }}
                />
              </div>
              <span className="mt-2 font-mono text-[10.5px] font-bold text-slate-700 sm:text-xs">
                {band.label}
              </span>
            </div>
          );
        })}
      </div>
    </ChartShell>
  );
}

export function Chart5DurationDistribution() {
  return (
    <FiveBandDistributionChart
      number="05"
      title="Percentage Sequences Duration Distribution (5 fasce da 20″)"
      subtitle="Distribuzione percentuale della durata delle sequenze di gioco"
      dataset={DURATION_DIST}
    />
  );
}

export function Chart6RecoveryDistribution() {
  return (
    <FiveBandDistributionChart
      number="06"
      title="Percentage Distribution of Sequences of Recovery (5 fasce da 20″)"
      subtitle="Distribuzione delle pause tra le sequenze (escluso l'intervallo di ~2 min tra i due tempi)"
      dataset={RECOVERY_DIST}
    />
  );
}

/* ============================================================================
 * GRAFICO 7 — Percentage Distribution per Team (8 European Teams, 5 vs 3 Bands)
 * ========================================================================== */
interface TeamDistRow {
  team: string;
  five: [number, number, number, number, number];
  three: [number, number, number];
}

const TEAM_DISTRIBUTIONS: TeamDistRow[] = [
  { team: "Spagna", five: [33, 34, 23, 9, 1], three: [67, 32, 1] },
  { team: "Georgia", five: [54, 33, 10, 3, 0], three: [87, 13, 0] },
  { team: "Irlanda", five: [36, 38, 13, 5, 8], three: [74, 18, 8] },
  { team: "Galles", five: [45, 33, 16, 4, 3], three: [78, 20, 3] },
  { team: "Inghilterra", five: [20, 41, 28, 3, 8], three: [61, 31, 8] },
  { team: "Germania", five: [37, 34, 15, 11, 2], three: [71, 26, 2] },
  { team: "Francia", five: [41, 41, 13, 5, 1], three: [82, 17, 1] },
  { team: "Portogallo", five: [55, 23, 11, 6, 5], three: [77, 18, 5] },
];

export function Chart7TeamDistribution() {
  const [mode, setMode] = useState<"five" | "three">("five");
  const bands = mode === "five" ? FIVE_BAND_COLORS : THREE_BAND_COLORS;

  return (
    <ChartShell
      number="07"
      title="Percentage Distribution of Sequences per Team (8 Nazionali Europee)"
      subtitle="Partite disputate contro la Nazionale Italiana Sevens (≥ 10 match per avversario)"
      controls={
        <div
          role="tablist"
          aria-label="Modalità raggruppamento fasce"
          className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "five"}
            onClick={() => setMode("five")}
            className={`rounded-md px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
              mode === "five"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Dettaglio 5 Fasce
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "three"}
            onClick={() => setMode("three")}
            className={`rounded-md px-3 py-1 font-mono text-[11px] font-semibold transition-colors ${
              mode === "three"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Raggruppamento 3 Fasce
          </button>
        </div>
      }
    >
      {/* Legend */}
      <div className="mb-5 flex flex-wrap items-center gap-3 font-mono text-[11px]">
        {bands.map((b) => (
          <span
            key={b.key}
            className="inline-flex items-center gap-1.5 font-semibold text-slate-700"
          >
            <span
              className="h-3 w-3 rounded-sm"
              style={{
                backgroundColor: b.color,
                border: b.color === "#E6FF00" ? "1px solid #0B1528" : undefined,
              }}
            />
            {b.label}
          </span>
        ))}
      </div>

      {/* Stacked Bars */}
      <div className="space-y-3">
        {TEAM_DISTRIBUTIONS.map((row) => {
          const vals = mode === "five" ? row.five : row.three;
          return (
            <div
              key={row.team}
              className="grid grid-cols-1 items-center gap-1.5 sm:grid-cols-[105px_1fr] sm:gap-4"
            >
              <span className="text-xs font-bold text-slate-900">
                {row.team}
              </span>
              <div className="flex h-8 w-full overflow-hidden rounded-lg border border-slate-200 bg-slate-100">
                {vals.map((v, i) => {
                  if (v === 0) return null;
                  const band = bands[i];
                  const isDarkText = "textDark" in band && band.textDark;
                  return (
                    <div
                      key={band.key}
                      title={`${row.team} · ${band.label}: ${v}%`}
                      style={{
                        width: `${v}%`,
                        backgroundColor: band.color,
                      }}
                      className={`flex items-center justify-center font-mono text-[10px] font-bold transition-all duration-300 ${
                        isDarkText ? "text-[#0B1528]" : "text-white"
                      }`}
                    >
                      {v >= 6 ? `${v}%` : ""}
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* Exact Data Summary Table for Zero Ambiguity on Small Values (e.g. 1%-5%) */}
      <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full text-left font-mono text-[11px]">
          <thead className="bg-[#F8FAFC] text-slate-600">
            <tr>
              <th className="px-3 py-2 font-bold">Nazionale</th>
              {bands.map((b) => (
                <th key={b.key} className="px-2.5 py-2 text-right font-bold">
                  {b.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 bg-white">
            {TEAM_DISTRIBUTIONS.map((row) => {
              const vals = mode === "five" ? row.five : row.three;
              return (
                <tr key={row.team} className="hover:bg-slate-50">
                  <td className="px-3 py-1.5 font-sans text-xs font-semibold text-slate-900">
                    {row.team}
                  </td>
                  {vals.map((v, i) => (
                    <td
                      key={i}
                      className="px-2.5 py-1.5 text-right text-slate-700"
                    >
                      {v}%
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </ChartShell>
  );
}

/* ============================================================================
 * GRAFICO 8 — Confronto per Singola Fascia Critica tra le 8 Squadre (3 Tabs)
 * ========================================================================== */
type CriticalTab = "lt20" | "b20_60" | "gt60";

const CRITICAL_BAND_DATA: Record<
  CriticalTab,
  {
    label: string;
    max: number;
    color: string;
    rows: { team: string; value: number }[];
  }
> = {
  lt20: {
    label: '% Sequences <20"',
    max: 60,
    color: "#185CFF",
    rows: [
      { team: "Portogallo", value: 55 },
      { team: "Georgia", value: 54 },
      { team: "Galles", value: 45 },
      { team: "Francia", value: 41 },
      { team: "Germania", value: 37 },
      { team: "Irlanda", value: 36 },
      { team: "Spagna", value: 33 },
      { team: "Inghilterra", value: 20 },
    ],
  },
  b20_60: {
    label: '% Sequences 20"-60"',
    max: 75,
    color: "#0EA5E9",
    rows: [
      { team: "Inghilterra", value: 69 },
      { team: "Spagna", value: 57 },
      { team: "Francia", value: 54 },
      { team: "Irlanda", value: 51 },
      { team: "Galles", value: 49 },
      { team: "Germania", value: 49 },
      { team: "Georgia", value: 43 },
      { team: "Portogallo", value: 34 },
    ],
  },
  gt60: {
    label: '% Sequences >60"',
    max: 18,
    color: "#0B1528",
    rows: [
      { team: "Germania", value: 14 },
      { team: "Irlanda", value: 13 },
      { team: "Inghilterra", value: 11 },
      { team: "Portogallo", value: 11 },
      { team: "Spagna", value: 10 },
      { team: "Galles", value: 7 },
      { team: "Francia", value: 6 },
      { team: "Georgia", value: 3 },
    ],
  },
};

export function Chart8CriticalBandComparison() {
  const [tab, setTab] = useState<CriticalTab>("lt20");
  const current = CRITICAL_BAND_DATA[tab];

  return (
    <ChartShell
      number="08"
      title="Confronto per Singola Fascia Critica tra le 8 Nazionali"
      subtitle="Ordinato per incidenza percentuale contro la Nazionale Italiana Sevens"
      controls={
        <div
          role="tablist"
          aria-label="Seleziona fascia critica"
          className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5"
        >
          {(["lt20", "b20_60", "gt60"] as const).map((key) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={tab === key}
              onClick={() => setTab(key)}
              className={`rounded-md px-2.5 py-1 font-mono text-[10.5px] font-semibold transition-colors ${
                tab === key
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {CRITICAL_BAND_DATA[key].label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-3">
        {current.rows.map((row) => {
          const pct = Math.min((row.value / current.max) * 100, 100);
          return (
            <div
              key={`${tab}-${row.team}`}
              className="grid grid-cols-[96px_1fr_46px] items-center gap-3"
            >
              <span className="text-xs font-bold text-slate-800">
                {row.team}
              </span>
              <div className="h-6 w-full overflow-hidden rounded-md bg-slate-100">
                <motion.div
                  key={`${tab}-${row.team}-bar`}
                  initial={{ width: 0 }}
                  animate={{ width: `${pct}%` }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  className="h-full rounded-md"
                  style={{ backgroundColor: current.color }}
                />
              </div>
              <span className="text-right font-mono text-xs font-extrabold text-slate-900">
                {row.value}%
              </span>
            </div>
          );
        })}
      </div>
    </ChartShell>
  );
}

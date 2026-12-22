"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResearchChartShell,
  SvgScatterPlot,
  generateCorrelatedPoints,
} from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 3.1 — Potenza Metabolica per Frazione (Totale / Effettivo / Recupero)*/
/* -------------------------------------------------------------------------- */
export function Chart31MetabolicPowerHalves() {
  const [tab, setTab] = useState<"total" | "effective" | "recovery">("effective");

  const config = {
    total: {
      subtitle: "Media sull'intera durata del tempo comprese le pause (~7% di calo nella ripresa)",
      max: 14,
      rows: [
        { label: "1° Half", val: 10.8, color: "bg-[#185CFF]" },
        { label: "2° Half", val: 10.1, color: "bg-sky-500" },
        { label: "Match Totale", val: 10.5, color: "bg-[#0B1528]" },
      ],
    },
    effective: {
      subtitle: "Potenza metabolica media a palla in gioco (calo ~6,7% dal 1° al 2° tempo)",
      max: 22,
      rows: [
        { label: "1° Half", val: 17.9, color: "bg-[#185CFF]" },
        { label: "2° Half", val: 16.7, color: "bg-sky-500" },
        { label: "Match Totale", val: 17.3, color: "bg-[#0B1528]" },
      ],
    },
    recovery: {
      subtitle: "Costo metabolico residuo durante le fasi di recupero tra le sequenze",
      max: 8,
      rows: [
        { label: "1° Half (Recupero)", val: 4.5, color: "bg-slate-600" },
        { label: "2° Half (Recupero)", val: 4.6, color: "bg-slate-500" },
      ],
    },
  }[tab];

  return (
    <ResearchChartShell
      code="3.1"
      title="Potenza Metabolica Media per Frazione (W/kg)"
      subtitle={config.subtitle}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          {(
            [
              ["total", "Tempo Totale"],
              ["effective", "Tempo Effettivo"],
              ["recovery", "Recupero"],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setTab(key)}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                tab === key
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
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {config.rows.map((row) => (
          <motion.div
            key={`${tab}-${row.label}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {row.label}
            </p>
            <div className="mt-2.5 flex items-baseline gap-1.5">
              <span className="font-mono text-3xl font-extrabold text-slate-900">
                {row.val.toFixed(1).replace(".", ",")}
              </span>
              <span className="font-mono text-xs font-semibold text-slate-500">
                W
              </span>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className={`h-full rounded-full ${row.color}`}
                style={{ width: `${(row.val / config.max) * 100}%` }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3.2 — Potenza Metabolica per Ruolo (Forwards vs Backs)               */
/* -------------------------------------------------------------------------- */
export function Chart32MetabolicPowerRoles() {
  const items = [
    { role: "Forwards (Avanti)", val: 17.0, color: "bg-[#0B1528]" },
    { role: "Backs (Trequarti)", val: 17.9, color: "bg-[#185CFF]" },
  ];

  return (
    <ResearchChartShell
      code="3.2"
      title="Potenza Metabolica sul Tempo Effettivo: Forwards vs Backs"
      subtitle="I trequarti esprimono una potenza metabolica superiore del +5,5% (+0,9 W) rispetto agli avanti"
    >
      <div className="space-y-4">
        {items.map((item) => (
          <div key={item.role} className="space-y-1.5">
            <div className="flex items-baseline justify-between">
              <span className="text-sm font-semibold text-slate-800">
                {item.role}
              </span>
              <span className="font-mono text-sm font-bold text-slate-900">
                {item.val.toFixed(1).replace(".", ",")} W
              </span>
            </div>
            <div className="h-8 w-full overflow-hidden rounded-lg bg-slate-100">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${(item.val / 21) * 100}%` }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className={`h-full rounded-lg ${item.color}`}
              />
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3.3 — Triple Scatter: 8 Squadre MP vs % Sequenze (<20", 20-40", >60")*/
/* -------------------------------------------------------------------------- */
const TEAM_MP_LT20 = [
  { x: 20, y: 17.9 },
  { x: 33, y: 17.2 },
  { x: 36, y: 16.9 },
  { x: 37, y: 17.6 },
  { x: 41, y: 17.4 },
  { x: 45, y: 16.4 },
  { x: 54, y: 15.9 },
  { x: 55, y: 16.2 },
];

const TEAM_MP_20_40 = [
  { x: 24, y: 16.0 },
  { x: 28, y: 16.3 },
  { x: 31, y: 16.6 },
  { x: 34, y: 17.0 },
  { x: 37, y: 17.3 },
  { x: 39, y: 17.5 },
  { x: 42, y: 17.2 },
  { x: 46, y: 17.9 },
];

const TEAM_MP_GT60 = [
  { x: 3, y: 16.0 },
  { x: 6, y: 17.3 },
  { x: 7, y: 16.4 },
  { x: 10, y: 17.1 },
  { x: 11, y: 17.7 },
  { x: 11, y: 16.5 },
  { x: 13, y: 17.2 },
  { x: 14, y: 17.8 },
];

export function Chart33TeamsMpVsSequences() {
  const [band, setBand] = useState<"lt20" | "mid" | "gt60">("lt20");

  return (
    <ResearchChartShell
      code="3.3"
      title="Potenza Metabolica Media (8 Nazionali) vs Distribuzione delle Sequenze"
      subtitle="A livello di stile di gioco di squadra: più sequenze molto brevi (<20 s) riducono la MP (R = -0,61), mentre la fascia 20–40 s la sostiene (R = 0,60)"
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          {(
            [
              ["lt20", "< 20\""],
              ["mid", "20\"–40\""],
              ["gt60", "> 60\""],
            ] as const
          ).map(([k, label]) => (
            <button
              key={k}
              type="button"
              onClick={() => setBand(k)}
              className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
                band === k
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
      {band === "lt20" && (
        <SvgScatterPlot
          points={TEAM_MP_LT20}
          xMin={15}
          xMax={60}
          yMin={15.5}
          yMax={18.3}
          xLabel="% Sequenze < 20 s"
          yLabel="Potenza Metabolica (W)"
          rText="R = -0,61 (negativa)"
          trendLine={{ x1: 18, y1: 17.9, x2: 57, y2: 16.0 }}
          accentColor="#E11D48"
        />
      )}
      {band === "mid" && (
        <SvgScatterPlot
          points={TEAM_MP_20_40}
          xMin={20}
          xMax={50}
          yMin={15.5}
          yMax={18.3}
          xLabel="% Sequenze 20–40 s"
          yLabel="Potenza Metabolica (W)"
          rText="R = 0,60 (positiva)"
          trendLine={{ x1: 22, y1: 16.0, x2: 48, y2: 17.9 }}
          accentColor="#185CFF"
        />
      )}
      {band === "gt60" && (
        <SvgScatterPlot
          points={TEAM_MP_GT60}
          xMin={0}
          xMax={16}
          yMin={15.5}
          yMax={18.3}
          xLabel="% Sequenze > 60 s"
          yLabel="Potenza Metabolica (W)"
          rText="R = 0,45 (positiva moderata)"
          trendLine={{ x1: 2, y1: 16.3, x2: 15, y2: 17.7 }}
          accentColor="#0284C7"
        />
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3.4 — Distribuzione su 136 Tempi: N. Sequenze e MP Media             */
/* -------------------------------------------------------------------------- */
const SEQ_COUNT_136 = [
  { seq: "5 seq", count: 8, mp: 17.2 },
  { seq: "6 seq", count: 23, mp: 17.8 },
  { seq: "7 seq", count: 42, mp: 17.6 },
  { seq: "8 seq", count: 34, mp: 16.9 },
  { seq: "9 seq", count: 17, mp: 18.0 },
  { seq: "10/11 seq", count: 12, mp: 17.1 },
];

export function Chart34SequenceCountVsMp() {
  return (
    <ResearchChartShell
      code="3.4"
      title="Numero di Sequenze per Tempo (136 Tempi) e Potenza Metabolica Media"
      subtitle="Il solo numero di sequenze (da 5 a 11) non mostra un trend lineare sulla MP media (oscillazioni tra 16,9 e 18,0 W)"
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        {SEQ_COUNT_136.map((item) => (
          <div
            key={item.seq}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-3 text-center"
          >
            <p className="font-mono text-[11px] font-bold text-slate-900">
              {item.seq}
            </p>
            <div className="my-3 flex h-24 items-end justify-center">
              <div
                className="w-9 rounded-t-md bg-[#185CFF]/85"
                style={{ height: `${(item.count / 45) * 100}%` }}
                title={`${item.count} tempi`}
              />
            </div>
            <p className="font-mono text-[10px] text-slate-500">
              n = {item.count} tempi
            </p>
            <p className="mt-1 rounded bg-[#0B1528] py-0.5 font-mono text-xs font-bold text-[#E6FF00]">
              {item.mp.toFixed(1).replace(".", ",")} W
            </p>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3.5 & 3.6 — Sequenze >40" (R=-0,96) e >30" (R=-0,95) vs MP Media     */
/* -------------------------------------------------------------------------- */
function LinearStepMpChart({
  code,
  title,
  subtitle,
  xAxisTitle,
  rText,
  rows,
}: {
  code: string;
  title: string;
  subtitle: string;
  xAxisTitle: string;
  rText: string;
  rows: { n: number; samples: number; mp: number }[];
}) {
  const W = 560;
  const H = 240;
  const padL = 50;
  const padR = 24;
  const padT = 26;
  const padB = 46;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yMin = 15.0;
  const yMax = 18.8;
  const sx = (idx: number) =>
    padL + (idx / (rows.length - 1)) * plotW;
  const sy = (v: number) =>
    padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  const pathD = rows
    .map(
      (r, i) => `${i === 0 ? "M" : "L"} ${sx(i).toFixed(1)} ${sy(r.mp).toFixed(1)}`
    )
    .join(" ");

  return (
    <ResearchChartShell code={code} title={title} subtitle={subtitle}>
      <div className="mb-2 flex items-center justify-end">
        <span className="rounded-md bg-[#0B1528] px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#E6FF00]">
          {rText}
        </span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full">
        {[15.5, 16.5, 17.5, 18.5].map((tick) => {
          const y = sy(tick);
          return (
            <g key={tick}>
              <line
                x1={padL}
                y1={y}
                x2={W - padR}
                y2={y}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
              <text
                x={padL - 8}
                y={y + 3}
                textAnchor="end"
                className="fill-slate-400 font-mono text-[9.5px]"
              >
                {tick.toFixed(1).replace(".", ",")} W
              </text>
            </g>
          );
        })}

        <path
          d={pathD}
          fill="none"
          stroke="#185CFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {rows.map((r, idx) => (
          <g key={r.n}>
            <circle
              cx={sx(idx)}
              cy={sy(r.mp)}
              r="5"
              fill="#0B1528"
              stroke="#185CFF"
              strokeWidth="2.5"
            />
            <text
              x={sx(idx)}
              y={sy(r.mp) - 11}
              textAnchor="middle"
              className="fill-slate-900 font-mono text-[10px] font-bold"
            >
              {r.mp.toFixed(1).replace(".", ",")} W
            </text>
            <text
              x={sx(idx)}
              y={H - padB + 16}
              textAnchor="middle"
              className="fill-slate-700 font-mono text-[10px] font-bold"
            >
              {r.n}
            </text>
            <text
              x={sx(idx)}
              y={H - padB + 28}
              textAnchor="middle"
              className="fill-slate-400 font-mono text-[8.5px]"
            >
              (n={r.samples})
            </text>
          </g>
        ))}

        <text
          x={padL + plotW / 2}
          y={H - 4}
          textAnchor="middle"
          className="fill-slate-600 font-mono text-[9.5px] font-semibold"
        >
          {xAxisTitle}
        </text>
      </svg>
    </ResearchChartShell>
  );
}

export function Chart35SeqGt40VsMp() {
  return (
    <LinearStepMpChart
      code="3.5"
      title='Numero di Sequenze >40" per Tempo vs Potenza Metabolica Media (120 Tempi)'
      subtitle="Correlazione negativa fortissima (R = -0,96): all'aumentare delle sequenze oltre 40 s la potenza metabolica scende da 18,2 a 15,6 W"
      xAxisTitle='Numero sequenze >40" per tempo'
      rText="R = -0,96 (negativa molto forte)"
      rows={[
        { n: 0, samples: 8, mp: 18.2 },
        { n: 1, samples: 44, mp: 17.5 },
        { n: 2, samples: 50, mp: 17.4 },
        { n: 3, samples: 14, mp: 16.7 },
        { n: 4, samples: 4, mp: 15.6 },
      ]}
    />
  );
}

export function Chart36SeqGt30VsMp() {
  return (
    <LinearStepMpChart
      code="3.6"
      title='Numero di Sequenze >30" per Tempo vs Potenza Metabolica Media (138 Tempi)'
      subtitle="Conferma del decadimento metabolico su 138 frazioni (R = -0,95): accumulare sequenze >30 s comprime l'intensità media"
      xAxisTitle='Numero sequenze >30" per tempo'
      rText="R = -0,95 (negativa molto forte)"
      rows={[
        { n: 0, samples: 4, mp: 18.3 },
        { n: 1, samples: 24, mp: 17.7 },
        { n: 2, samples: 47, mp: 17.7 },
        { n: 3, samples: 41, mp: 17.4 },
        { n: 4, samples: 18, mp: 16.6 },
        { n: 5, samples: 4, mp: 16.9 },
      ]}
    />
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3.7 — Scatter Durata Media Sequenze (16–59 s) vs MP Game Time        */
/* -------------------------------------------------------------------------- */
const ptsAvgSeqVsMp = generateCorrelatedPoints({
  count: 95,
  xMin: 17,
  xMax: 57,
  yMin: 12.8,
  yMax: 22.4,
  slopeStartY: 19.3,
  slopeEndY: 15.0,
  spreadY: 2.6,
  seed: 3701,
});

export function Chart37AvgSeqDurationVsMp() {
  return (
    <ResearchChartShell
      code="3.7"
      title="Durata Media delle Sequenze vs Potenza Metabolica sul Tempo Effettivo"
      subtitle="Correlazione negativa moderata (R = -0,46): sequenze mediamente più lunghe impongono un ritmo metabolico più contenuto"
    >
      <SvgScatterPlot
        points={ptsAvgSeqVsMp}
        xMin={16}
        xMax={59}
        yMin={12.8}
        yMax={22.4}
        xLabel="Durata Media delle Sequenze nel Tempo (s)"
        yLabel="Potenza Metabolica Game Time (W)"
        rText="R = -0,46 (negativa moderata)"
        trendLine={{ x1: 17, y1: 19.3, x2: 57, y2: 15.0 }}
        accentColor="#185CFF"
      />
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3.8 — Andamento MP nelle 6 Partite di 6 Tornei Internazionali        */
/* -------------------------------------------------------------------------- */
const TOURNAMENTS_MP = [
  { name: "Lodz 2019", color: "#185CFF", vals: [18.2, 19.0, 19.2, 16.5, 20.4] },
  { name: "Colomiers", color: "#0284C7", vals: [19.3, 15.8, 16.9, 20.3, 17.5, 16.3] },
  { name: "Mosca 2019", color: "#D97706", vals: [14.5, 17.5, 17.0, 20.2, 17.1] },
  { name: "Algarve", color: "#059669", vals: [18.8, 17.4, 17.1, 18.2, 16.1] },
  { name: "Tours", color: "#7C3AED", vals: [18.4, 16.4, 15.8, 17.4, 20.3, 19.7] },
  { name: "Napoli", color: "#E11D48", vals: [21.9, 19.8, 21.2, 17.8, 18.3, 20.2] },
];

export function Chart38TournamentMpEvolution() {
  const [selected, setSelected] = useState<string | null>(null);

  const W = 640;
  const H = 260;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 36;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yMin = 13.5;
  const yMax = 22.8;
  const sx = (idx: number) => padL + (idx / 5) * plotW;
  const sy = (v: number) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  return (
    <ResearchChartShell
      code="3.8"
      title="Evoluzione della Potenza Metabolica nelle Partite di 6 Tornei Internazionali"
      subtitle="Nessun crollo sistematico verso le finali (Match 5–6): il profilo dipende dall'avversario e dalla struttura delle sequenze"
      controls={
        <div className="flex flex-wrap gap-1.5">
          {TOURNAMENTS_MP.map((t) => {
            const active = selected === null || selected === t.name;
            return (
              <button
                key={t.name}
                type="button"
                onClick={() =>
                  setSelected((prev) => (prev === t.name ? null : t.name))
                }
                className={`inline-flex items-center gap-1.5 rounded-md border px-2 py-0.5 font-mono text-[10.5px] font-semibold transition-all ${
                  active
                    ? "border-slate-300 bg-white text-slate-800"
                    : "border-slate-200 bg-slate-100 text-slate-400"
                }`}
              >
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: active ? t.color : "#CBD5E1" }}
                />
                {t.name}
              </button>
            );
          })}
        </div>
      }
    >
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[440px]">
          {[14, 16, 18, 20, 22].map((tick) => {
            const y = sy(tick);
            return (
              <g key={tick}>
                <line
                  x1={padL}
                  y1={y}
                  x2={W - padR}
                  y2={y}
                  stroke="#E2E8F0"
                  strokeWidth="1"
                />
                <text
                  x={padL - 8}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-400 font-mono text-[9.5px]"
                >
                  {tick} W
                </text>
              </g>
            );
          })}

          {[1, 2, 3, 4, 5, 6].map((m, idx) => (
            <text
              key={m}
              x={sx(idx)}
              y={H - padB + 16}
              textAnchor="middle"
              className="fill-slate-500 font-mono text-[10px] font-semibold"
            >
              Match {m}
            </text>
          ))}

          {TOURNAMENTS_MP.map((t) => {
            const dimmed = selected !== null && selected !== t.name;
            const d = t.vals
              .map(
                (v, idx) =>
                  `${idx === 0 ? "M" : "L"} ${sx(idx).toFixed(1)} ${sy(v).toFixed(1)}`
              )
              .join(" ");
            return (
              <g key={t.name} opacity={dimmed ? 0.16 : 1}>
                <path
                  d={d}
                  fill="none"
                  stroke={t.color}
                  strokeWidth={selected === t.name ? 3 : 2.1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {t.vals.map((v, idx) => (
                  <circle
                    key={idx}
                    cx={sx(idx)}
                    cy={sy(v)}
                    r={selected === t.name ? 4 : 3}
                    fill="#FFFFFF"
                    stroke={t.color}
                    strokeWidth="2"
                  />
                ))}
              </g>
            );
          })}
        </svg>
      </div>
    </ResearchChartShell>
  );
}

"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResearchChartShell,
  SvgScatterPlot,
  generateCorrelatedPoints,
} from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 4.1 — % Accelerazioni & Decelerazioni Intense (Total vs Game Time)   */
/* -------------------------------------------------------------------------- */
export function Chart41AccDecPercentages() {
  const [view, setView] = useState<"acc" | "dec">("acc");

  const rows =
    view === "acc"
      ? [
          { label: "1° Half", total: 13, game: 29 },
          { label: "2° Half", total: 12, game: 26 },
          { label: "Match Totale", total: 13, game: 27 },
        ]
      : [
          { label: "1° Half", total: 12, game: 26 },
          { label: "2° Half", total: 12, game: 25 },
          { label: "Match Totale", total: 12, game: 26 },
        ];

  return (
    <ResearchChartShell
      code="4.1"
      title="Incidenza % di Accelerazioni e Decelerazioni Intense (Total vs Game Time)"
      subtitle="A palla in gioco circa 1/4 del tempo è occupato da accelerazioni intense (27%) e 1/4 da decelerazioni intense (26%)"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setView("acc")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              view === "acc"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Accelerazioni
          </button>
          <button
            type="button"
            onClick={() => setView("dec")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              view === "dec"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Decelerazioni
          </button>
        </div>
      }
    >
      <div className="space-y-4">
        {rows.map((r) => (
          <div
            key={`${view}-${r.label}`}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
          >
            <p className="mb-2.5 font-mono text-xs font-bold text-slate-900">
              {r.label}
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] text-slate-500">
                  Total Time
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-slate-200">
                  <motion.div
                    key={`${view}-${r.label}-tot`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(r.total / 35) * 100}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded bg-slate-600"
                  />
                </div>
                <span className="w-10 text-right font-mono text-xs font-bold text-slate-700">
                  {r.total}%
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="w-24 font-mono text-[11px] font-semibold text-[#185CFF]">
                  Game Time
                </span>
                <div className="h-4 flex-1 overflow-hidden rounded bg-blue-100">
                  <motion.div
                    key={`${view}-${r.label}-game`}
                    initial={{ width: 0 }}
                    animate={{ width: `${(r.game / 35) * 100}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded bg-[#185CFF]"
                  />
                </div>
                <span className="w-10 text-right font-mono text-xs font-bold text-[#185CFF]">
                  {r.game}%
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
/* CHART 4.2 — Secondi Accelerazioni Intense (>50% vs >75%) & % Game Time     */
/* -------------------------------------------------------------------------- */
export function Chart42SecondsAccThresholds() {
  const cards = [
    { label: "1° Half", gt50: 25, gt75: 10, gameTime: 219, pctGame: 11 },
    { label: "2° Half", gt50: 22, gt75: 8, gameTime: 223, pctGame: 10 },
    { label: "Match Totale", gt50: 47, gt75: 18, gameTime: 436, pctGame: 11 },
  ];

  return (
    <ResearchChartShell
      code="4.2"
      title="Secondi di Accelerazione Intensa (>50% vs >75% del Massimo) e Quota sul Tempo Effettivo"
      subtitle="Soglie relative alla velocità iniziale: 47 s complessivi >50% (11% del tempo effettivo), di cui 18 s oltre la fascia sub-massimale >75%"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {cards.map((c) => (
          <div
            key={c.label}
            className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-slate-700">
                {c.label}
              </span>
              <span className="rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[10px] font-bold text-[#E6FF00]">
                {c.pctGame}% Game Time
              </span>
            </div>

            <div className="mt-4 space-y-2.5">
              <div>
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-slate-600">Acc &gt; 50%</span>
                  <span className="font-bold text-[#185CFF]">{c.gt50} s</span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#185CFF]"
                    style={{ width: `${(c.gt50 / 52) * 100}%` }}
                  />
                </div>
              </div>

              <div>
                <div className="flex justify-between font-mono text-xs">
                  <span className="text-slate-600">Acc &gt; 75%</span>
                  <span className="font-bold text-[#0B1528]">{c.gt75} s</span>
                </div>
                <div className="mt-1 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#0B1528]"
                    style={{ width: `${(c.gt75 / 52) * 100}%` }}
                  />
                </div>
              </div>
            </div>

            <p className="mt-3 border-t border-slate-200 pt-2 font-mono text-[10.5px] text-slate-500">
              Su {c.gameTime} s di Tempo Effettivo
            </p>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4.3 — Scatter Collettivo >50% vs >75% (R = -0,11)                    */
/* -------------------------------------------------------------------------- */
const ptsCollectiveAcc = generateCorrelatedPoints({
  count: 96,
  xMin: 5,
  xMax: 28,
  yMin: 1,
  yMax: 21,
  slopeStartY: 11.2,
  slopeEndY: 8.8,
  spreadY: 6.5,
  seed: 4301,
});

export function Chart43CollectiveAccScatter() {
  return (
    <ResearchChartShell
      code="4.3"
      title="Relazione Collettiva tra Accelerazioni >50% e >75% del Massimo"
      subtitle="Sul dato aggregato di squadra la correlazione è assente (R = -0,11): il volume >50% non predice i picchi >75% senza isolare il singolo atleta"
    >
      <SvgScatterPlot
        points={ptsCollectiveAcc}
        xMin={4}
        xMax={29}
        yMin={1}
        yMax={21}
        xLabel="Secondi di Accelerazione > 50% (s)"
        yLabel="Secondi di Accelerazione > 75% (s)"
        rText="R = -0,11 (assente sul dato aggregato)"
        trendLine={{ x1: 5, y1: 11.2, x2: 28, y2: 8.8 }}
        accentColor="#64748B"
      />
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4.4 — Profilo Comparativo di 3 Giocatori (32 Match)                  */
/* -------------------------------------------------------------------------- */
const THREE_PLAYERS = [
  {
    name: "Player 1",
    gt50: 27,
    gt75: 10,
    ratio: "27%",
    r: "R = 0,50",
    color: "#D97706",
  },
  {
    name: "Player 2",
    gt50: 22,
    gt75: 7,
    ratio: "24%",
    r: "R = 0,30",
    color: "#E11D48",
  },
  {
    name: "Player 3",
    gt50: 23,
    gt75: 10,
    ratio: "31%",
    r: "R = 0,82",
    color: "#185CFF",
  },
];

export function Chart44ThreePlayersProfile() {
  return (
    <ResearchChartShell
      code="4.4"
      title="Profilo Accelerativo Individuale su 32 Partite (3 Giocatori a Confronto)"
      subtitle="Differenze marcate nel rapporto tra accelerazioni >50% e picchi >75%: Player 3 concentra il 31% delle accelerazioni oltre la soglia estrema"
    >
      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {THREE_PLAYERS.map((p) => (
          <div
            key={p.name}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-2 font-mono text-xs font-bold text-slate-900">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                {p.name}
              </span>
              <span className="rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#E6FF00]">
                {p.r}
              </span>
            </div>

            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="font-mono text-[9.5px] text-slate-500">&gt;50%</p>
                <p className="mt-0.5 font-mono text-base font-extrabold text-slate-900">
                  {p.gt50} s
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="font-mono text-[9.5px] text-slate-500">&gt;75%</p>
                <p className="mt-0.5 font-mono text-base font-extrabold text-[#185CFF]">
                  {p.gt75} s
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-2">
                <p className="font-mono text-[9.5px] text-slate-500">Quota</p>
                <p className="mt-0.5 font-mono text-base font-extrabold text-slate-900">
                  {p.ratio}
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
/* CHART 4.5 — Triplo Mini-Scatter Individuale (>50% vs >75%, 32 Match)       */
/* -------------------------------------------------------------------------- */
const ptsP1 = generateCorrelatedPoints({
  count: 32,
  xMin: 14,
  xMax: 38,
  yMin: 3,
  yMax: 18,
  slopeStartY: 6.5,
  slopeEndY: 13.8,
  spreadY: 4.0,
  seed: 4501,
});

const ptsP2 = generateCorrelatedPoints({
  count: 32,
  xMin: 12,
  xMax: 34,
  yMin: 2,
  yMax: 14,
  slopeStartY: 5.5,
  slopeEndY: 9.2,
  spreadY: 4.2,
  seed: 4502,
});

const ptsP3 = generateCorrelatedPoints({
  count: 32,
  xMin: 12,
  xMax: 34,
  yMin: 3,
  yMax: 18,
  slopeStartY: 5.0,
  slopeEndY: 15.6,
  spreadY: 2.0,
  seed: 4503,
});

export function Chart45TriplePlayerScatter() {
  return (
    <ResearchChartShell
      code="4.5"
      title="Correlazione Individuale >50% vs >75% sui 3 Atleti (32 Partite)"
      subtitle="Isolando il singolo giocatore emerge la correlazione positiva nascosta nel dato collettivo — fino a R = 0,82 in Player 3"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-amber-700">
            Player 1 (32 match)
          </p>
          <SvgScatterPlot
            points={ptsP1}
            xMin={10}
            xMax={40}
            yMin={0}
            yMax={20}
            xLabel="Acc > 50% (s)"
            yLabel="Acc > 75% (s)"
            rText="R = 0,50"
            trendLine={{ x1: 14, y1: 6.5, x2: 38, y2: 13.8 }}
            accentColor="#D97706"
            height={210}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-rose-700">
            Player 2 (32 match)
          </p>
          <SvgScatterPlot
            points={ptsP2}
            xMin={10}
            xMax={38}
            yMin={0}
            yMax={16}
            xLabel="Acc > 50% (s)"
            yLabel="Acc > 75% (s)"
            rText="R = 0,30"
            trendLine={{ x1: 12, y1: 5.5, x2: 34, y2: 9.2 }}
            accentColor="#E11D48"
            height={210}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-[#185CFF]">
            Player 3 (32 match)
          </p>
          <SvgScatterPlot
            points={ptsP3}
            xMin={10}
            xMax={38}
            yMin={0}
            yMax={20}
            xLabel="Acc > 50% (s)"
            yLabel="Acc > 75% (s)"
            rText="R = 0,82"
            trendLine={{ x1: 12, y1: 5.0, x2: 34, y2: 15.6 }}
            accentColor="#185CFF"
            height={210}
          />
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4.6 — Media Secondi Acc >50% nei 6 Match di Torneo                   */
/* -------------------------------------------------------------------------- */
const SIX_MATCH_AVG = [
  { match: "Match 1", sec: 24 },
  { match: "Match 2", sec: 23 },
  { match: "Match 3", sec: 25 },
  { match: "Match 4", sec: 25 },
  { match: "Match 5", sec: 25 },
  { match: "Match 6", sec: 23 },
];

export function Chart46TournamentAvgAcc() {
  return (
    <ResearchChartShell
      code="4.6"
      title="Stabilità delle Accelerazioni Intense (>50%) lungo le 6 Partite di Torneo"
      subtitle="Valore medio per partita stabile tra 23 e 25 s dal 1° al 6° incontro: la capacità accelerativa resta preservata fino alle finali"
    >
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {SIX_MATCH_AVG.map((m, idx) => (
          <motion.div
            key={m.match}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="flex flex-col items-center rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
          >
            <span className="font-mono text-[10.5px] font-semibold text-slate-500">
              {m.match}
            </span>
            <div className="my-3 flex h-24 w-full items-end justify-center">
              <div
                className="w-8 rounded-t-md bg-[#185CFF]"
                style={{ height: `${(m.sec / 30) * 100}%` }}
              />
            </div>
            <span className="font-mono text-sm font-extrabold text-slate-900">
              {m.sec} s
            </span>
          </motion.div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4.7 — Banda di Stabilità su 12 Tornei Internazionali (Match 1–6)     */
/* -------------------------------------------------------------------------- */
const TWELVE_TOURNAMENTS = [
  { name: "Lodz 2019", color: "#185CFF", vals: [25, 24, 26, 23, 27, 24] },
  { name: "Colomiers", color: "#0284C7", vals: [26, 22, 24, 27, 24, 22] },
  { name: "Universiade", color: "#0EA5E9", vals: [27, 25, 28, 24, 26, 25] },
  { name: "Mosca 2019", color: "#6366F1", vals: [21, 24, 23, 26, 24, 23] },
  { name: "Algarve 2019", color: "#10B981", vals: [24, 23, 22, 25, 22, 21] },
  { name: "Tours", color: "#8B5CF6", vals: [25, 22, 21, 24, 28, 26] },
  { name: "Exeter 2018", color: "#14B8A6", vals: [23, 25, 26, 24, 25, 22] },
  { name: "Marcoussis", color: "#E11D48", vals: [24, 26, 35, 26, 24, 23] },
  { name: "Roma Sevens", color: "#F59E0B", vals: [22, 21, 24, 23, 25, 22] },
  { name: "Mosca 2018", color: "#64748B", vals: [23, 24, 25, 22, 23, 21] },
  { name: "Exeter 2017", color: "#475569", vals: [25, 23, 24, 26, 24, 23] },
  { name: "Mosca 2017", color: "#334155", vals: [22, 20, 23, 24, 22, 21] },
];

export function Chart47TwelveTournamentsBand() {
  const [focus, setFocus] = useState<string | null>("Marcoussis");

  const W = 660;
  const H = 270;
  const padL = 48;
  const padR = 20;
  const padT = 22;
  const padB = 36;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const yMin = 17;
  const yMax = 37;
  const sx = (idx: number) => padL + (idx / 5) * plotW;
  const sy = (v: number) => padT + plotH - ((v - yMin) / (yMax - yMin)) * plotH;

  return (
    <ResearchChartShell
      code="4.7"
      title="Banda di Stabilità delle Accelerazioni >50% su 12 Tornei Internazionali"
      subtitle="Quasi tutte le curve si addensano nel corridoio 21–29 s lungo i 6 match, con picco isolato di 35 s al Match 3 di Marcoussis"
      controls={
        <div className="flex flex-wrap gap-1">
          <button
            type="button"
            onClick={() => setFocus(null)}
            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
              focus === null
                ? "border-[#185CFF] bg-[#185CFF] text-white"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            Tutti (12)
          </button>
          <button
            type="button"
            onClick={() => setFocus("Marcoussis")}
            className={`rounded-md border px-2 py-0.5 font-mono text-[10px] font-semibold ${
              focus === "Marcoussis"
                ? "border-rose-600 bg-rose-600 text-white"
                : "border-slate-200 bg-white text-slate-600"
            }`}
          >
            Picco Marcoussis (35 s)
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full min-w-[460px]">
          {/* Cluster band 21–29 s */}
          <rect
            x={padL}
            y={sy(29)}
            width={plotW}
            height={sy(21) - sy(29)}
            fill="#185CFF"
            fillOpacity="0.08"
          />
          <text
            x={W - padR - 6}
            y={sy(29) + 12}
            textAnchor="end"
            className="fill-[#185CFF] font-mono text-[9px] font-bold"
          >
            Corridoio tipico: 21–29 s
          </text>

          {[18, 22, 26, 30, 34].map((tick) => {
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
                  {tick} s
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

          {TWELVE_TOURNAMENTS.map((t) => {
            const isHighlighted = focus === null || focus === t.name;
            const d = t.vals
              .map(
                (v, idx) =>
                  `${idx === 0 ? "M" : "L"} ${sx(idx).toFixed(1)} ${sy(v).toFixed(1)}`
              )
              .join(" ");
            return (
              <g key={t.name} opacity={isHighlighted ? 0.95 : 0.22}>
                <path
                  d={d}
                  fill="none"
                  stroke={t.color}
                  strokeWidth={focus === t.name ? 2.8 : 1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                {focus === t.name &&
                  t.vals.map((v, idx) => (
                    <g key={idx}>
                      <circle
                        cx={sx(idx)}
                        cy={sy(v)}
                        r="3.5"
                        fill="#FFFFFF"
                        stroke={t.color}
                        strokeWidth="2"
                      />
                      {v === 35 && (
                        <text
                          x={sx(idx) + 8}
                          y={sy(v) + 3}
                          className="fill-rose-600 font-mono text-[10px] font-bold"
                        >
                          35 s (Marcoussis)
                        </text>
                      )}
                    </g>
                  ))}
              </g>
            );
          })}
        </svg>
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        {TWELVE_TOURNAMENTS.map((t) => (
          <button
            key={t.name}
            type="button"
            onClick={() => setFocus((prev) => (prev === t.name ? null : t.name))}
            className={`inline-flex items-center gap-1 rounded border px-2 py-0.5 font-mono text-[10px] transition-colors ${
              focus === t.name
                ? "border-slate-900 bg-slate-900 text-white"
                : "border-slate-200 bg-[#F8FAFC] text-slate-600 hover:border-slate-300"
            }`}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: t.color }}
            />
            {t.name}
          </button>
        ))}
      </div>
    </ResearchChartShell>
  );
}

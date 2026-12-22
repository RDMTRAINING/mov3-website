"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ResearchChartShell,
  SvgScatterPlot,
  generateCorrelatedPoints,
} from "./ChartPrimitives";

/* -------------------------------------------------------------------------- */
/* CHART 5.1 — Tempo (s) e Distanza (m) nelle 6 Zone di Velocità (Match)      */
/* -------------------------------------------------------------------------- */
const ZONES_MATCH = [
  { zone: "0–6 km/h", sec: 550, dist: 449, color: "bg-slate-400" },
  { zone: "6–11 km/h", sec: 169, dist: 417, color: "bg-slate-600" },
  { zone: "11–16 km/h", sec: 100, dist: 371, color: "bg-sky-500" },
  { zone: "16–20 km/h", sec: 44, dist: 224, color: "bg-[#185CFF]" },
  { zone: "20–24 km/h", sec: 20, dist: 124, color: "bg-indigo-600" },
  { zone: ">24 km/h", sec: 9, dist: 72, color: "bg-[#0B1528]" },
];

export function Chart51SpeedZonesMatch() {
  const [view, setView] = useState<"both" | "sec" | "dist">("both");

  return (
    <ResearchChartShell
      code="5.1"
      title="Tempo (s) e Distanza (m) nelle 6 Zone di Velocità — Match Intero"
      subtitle="Il peso relativo delle fasce veloci cresce drasticamente passando dal tempo trascorso ai metri percorsi"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          {(
            [
              ["both", "Confronto"],
              ["sec", "Secondi"],
              ["dist", "Metri"],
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
      <div className="space-y-3">
        {ZONES_MATCH.map((z) => (
          <div
            key={z.zone}
            className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3"
          >
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono text-xs font-bold text-slate-900">
                {z.zone}
              </span>
              <span className="font-mono text-[11px] text-slate-600">
                <strong>{z.sec} s</strong> · <strong>{z.dist} m</strong>
              </span>
            </div>

            <div className="space-y-1.5">
              {(view === "both" || view === "sec") && (
                <div className="flex items-center gap-2.5">
                  <span className="w-14 font-mono text-[10px] text-slate-500">
                    Secondi
                  </span>
                  <div className="h-3.5 flex-1 overflow-hidden rounded bg-slate-200/80">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(z.sec / 580) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55 }}
                      className="h-full rounded bg-slate-700"
                    />
                  </div>
                  <span className="w-12 text-right font-mono text-[11px] font-bold text-slate-800">
                    {z.sec} s
                  </span>
                </div>
              )}

              {(view === "both" || view === "dist") && (
                <div className="flex items-center gap-2.5">
                  <span className="w-14 font-mono text-[10px] font-semibold text-[#185CFF]">
                    Metri
                  </span>
                  <div className="h-3.5 flex-1 overflow-hidden rounded bg-blue-100/70">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${(z.dist / 480) * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55 }}
                      className="h-full rounded bg-[#185CFF]"
                    />
                  </div>
                  <span className="w-12 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                    {z.dist} m
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.2 — Confronto 1° Tempo vs 2° Tempo per Zone di Velocità            */
/* -------------------------------------------------------------------------- */
const HALVES_SPEED = [
  { zone: "0–6 km/h", s1: 269, s2: 281, m1: 223, m2: 228 },
  { zone: "6–11 km/h", s1: 86, s2: 83, m1: 210, m2: 206 },
  { zone: "11–16 km/h", s1: 52, s2: 48, m1: 189, m2: 180 },
  { zone: "16–20 km/h", s1: 24, s2: 20, m1: 115, m2: 98 },
  { zone: "20–24 km/h", s1: 11, s2: 9, m1: 64, m2: 52 },
  { zone: ">24 km/h", s1: 5, s2: 4, m1: 37, m2: 31 },
];

export function Chart52HalvesSpeedComparison() {
  const [unit, setUnit] = useState<"sec" | "dist">("sec");

  const maxVal = unit === "sec" ? 300 : 250;
  const suffix = unit === "sec" ? "s" : "m";

  return (
    <ResearchChartShell
      code="5.2"
      title="Confronto 1° Tempo vs 2° Tempo nelle 6 Zone di Velocità"
      subtitle="Profilo sovrapponibile tra le due frazioni con lieve flessione fisiologica (5%–10%) nella ripresa sulle fasce più veloci"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setUnit("sec")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              unit === "sec"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Secondi
          </button>
          <button
            type="button"
            onClick={() => setUnit("dist")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              unit === "dist"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Distanza (m)
          </button>
        </div>
      }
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
        {HALVES_SPEED.map((h) => {
          const v1 = unit === "sec" ? h.s1 : h.m1;
          const v2 = unit === "sec" ? h.s2 : h.m2;
          return (
            <div
              key={`${unit}-${h.zone}`}
              className="grid grid-cols-[88px_1fr] items-center gap-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5"
            >
              <span className="font-mono text-xs font-bold text-slate-900">
                {h.zone}
              </span>
              <div className="space-y-1.5">
                <div className="flex items-center gap-2">
                  <div className="h-3 flex-1 overflow-hidden rounded bg-blue-100/70">
                    <motion.div
                      key={`${unit}-${h.zone}-1`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(v1 / maxVal) * 100}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full rounded bg-[#185CFF]"
                    />
                  </div>
                  <span className="w-14 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                    {v1} {suffix}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200/80">
                    <motion.div
                      key={`${unit}-${h.zone}-2`}
                      initial={{ width: 0 }}
                      animate={{ width: `${(v2 / maxVal) * 100}%` }}
                      transition={{ duration: 0.45 }}
                      className="h-full rounded bg-[#0B1528]"
                    />
                  </div>
                  <span className="w-14 text-right font-mono text-[11px] font-bold text-slate-800">
                    {v2} {suffix}
                  </span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.3 — Densità per Minuto di Gioco Effettivo (>16 & >20 km/h)         */
/* -------------------------------------------------------------------------- */
export function Chart53EffectiveMinDensity() {
  const items = [
    {
      threshold: "> 16 km/h",
      meters: 59,
      seconds: 11,
      badge: "High Speed Running",
      color: "bg-[#185CFF]",
    },
    {
      threshold: "> 20 km/h",
      meters: 28,
      seconds: 4,
      badge: "Very High Speed / Sprint",
      color: "bg-[#0B1528]",
    },
  ];

  return (
    <ResearchChartShell
      code="5.3"
      title="Densità per Minuto di Gioco Effettivo sopra 16 km/h e 20 km/h"
      subtitle="Riferimenti operativi al minuto effettivo per progettare esercitazioni di campo specifiche"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {items.map((item) => (
          <div
            key={item.threshold}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
          >
            <div className="flex items-center justify-between">
              <span className="font-mono text-sm font-extrabold text-slate-900">
                {item.threshold}
              </span>
              <span className="rounded bg-white px-2 py-0.5 font-mono text-[10px] font-semibold text-slate-500 border border-slate-200">
                {item.badge}
              </span>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-mono text-[10px] uppercase text-slate-500">
                  Distanza / min
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-[#185CFF]">
                  {item.meters}{" "}
                  <span className="text-xs font-semibold text-slate-500">
                    m/min
                  </span>
                </p>
              </div>
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-mono text-[10px] uppercase text-slate-500">
                  Tempo / min
                </p>
                <p className="mt-1 font-mono text-2xl font-extrabold text-slate-900">
                  {item.seconds}{" "}
                  <span className="text-xs font-semibold text-slate-500">
                    s/min
                  </span>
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
/* CHART 5.4 — Doppio Scatter Correlazione Soglie (>16 vs >20 km/h)           */
/* -------------------------------------------------------------------------- */
const ptsSec16VsDist20 = generateCorrelatedPoints({
  count: 90,
  xMin: 3,
  xMax: 40,
  yMin: 0,
  yMax: 24,
  slopeStartY: 2.5,
  slopeEndY: 20.5,
  spreadY: 4.5,
  seed: 5401,
});

const ptsDist20VsDist16 = generateCorrelatedPoints({
  count: 90,
  xMin: 2,
  xMax: 40,
  yMin: 5,
  yMax: 93,
  slopeStartY: 16,
  slopeEndY: 82,
  spreadY: 14,
  seed: 5402,
});

export function Chart54ThresholdCorrelations() {
  return (
    <ResearchChartShell
      code="5.4"
      title="Correlazione Forte tra Soglie di Velocità >16 km/h e >20 km/h"
      subtitle="A differenza delle accelerazioni intense, le due fasce di velocità risultano fortemente correlate tra loro (R = 0,73 e R = 0,80)"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-slate-700">
            Secondi &gt;16 km/h vs Distanza &gt;20 km/h
          </p>
          <SvgScatterPlot
            points={ptsSec16VsDist20}
            xMin={0}
            xMax={42}
            yMin={0}
            yMax={24}
            xLabel="Secondi > 16 km/h (s)"
            yLabel="Distanza > 20 km/h (u.r.)"
            rText="R = 0,73 (forte)"
            trendLine={{ x1: 2, y1: 2.2, x2: 40, y2: 20.8 }}
            accentColor="#185CFF"
            height={220}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-slate-700">
            Distanza &gt;20 km/h vs Distanza &gt;16 km/h
          </p>
          <SvgScatterPlot
            points={ptsDist20VsDist16}
            xMin={0}
            xMax={42}
            yMin={5}
            yMax={93}
            xLabel="Distanza > 20 km/h (m/min)"
            yLabel="Distanza > 16 km/h (m/min)"
            rText="R = 0,80 (molto forte)"
            trendLine={{ x1: 2, y1: 16, x2: 40, y2: 83 }}
            accentColor="#0284C7"
            height={220}
          />
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.5 — Istogramma 634 Rilevazioni (>20/>16 vs >24/>16 km/h)           */
/* -------------------------------------------------------------------------- */
const HIST_20_16 = [
  { bin: "0–5%", n: 2 },
  { bin: "5–10%", n: 7 },
  { bin: "10–16%", n: 10 },
  { bin: "16–21%", n: 33 },
  { bin: "21–26%", n: 50 },
  { bin: "26–31%", n: 70 },
  { bin: "31–36%", n: 91 },
  { bin: "36–42%", n: 103 },
  { bin: "42–47%", n: 87 },
  { bin: "47–52%", n: 84 },
  { bin: "52–57%", n: 50 },
  { bin: "57–62%", n: 32 },
  { bin: "62–68%", n: 10 },
  { bin: "68–73%", n: 3 },
  { bin: "73–78%", n: 1 },
  { bin: "78–83%", n: 1 },
];

const HIST_24_16 = [
  { bin: "0–4%", n: 142 },
  { bin: "4–8%", n: 117 },
  { bin: "8–12%", n: 90 },
  { bin: "12–16%", n: 79 },
  { bin: "16–21%", n: 60 },
  { bin: "21–25%", n: 65 },
  { bin: "25–29%", n: 40 },
  { bin: "29–33%", n: 18 },
  { bin: "33–37%", n: 9 },
  { bin: "37–41%", n: 9 },
  { bin: "41–45%", n: 2 },
  { bin: "45–49%", n: 1 },
  { bin: "49–53%", n: 0 },
  { bin: "53–57%", n: 1 },
  { bin: "57–62%", n: 0 },
  { bin: "62–66%", n: 1 },
];

export function Chart55Histogram634() {
  const [tab, setTab] = useState<"20" | "24">("20");
  const data = tab === "20" ? HIST_20_16 : HIST_24_16;
  const maxN = tab === "20" ? 110 : 150;

  return (
    <ResearchChartShell
      code="5.5"
      title="Distribuzione su 634 Rilevazioni Individuali (Quote >20 e >24 km/h su >16 km/h)"
      subtitle={
        tab === "20"
          ? "Distribuzione quasi gaussiana: il 44% dei casi (281/634) ricade nella fascia centrale 31%–47%"
          : "Distribuzione asimmetrica a sinistra: le prime 3 classi (0%–12%) raccolgono il 55% dei casi (349/634)"
      }
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setTab("20")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              tab === "20"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            &gt;20 su &gt;16 km/h
          </button>
          <button
            type="button"
            onClick={() => setTab("24")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              tab === "24"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            &gt;24 su &gt;16 km/h
          </button>
        </div>
      }
    >
      <div className="overflow-x-auto">
        <div className="min-w-[540px]">
          <div className="flex h-48 items-end gap-1.5 border-b border-slate-200 pb-2">
            {data.map((d, i) => {
              const highlight =
                tab === "20" ? i >= 6 && i <= 8 : i <= 2;
              return (
                <div
                  key={`${tab}-${d.bin}`}
                  className="flex flex-1 flex-col items-center justify-end h-full"
                >
                  <span className="mb-1 font-mono text-[9px] font-bold text-slate-600">
                    {d.n > 0 ? d.n : ""}
                  </span>
                  <motion.div
                    key={`${tab}-${d.bin}-bar`}
                    initial={{ height: 0 }}
                    animate={{
                      height: `${Math.max(d.n > 0 ? 3 : 0, (d.n / maxN) * 100)}%`,
                    }}
                    transition={{ duration: 0.4, delay: i * 0.015 }}
                    className={`w-full rounded-t ${
                      highlight ? "bg-[#185CFF]" : "bg-slate-400/80"
                    }`}
                  />
                </div>
              );
            })}
          </div>
          <div className="mt-1.5 flex gap-1.5">
            {data.map((d) => (
              <span
                key={d.bin}
                className="flex-1 text-center font-mono text-[8px] text-slate-500"
              >
                {d.bin}
              </span>
            ))}
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.6 & 5.7 — 12 Giocatori (≥25 tempi): Scatter R=0,70 + Barre         */
/* -------------------------------------------------------------------------- */
const TWELVE_PLAYERS_SPEED = [
  { id: "Player 1", gt20: 36, gt24: 11 },
  { id: "Player 2", gt20: 40, gt24: 12 },
  { id: "Player 3", gt20: 43, gt24: 18 },
  { id: "Player 4", gt20: 46, gt24: 17 },
  { id: "Player 5", gt20: 42, gt24: 15 },
  { id: "Player 6", gt20: 41, gt24: 9 },
  { id: "Player 7", gt20: 39, gt24: 13 },
  { id: "Player 8", gt20: 35, gt24: 9 },
  { id: "Player 9", gt20: 40, gt24: 12 },
  { id: "Player 10", gt20: 38, gt24: 11 },
  { id: "Player 11", gt20: 40, gt24: 9 },
  { id: "Player 12", gt20: 39, gt24: 11 },
];

export function Chart56PlayersSpeedScatter() {
  return (
    <ResearchChartShell
      code="5.6"
      title="Correlazione Individuale su 12 Giocatori (% >20 km/h vs % >24 km/h su >16 km/h)"
      subtitle="R = 0,70 su atleti con ≥25 tempi registrati: la soglia dei 20 km/h predice con efficacia l'esposizione alle altissime velocità (>24 km/h)"
    >
      <SvgScatterPlot
        points={TWELVE_PLAYERS_SPEED.map((p) => ({ x: p.gt20, y: p.gt24 }))}
        xMin={34}
        xMax={48}
        yMin={7}
        yMax={20}
        xLabel="% Tempo >20 km/h (sul tempo >16 km/h)"
        yLabel="% Tempo >24 km/h (sul tempo >16 km/h)"
        rText="R = 0,70 (correlazione diretta forte)"
        trendLine={{ x1: 35, y1: 8.6, x2: 46.5, y2: 17.6 }}
        accentColor="#185CFF"
      />
    </ResearchChartShell>
  );
}

export function Chart57PlayersSpeedBars() {
  return (
    <ResearchChartShell
      code="5.7"
      title="Profilo Individuale dei 12 Giocatori: Quote >20 km/h e >24 km/h (su >16 km/h)"
      subtitle="Confronto diretto delle firme individuali di alta velocità tra i 12 titolari monitorati"
    >
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        {TWELVE_PLAYERS_SPEED.map((p) => (
          <div
            key={p.id}
            className="rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5"
          >
            <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
              <span className="font-bold text-slate-900">{p.id}</span>
              <span className="text-slate-600">
                <strong className="text-[#185CFF]">{p.gt20}%</strong> ·{" "}
                <strong className="text-slate-900">{p.gt24}%</strong>
              </span>
            </div>
            <div className="space-y-1">
              <div className="h-2 w-full overflow-hidden rounded-full bg-blue-100">
                <div
                  className="h-full rounded-full bg-[#185CFF]"
                  style={{ width: `${(p.gt20 / 50) * 100}%` }}
                />
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-slate-200">
                <div
                  className="h-full rounded-full bg-[#0B1528]"
                  style={{ width: `${(p.gt24 / 50) * 100}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-3 flex flex-wrap gap-4 text-[11px] text-slate-500">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" /> % &gt;20 km/h
          su &gt;16 km/h
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-[#0B1528]" /> % &gt;24 km/h
          su &gt;16 km/h
        </span>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.8 — Distanza Totale vs Metri sopra Soglia (>16, >20, >24 km/h)     */
/* -------------------------------------------------------------------------- */
const ptsTotVs16 = generateCorrelatedPoints({
  count: 70,
  xMin: 1200,
  xMax: 2150,
  yMin: 150,
  yMax: 650,
  slopeStartY: 260,
  slopeEndY: 540,
  spreadY: 110,
  seed: 5801,
});
const ptsTotVs20 = generateCorrelatedPoints({
  count: 70,
  xMin: 1200,
  xMax: 2150,
  yMin: 40,
  yMax: 360,
  slopeStartY: 120,
  slopeEndY: 265,
  spreadY: 105,
  seed: 5802,
});
const ptsTotVs24 = generateCorrelatedPoints({
  count: 70,
  xMin: 1200,
  xMax: 2150,
  yMin: 0,
  yMax: 200,
  slopeStartY: 42,
  slopeEndY: 105,
  spreadY: 80,
  seed: 5803,
});

export function Chart58TotalDistVsSpeedThresholds() {
  return (
    <ResearchChartShell
      code="5.8"
      title="Correlazione tra Distanza Totale e Metri ad Alta Velocità (>16, >20, >24 km/h)"
      subtitle="All'aumentare della soglia la correlazione col volume totale decade progressivamente: da R = 0,62 a R = 0,47 fino a R = 0,30"
    >
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-[#185CFF]">
            Distanza Totale vs &gt;16 km/h
          </p>
          <SvgScatterPlot
            points={ptsTotVs16}
            xMin={1150}
            xMax={2200}
            yMin={150}
            yMax={650}
            xLabel="Distanza Totale (m)"
            yLabel="Metri >16 km/h"
            rText="R = 0,62"
            trendLine={{ x1: 1200, y1: 260, x2: 2150, y2: 540 }}
            accentColor="#185CFF"
            height={205}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-sky-700">
            Distanza Totale vs &gt;20 km/h
          </p>
          <SvgScatterPlot
            points={ptsTotVs20}
            xMin={1150}
            xMax={2200}
            yMin={40}
            yMax={360}
            xLabel="Distanza Totale (m)"
            yLabel="Metri >20 km/h"
            rText="R = 0,47"
            trendLine={{ x1: 1200, y1: 120, x2: 2150, y2: 265 }}
            accentColor="#0284C7"
            height={205}
          />
        </div>
        <div>
          <p className="mb-1.5 font-mono text-[11px] font-bold text-slate-700">
            Distanza Totale vs &gt;24 km/h
          </p>
          <SvgScatterPlot
            points={ptsTotVs24}
            xMin={1150}
            xMax={2200}
            yMin={0}
            yMax={200}
            xLabel="Distanza Totale (m)"
            yLabel="Metri >24 km/h"
            rText="R = 0,30"
            trendLine={{ x1: 1200, y1: 42, x2: 2150, y2: 105 }}
            accentColor="#0B1528"
            height={205}
          />
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.9 — % Distanza nelle Fasce Veloci (Media & Forwards vs Backs)      */
/* -------------------------------------------------------------------------- */
export function Chart59SpeedPercentRoles() {
  const [mode, setMode] = useState<"roles" | "avg">("roles");

  const bands = [
    { label: "16–20 km/h", avg: 13, fwd: 13, bck: 14 },
    { label: "20–24 km/h", avg: 7, fwd: 7, bck: 8 },
    { label: "> 24 km/h", avg: 4, fwd: 3, bck: 5 },
  ];

  return (
    <ResearchChartShell
      code="5.9"
      title="Quota % della Distanza Totale nelle Fasce Veloci (Media e Forwards vs Backs)"
      subtitle="Le tre fasce veloci coprono in media il 24% della distanza totale (13% + 7% + 4%), con vantaggio Backs soprattutto oltre i 24 km/h (5% vs 3%)"
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 font-mono text-[11px]">
          <button
            type="button"
            onClick={() => setMode("roles")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              mode === "roles"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Forwards vs Backs
          </button>
          <button
            type="button"
            onClick={() => setMode("avg")}
            className={`rounded-md px-2.5 py-1 font-semibold transition-colors ${
              mode === "avg"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:text-slate-900"
            }`}
          >
            Media Gara
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {bands.map((b) => (
          <div
            key={b.label}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-xs font-bold text-slate-900">
              {b.label}
            </p>
            {mode === "avg" ? (
              <div className="mt-3">
                <p className="font-mono text-3xl font-extrabold text-[#185CFF]">
                  {b.avg}%
                </p>
                <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                  <div
                    className="h-full rounded-full bg-[#185CFF]"
                    style={{ width: `${(b.avg / 18) * 100}%` }}
                  />
                </div>
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                <div>
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-slate-600">Forwards</span>
                    <span className="font-bold text-slate-900">{b.fwd}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full bg-[#0B1528]"
                      style={{ width: `${(b.fwd / 18) * 100}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between font-mono text-xs">
                    <span className="text-[#185CFF]">Backs</span>
                    <span className="font-bold text-[#185CFF]">{b.bck}%</span>
                  </div>
                  <div className="mt-1 h-2 w-full overflow-hidden rounded-full bg-blue-100">
                    <div
                      className="h-full rounded-full bg-[#185CFF]"
                      style={{ width: `${(b.bck / 18) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.10 — Dispersione delle Rilevazioni per Fascia (16–20, 20–24, >24)  */
/* -------------------------------------------------------------------------- */
function genStrip(count: number, min: number, max: number, mode: number, seed: number, zeroRate = 0) {
  let s = seed;
  const rand = () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < count; i++) {
    const jitter = (rand() - 0.5) * 0.7;
    if (rand() < zeroRate) {
      out.push({ x: 0, y: jitter });
    } else {
      const u = (rand() + rand()) / 2;
      const val =
        u < 0.5
          ? min + (u / 0.5) * (mode - min)
          : mode + ((u - 0.5) / 0.5) * (max - mode);
      out.push({ x: Number(val.toFixed(1)), y: jitter });
    }
  }
  return out;
}

const strip16 = genStrip(80, 6, 23, 13, 5101, 0);
const strip20 = genStrip(80, 1, 22, 7, 5102, 0.04);
const strip24 = genStrip(80, 0.5, 24, 3.5, 5103, 0.24);

export function Chart510SpeedDispersion() {
  const bands = [
    {
      label: "16–20 km/h",
      avg: 13,
      note: "Compatta attorno a media/moda 13% (range 6%–23%)",
      pts: strip16,
      color: "#185CFF",
    },
    {
      label: "20–24 km/h",
      avg: 7,
      note: "Distribuzione più eterogenea (1%–22%)",
      pts: strip20,
      color: "#0284C7",
    },
    {
      label: "> 24 km/h",
      avg: 4,
      note: "Media 4% poco rappresentativa: molti 0% e picchi 20%–24%",
      pts: strip24,
      color: "#0B1528",
    },
  ];

  return (
    <ResearchChartShell
      code="5.10"
      title="Dispersione delle Rilevazioni (% sulla Distanza Totale) nelle 3 Fasce Veloci"
      subtitle="Al crescere della velocità cresce l'eterogeneità tra match: oltre i 24 km/h la sola media (4%) non descrive i singoli eventi"
    >
      <div className="space-y-4">
        {bands.map((b) => (
          <div
            key={b.label}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
          >
            <div className="mb-1.5 flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-xs font-bold text-slate-900">
                {b.label} · Media {b.avg}%
              </span>
              <span className="text-[11px] text-slate-500">{b.note}</span>
            </div>
            <svg viewBox="0 0 520 52" className="h-12 w-full">
              {[0, 5, 10, 15, 20, 25].map((t) => {
                const x = 16 + (t / 25) * 488;
                return (
                  <g key={t}>
                    <line
                      x1={x}
                      y1={6}
                      x2={x}
                      y2={36}
                      stroke="#E2E8F0"
                      strokeWidth="1"
                    />
                    <text
                      x={x}
                      y={49}
                      textAnchor="middle"
                      className="fill-slate-400 font-mono text-[8.5px]"
                    >
                      {t}%
                    </text>
                  </g>
                );
              })}
              {/* Mean marker */}
              <line
                x1={16 + (b.avg / 25) * 488}
                y1={4}
                x2={16 + (b.avg / 25) * 488}
                y2={38}
                stroke="#E11D48"
                strokeWidth="2"
                strokeDasharray="3 2"
              />
              {b.pts.map((p, idx) => (
                <circle
                  key={idx}
                  cx={16 + (p.x / 25) * 488}
                  cy={21 + p.y * 18}
                  r="2.6"
                  fill={b.color}
                  fillOpacity="0.55"
                />
              ))}
            </svg>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.11 — Matrice delle 6 Correlazioni d'Intensità                      */
/* -------------------------------------------------------------------------- */
export function Chart511IntensityMatrix() {
  const groups = [
    {
      title: "Accelerazioni Intense vs Velocità",
      rows: [
        { pair: "Acc >50% vs Sec >16 km/h", r: 0.62, label: "R = 0,62", level: "Forte" },
        { pair: "Acc >75% vs Sec >16 km/h", r: 0.19, label: "R = 0,19", level: "Debole" },
        { pair: "Acc >75% vs Sec >24 km/h", r: 0.35, label: "R = 0,35", level: "Bassa" },
      ],
    },
    {
      title: "Potenza Metabolica (>20 W) vs Velocità",
      rows: [
        { pair: "Sec >20 W vs Sec >16 km/h", r: 0.73, label: "R = 0,73", level: "Forte" },
        { pair: "Sec >20 W vs Sec >20 km/h", r: 0.53, label: "R = 0,53", level: "Moderata" },
        { pair: "Sec >20 W vs Sec >24 km/h", r: 0.35, label: "R = 0,35", level: "Bassa" },
      ],
    },
  ];

  return (
    <ResearchChartShell
      code="5.11"
      title='Matrice delle 6 Correlazioni d&apos;Intensità: "Che cos&apos;è uno Sprint nel Sevens?"'
      subtitle="Al salire delle soglie, grandi accelerazioni brevi e picchi di velocità si separano in due forme distinte di impegno neuromuscolare"
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {groups.map((g) => (
          <div
            key={g.title}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="mb-3 font-mono text-xs font-bold uppercase tracking-wider text-[#185CFF]">
              {g.title}
            </p>
            <div className="space-y-3">
              {g.rows.map((row) => (
                <div key={row.pair} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-800">
                      {row.pair}
                    </span>
                    <span className="rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[10.5px] font-bold text-[#E6FF00]">
                      {row.label}
                    </span>
                  </div>
                  <div className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${row.r * 100}%` }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.55 }}
                      className={`h-full rounded-full ${
                        row.r >= 0.6
                          ? "bg-[#185CFF]"
                          : row.r >= 0.45
                          ? "bg-sky-500"
                          : "bg-slate-500"
                      }`}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 5.12 — Distribuzione dei Picchi di Velocità (1° Half vs 2° Half)     */
/* -------------------------------------------------------------------------- */
const PEAK_SPEED_BANDS = [
  { band: "20–24 km/h", h1: 8, h2: 15 },
  { band: "24–28 km/h", h1: 44, h2: 40 },
  { band: "28–30 km/h", h1: 21, h2: 19 },
  { band: "30–32 km/h", h1: 16, h2: 16 },
  { band: "32–34 km/h", h1: 9, h2: 7 },
  { band: "> 34 km/h", h1: 2, h2: 3 },
];

export function Chart512PeakSpeedDistribution() {
  return (
    <ResearchChartShell
      code="5.12"
      title="Distribuzione dei Picchi di Velocità Massima in Partita (1° Half vs 2° Half)"
      subtitle="Nelle fasce estreme (>30 km/h) la capacità di raggiungere i massimi picchi rimane pressoché intatta anche nel 2° tempo"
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
        {PEAK_SPEED_BANDS.map((p) => (
          <div
            key={p.band}
            className="grid grid-cols-[90px_1fr] items-center gap-3 rounded-lg border border-slate-100 bg-[#F8FAFC] p-2.5"
          >
            <span className="font-mono text-xs font-bold text-slate-900">
              {p.band}
            </span>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded bg-blue-100">
                  <div
                    className="h-full rounded bg-[#185CFF]"
                    style={{ width: `${(p.h1 / 48) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] font-bold text-[#185CFF]">
                  {p.h1}%
                </span>
              </div>
              <div className="flex items-center gap-2">
                <div className="h-3 flex-1 overflow-hidden rounded bg-slate-200">
                  <div
                    className="h-full rounded bg-[#0B1528]"
                    style={{ width: `${(p.h2 / 48) * 100}%` }}
                  />
                </div>
                <span className="w-10 text-right font-mono text-[11px] font-bold text-slate-800">
                  {p.h2}%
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
/* CHART 5.13 — Frequenza di Accadimento e Durata Media >28 e >30 km/h        */
/* -------------------------------------------------------------------------- */
export function Chart513ExtremeSpeedExposure() {
  const rows = [
    {
      threshold: "> 28 km/h",
      freq: 47,
      duration: "4,6 s",
      note: "Raggiunta quasi in metà delle rilevazioni di gara",
    },
    {
      threshold: "> 30 km/h",
      freq: 27,
      duration: "3,4 s",
      note: "Evento più raro ma decisivo per mete e break difensivi",
    },
  ];

  return (
    <ResearchChartShell
      code="5.13"
      title="Frequenza di Accadimento e Durata Media sopra >28 km/h e >30 km/h"
      subtitle="Quando superate, le velocità estreme durano mediamente 3,4–4,6 s: basso peso energetico totale, altissimo impatto tattico"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {rows.map((r) => (
          <div
            key={r.threshold}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5"
          >
            <p className="font-mono text-sm font-extrabold text-slate-900">
              Soglia {r.threshold}
            </p>
            <div className="mt-3 flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[10px] uppercase text-slate-500">
                  Frequenza
                </p>
                <p className="font-mono text-3xl font-extrabold text-[#185CFF]">
                  {r.freq}%
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono text-[10px] uppercase text-slate-500">
                  Durata media evento
                </p>
                <p className="font-mono text-3xl font-extrabold text-slate-900">
                  {r.duration}
                </p>
              </div>
            </div>
            <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-slate-200">
              <div
                className="h-full rounded-full bg-[#185CFF]"
                style={{ width: `${r.freq}%` }}
              />
            </div>
            <p className="mt-2.5 text-xs text-slate-600">{r.note}</p>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

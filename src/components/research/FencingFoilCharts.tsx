"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG =
  "Fioretto Élite · 41 Assalti · sEMG 6 Canali + Pedana + GPS (2019)";
const SOURCE_CAPTION =
  "Fonte dati: Di Maio, Colli, Lucarini, Giella, Polino, Rubini, Di Costanzo (2019) — Frascati Scherma / RDM";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Assalto Reale 6 Canali sEMG & Calibrazione GPS–sEMG (R²=0,994)   */
/* -------------------------------------------------------------------------- */
type EmgView = "total" | "internal";

const BOUT_MUSCLES = [
  { muscle: "Quadricipite (Q)", postAu: 115, antAu: 103, postTot: 28.8, antTot: 25.8, postInt: 53.2, antInt: 56.3 },
  { muscle: "Ischiocrurali (H)", postAu: 51, antAu: 42, postTot: 12.8, antTot: 10.5, postInt: 23.6, antInt: 23.0 },
  { muscle: "Gluteo (G)", postAu: 50, antAu: 38, postTot: 12.5, antTot: 9.5, postInt: 23.1, antInt: 20.8 },
];

export function Chart1BoutEmgAndCalibration() {
  const [view, setView] = useState<EmgView>("internal");

  const calPts = [
    { x: 1, s1: 2.1, s2: 3.1 },
    { x: 2, s1: 3.5, s2: 4.1 },
    { x: 3, s1: 4.9, s2: 5.0 },
    { x: 4, s1: 6.3, s2: 6.1 },
  ];

  const getX = (step: number) => 52 + ((step - 1) / 3) * 280;
  const getY = (val: number) => 172 - ((val - 1.5) / 5.5) * 140;

  return (
    <ResearchChartShell
      code="1"
      title="Assalto Reale (41 Azioni · 399 AU) & Curve di Calibrazione GPS–sEMG"
      subtitle="A sinistra: prevalenza Arto Posteriore (Dx, 54,1%) vs Anteriore (Sx, 45,9%) con speculare dominanza dei Quadricipiti (53–56%). A destra: calibrazione lineare sui 30 m (R² = 0,9938 e 0,9776)."
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setView("internal")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              view === "internal"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            % Interna all&apos;Arto
          </button>
          <button
            type="button"
            onClick={() => setView("total")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              view === "total"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            % sul Totale (399 AU)
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Bilateral Muscle Breakdown */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-7">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-700">
              Guardia Mancina · Posteriore (Dx 54,1%) vs Anteriore (Sx 45,9%)
            </span>
          </div>

          <div className="space-y-3.5">
            {BOUT_MUSCLES.map((m) => {
              const pVal = view === "internal" ? m.postInt : m.postTot;
              const aVal = view === "internal" ? m.antInt : m.antTot;
              const maxScale = view === "internal" ? 65 : 35;
              return (
                <div
                  key={m.muscle}
                  className="rounded-lg border border-slate-200 bg-white p-3"
                >
                  <p className="text-xs font-bold text-slate-900">{m.muscle}</p>
                  <div className="mt-2 space-y-2">
                    <div>
                      <div className="flex justify-between font-mono text-[10.5px]">
                        <span className="text-[#185CFF] font-semibold">
                          Arto Posteriore (Dx · {m.postAu} AU)
                        </span>
                        <span className="font-bold text-[#185CFF]">
                          {pVal.toFixed(1).replace(".", ",")}%
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
                        <motion.div
                          key={`${view}-p-${m.muscle}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${(pVal / maxScale) * 100}%` }}
                          transition={{ duration: 0.4 }}
                          className="h-full rounded-full bg-[#185CFF]"
                        />
                      </div>
                    </div>
                    <div>
                      <div className="flex justify-between font-mono text-[10.5px]">
                        <span className="text-emerald-700 font-semibold">
                          Arto Anteriore (Sx · {m.antAu} AU)
                        </span>
                        <span className="font-bold text-emerald-700">
                          {aVal.toFixed(1).replace(".", ",")}%
                        </span>
                      </div>
                      <div className="mt-1 h-2 w-full rounded-full bg-slate-100">
                        <motion.div
                          key={`${view}-a-${m.muscle}`}
                          initial={{ width: 0 }}
                          animate={{ width: `${(aVal / maxScale) * 100}%` }}
                          transition={{ duration: 0.4, delay: 0.05 }}
                          className="h-full rounded-full bg-emerald-600"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: GPS-sEMG Linear Calibration */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white lg:col-span-5">
          <div>
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
              Calibrazione Individuale 30 m (GPS × sEMG)
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Traduzione lineare del segnale mioelettrico in Potenza Muscolare
              Equivalente (W/kg) sui 4 step di velocità:
            </p>
          </div>

          <svg viewBox="0 0 360 195" className="my-3 w-full">
            {[2, 4, 6].map((v) => (
              <g key={v}>
                <line
                  x1="44"
                  y1={getY(v)}
                  x2="340"
                  y2={getY(v)}
                  stroke="#1E293B"
                  strokeDasharray="3 3"
                />
                <text
                  x="38"
                  y={getY(v) + 3}
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {v}
                </text>
              </g>
            ))}

            {/* Regression 1: R² = 0.9938 */}
            <polyline
              fill="none"
              stroke="#38BDF8"
              strokeWidth="2.5"
              points={calPts
                .map((p) => `${getX(p.x).toFixed(1)},${getY(p.s1).toFixed(1)}`)
                .join(" ")}
            />
            {/* Regression 2: R² = 0.9776 */}
            <polyline
              fill="none"
              stroke="#E6FF00"
              strokeWidth="2.2"
              strokeDasharray="4 3"
              points={calPts
                .map((p) => `${getX(p.x).toFixed(1)},${getY(p.s2).toFixed(1)}`)
                .join(" ")}
            />

            {calPts.map((p) => (
              <g key={p.x}>
                <circle cx={getX(p.x)} cy={getY(p.s1)} r="4" fill="#38BDF8" />
                <circle cx={getX(p.x)} cy={getY(p.s2)} r="3.5" fill="#E6FF00" />
                <text
                  x={getX(p.x)}
                  y="188"
                  textAnchor="middle"
                  fill="#CBD5E1"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  Step V{p.x}
                </text>
              </g>
            ))}
          </svg>

          <div className="space-y-1 font-mono text-[10px]">
            <p className="text-sky-300">
              ● y = 0,0695x − 1,2318 · <strong>R² = 0,9938</strong>
            </p>
            <p className="text-[#E6FF00]">
              ● y = 0,0396x + 1,8176 · <strong>R² = 0,9776</strong>
            </p>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Anatomia Comparata dell'Affondo (Assalto vs Secco vs Elastico)   */
/* -------------------------------------------------------------------------- */
type LungeCond = "bout" | "dry" | "band";

const LUNGE_DATA: Record<
  LungeCond,
  {
    label: string;
    mlGesto: string;
    power: string;
    vmax: string;
    postPct: number;
    antPct: number;
    post: { q: number; h: number; g: number };
    ant: { q: number; h: number; g: number };
    insight: string;
  }
> = {
  bout: {
    label: "Affondo in Assalto Reale",
    mlGesto: "529 AU (Σ 6 ch: 519)",
    power: "29,7 W/kg",
    vmax: "Gara reale",
    postPct: 51.3,
    antPct: 48.7,
    post: { q: 147, h: 68, g: 51 },
    ant: { q: 124, h: 61, g: 68 },
    insight:
      "Ripartizione quasi simmetrica (51,3% Post. / 48,7% Ant.): l'incertezza cognitiva dell'avversario impone elevata attivazione eccentrico-reattiva dell'arto anteriore per eventuale ritorno immediato in guardia.",
  },
  dry: {
    label: "Affondo a Secco (Senza Avversario)",
    mlGesto: "492 AU (Σ 6 ch: 582)",
    power: "27,7 W/kg",
    vmax: "1,41 m/s",
    postPct: 63.9,
    antPct: 36.1,
    post: { q: 188, h: 72, g: 112 },
    ant: { q: 116, h: 38, g: 56 },
    insight:
      "Senza incertezza cognitiva il SNC sa a priori che il gesto termina all'atterraggio: il carico sull'arto anteriore crolla al 36,1% e si concentra sul posteriore (63,9%).",
  },
  band: {
    label: "Affondo con Elastico in Trazione Anteriore",
    mlGesto: "504 AU (+2,4% vs secco)",
    power: "28,4 W/kg",
    vmax: "1,69 m/s (+19,9%!)",
    postPct: 58.4,
    antPct: 41.6,
    post: { q: 133, h: 80, g: 130 },
    ant: { q: 134, h: 55, g: 55 },
    insight:
      "Paradosso Vmax (+19,9%) vs Muscle Load (+2,4%): l'extra-velocità viene dal ritorno elastico, scaricando il Quadricipite Posteriore (133 AU, 38,8%) e creando una pre-attivazione artefatta sul Quadricipite Anteriore (134 AU).",
  },
};

export function Chart2LungeComparison() {
  const [cond, setCond] = useState<LungeCond>("bout");
  const cur = LUNGE_DATA[cond];

  const channels = [
    { label: "Q Post. (Dx)", val: cur.post.q, side: "post" },
    { label: "H Post. (Dx)", val: cur.post.h, side: "post" },
    { label: "G Post. (Dx)", val: cur.post.g, side: "post" },
    { label: "Q Ant. (Sx)", val: cur.ant.q, side: "ant" },
    { label: "H Ant. (Sx)", val: cur.ant.h, side: "ant" },
    { label: "G Ant. (Sx)", val: cur.ant.g, side: "ant" },
  ];

  return (
    <ResearchChartShell
      code="2"
      title="Anatomia Comparata dell'Affondo: In Assalto vs A Secco vs Con Elastico"
      subtitle="Seleziona la condizione per osservare il crollo dell'arto anteriore a secco (48,7% → 36,1%) e il paradosso elastico (+19,9% Vmax con solo +2,4% di lavoro muscolare)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          {(
            [
              { id: "bout", label: "In Assalto" },
              { id: "dry", label: "A Secco" },
              { id: "band", label: "Con Elastico" },
            ] as { id: LungeCond; label: string }[]
          ).map((b) => (
            <button
              key={b.id}
              type="button"
              onClick={() => setCond(b.id)}
              className={`rounded-md px-2.5 py-1 transition-colors ${
                cond === b.id
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {b.label}
            </button>
          ))}
        </div>
      }
    >
      <div className="space-y-4">
        {/* Top KPIs + Balance Bar */}
        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-sm font-extrabold text-white">{cur.label}</h5>
            <div className="flex flex-wrap gap-2 font-mono text-[10.5px]">
              <span className="rounded bg-slate-800 px-2 py-0.5 text-sky-300">
                ML: {cur.mlGesto}
              </span>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-emerald-300">
                {cur.power}
              </span>
              <span className="rounded bg-slate-800 px-2 py-0.5 text-[#E6FF00]">
                Vmax: {cur.vmax}
              </span>
            </div>
          </div>

          <div className="mt-3 flex h-7 w-full overflow-hidden rounded-lg bg-slate-800 font-mono text-[11px] font-bold">
            <motion.div
              key={`post-${cond}`}
              initial={{ width: 0 }}
              animate={{ width: `${cur.postPct}%` }}
              transition={{ duration: 0.45 }}
              className="flex items-center justify-center bg-[#185CFF] text-white"
            >
              Posteriore (Dx) {cur.postPct.toFixed(1).replace(".", ",")}%
            </motion.div>
            <motion.div
              key={`ant-${cond}`}
              initial={{ width: 0 }}
              animate={{ width: `${cur.antPct}%` }}
              transition={{ duration: 0.45 }}
              className="flex items-center justify-center bg-emerald-500 text-slate-950"
            >
              Anteriore (Sx) {cur.antPct.toFixed(1).replace(".", ",")}%
            </motion.div>
          </div>
        </div>

        {/* 6 Channels Bars */}
        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
          {channels.map((ch) => (
            <div
              key={ch.label}
              className="rounded-lg border border-slate-200 bg-slate-50/70 p-3"
            >
              <div className="flex justify-between text-xs">
                <span className="font-bold text-slate-800">{ch.label}</span>
                <span className="font-mono font-extrabold text-slate-900">
                  {ch.val} AU
                </span>
              </div>
              <div className="mt-2 h-2 w-full rounded-full bg-slate-200">
                <motion.div
                  key={`${cond}-${ch.label}`}
                  initial={{ width: 0 }}
                  animate={{ width: `${Math.min(100, (ch.val / 200) * 100)}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-full"
                  style={{
                    backgroundColor: ch.side === "post" ? "#185CFF" : "#059669",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <p className="rounded-xl border border-blue-200 bg-blue-50/50 px-4 py-3 text-xs leading-relaxed text-slate-700">
          <strong className="text-[#185CFF]">Lettura neuromuscolare: </strong>
          {cur.insight}
        </p>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Inversione Coordinativa nell'Arretramento                        */
/* -------------------------------------------------------------------------- */
const RETREAT_CONDITIONS = [
  {
    name: "Arretramento in Assalto Reale",
    ml: "496 AU",
    power: "27,8 W/kg",
    vmax: "Passi ultra-brevi reattivi",
    postPct: 52.3,
    antPct: 47.7,
    detail: "Post: Q 152 (58,7%), H 61, G 46 · Ant: Q 113, H 62, G 61 — frenata eccentrica posteriore per inversione istantanea.",
    highlight: true,
  },
  {
    name: "Arretramento a Secco (+19,2% ML)",
    ml: "591 AU",
    power: "33,5 W/kg",
    vmax: "1,39 m/s",
    postPct: 42.6,
    antPct: 57.4,
    detail: "Inversione netta sull'Arto Anteriore (57,4%: Q 182, H 86, G 54): passo lungo di spinta che allena una coordinazione diversa dalla gara.",
    highlight: false,
  },
  {
    name: "Arretramento con Elastico (+27,0% ML)",
    ml: "630 AU",
    power: "35,8 W/kg",
    vmax: "1,26 m/s (−9,4%)",
    postPct: 43.5,
    antPct: 56.5,
    detail: "L'assenza di fase di volo fa perdere tensione all'elastico subito dopo l'avvio: velocità inferiore e alterazione coordinativa non corretta.",
    highlight: false,
  },
];

export function Chart3RetreatInversion() {
  return (
    <ResearchChartShell
      code="3"
      title="L'Inversione Coordinativa nell'Arretramento: Quando +27% di Carico Allena il Pattern Sbagliato"
      subtitle="In pedana prevale la frenata reattiva dell'Arto Posteriore (52,3%); a secco e con elastico la falcata si allunga e ribalta la dominanza sull'Arto Anteriore (57,4%)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-3.5">
        {RETREAT_CONDITIONS.map((c) => (
          <div
            key={c.name}
            className={`rounded-xl border p-4 ${
              c.highlight
                ? "border-[#185CFF] bg-blue-50/40"
                : "border-slate-200 bg-slate-50/60"
            }`}
          >
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <p className="text-xs font-extrabold text-slate-900 sm:text-sm">
                {c.name}
              </p>
              <div className="flex flex-wrap gap-2 font-mono text-[10.5px]">
                <span className="rounded bg-white px-2 py-0.5 font-bold text-slate-800 border border-slate-200">
                  {c.ml} · {c.power}
                </span>
                <span className="rounded bg-white px-2 py-0.5 text-slate-600 border border-slate-200">
                  {c.vmax}
                </span>
              </div>
            </div>

            <div className="mt-3 flex h-6 w-full overflow-hidden rounded-lg bg-slate-200 font-mono text-[10.5px] font-bold">
              <div
                className="flex items-center justify-center bg-[#185CFF] text-white"
                style={{ width: `${c.postPct}%` }}
              >
                Post. (Dx) {c.postPct.toFixed(1).replace(".", ",")}%
              </div>
              <div
                className="flex items-center justify-center bg-rose-500 text-white"
                style={{ width: `${c.antPct}%` }}
              >
                Ant. (Sx) {c.antPct.toFixed(1).replace(".", ",")}%
              </div>
            </div>

            <p className="mt-2 text-[11.5px] leading-relaxed text-slate-600">
              {c.detail}
            </p>
          </div>
        ))}
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Timing sEMG (Affondo vs CMJ Orizzontale) & 4 Regole S&C          */
/* -------------------------------------------------------------------------- */
const SC_RULES = [
  {
    id: "r1",
    short: "1. Stimoli Decisionali",
    title: "Inserire Incertezza Percettivo-Decisionale nei Lavori Atletici",
    desc: "Integrare stimoli visivi (luce, bersaglio, opposizione) che impongano scelta tra arresto, affondo o rimbalzo difensivo per preservare il 48,7% di attivazione reattiva dell'arto anteriore.",
  },
  {
    id: "r2",
    short: "2. Limiti Elastici",
    title: "Evitare Trazioni Elastiche che Alterano la Pre-Attivazione",
    desc: "L'elastico in trazione anteriore aumenta la Vmax (+19,9%) scaricando il quadricipite propulsivo (38,8%) e creando pre-attivazione posturale artefatta sull'arto anteriore.",
  },
  {
    id: "r3",
    short: "3. Eccentrica Quadricipiti",
    title: "Allenare Selettivamente l'Eccentrica dei Quadricipiti",
    desc: "I quadricipiti assorbono il 53%–56% del carico mioelettrico totale su entrambi gli arti, ma agli angoli articolari asimmetrici di guardia (frenata anteriore in affondo, frenata posteriore in arretramento).",
  },
  {
    id: "r4",
    short: "4. Ruolo dei Salti",
    title: "Usare CMJ & Broad Jump come Mezzi Generali, Non Imitazioni",
    desc: "CMJ verticale e salto orizzontale monopodalico sono ottimi per costruire forza esplosiva generale e monitorare la fatica su pedana, ma hanno timing neuromuscolare opposto all'affondo.",
  },
];

export function Chart4TimingAndGuidelines() {
  const [activeRule, setActiveRule] = useState(SC_RULES[0].id);
  const current = SC_RULES.find((r) => r.id === activeRule) ?? SC_RULES[0];

  return (
    <ResearchChartShell
      code="4"
      title="Sequenza Temporale sEMG (Affondo vs CMJ Orizzontale Monopodalico) & 4 Regole S&C"
      subtitle="Il piede posteriore extraruotato a ~90° nell'affondo inverte il timing muscolare rispetto al salto in lungo monopodalico"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-5">
        {/* Dual Timing Comparison */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-blue-200 bg-blue-50/40 p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
              AFFONDO FIORETTO (PIEDE POSTERIORE A ~90°)
            </p>
            <div className="mt-3 space-y-2 text-xs">
              <div className="rounded-lg bg-[#185CFF] px-3 py-2 font-bold text-white">
                Fase 1 (Avvio Spinta): Quadricipite Posteriore Motore Primario
              </div>
              <div className="rounded-lg border border-blue-200 bg-white px-3 py-2 font-semibold text-slate-800">
                Fase 2 (Estensione Finale): Ingresso Sinergico del Gluteo
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
              CMJ ORIZZONTALE MONOPODALICO (BROAD JUMP)
            </p>
            <div className="mt-3 space-y-2 text-xs">
              <div className="rounded-lg bg-amber-500 px-3 py-2 font-bold text-slate-950">
                Fase 1 (Tibia Inclinata): Partenza Hip-Dominant (Ischiocrurali + Gluteo)
              </div>
              <div className="rounded-lg border border-amber-200 bg-white px-3 py-2 font-semibold text-slate-800">
                Fase 2 (Bacino oltre il Piede): Intervento Massivo del Quadricipite
              </div>
            </div>
          </div>
        </div>

        {/* 4 Interactive S&C Rules */}
        <div>
          <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
            4 LINEE GUIDA OPERATIVE PER PREPARATORI E MAESTRI DI SCHERMA
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {SC_RULES.map((r) => (
              <button
                key={r.id}
                type="button"
                onClick={() => setActiveRule(r.id)}
                className={`rounded-xl border px-3 py-2 text-left text-xs font-bold transition-all ${
                  activeRule === r.id
                    ? "border-[#185CFF] bg-[#185CFF] text-white"
                    : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                }`}
              >
                {r.short}
              </button>
            ))}
          </div>

          <div className="mt-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
            <h5 className="text-sm font-extrabold text-slate-900">
              {current.title}
            </h5>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {current.desc}
            </p>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

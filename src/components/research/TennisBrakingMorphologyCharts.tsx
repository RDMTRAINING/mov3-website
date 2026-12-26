"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG =
  "Solo Sessioni Sensore Reali · 57 Match IMU 3D · 50 Match GPS Outdoor";
const SOURCE_CAPTION =
  "Fonte dati: MOV3 Project S.r.l. — Direzione Scientifica & Performance Lab (2026)";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Blind Spot 2D vs 3D & Mappa di Densità Spaziale                  */
/* -------------------------------------------------------------------------- */
export function Chart1BlindSpot2dVs3d() {
  const layers = [
    {
      label: "IMU Triassiale 3D (Eventi HI |Δa| > 0,85 g)",
      value: 327.9,
      display: "327,9 / match (2,72/min · 176,3 Dec + 146,1 Acc)",
      pct: 100,
      color: "#185CFF",
      note: "Cattura split-step, rotazioni del tronco, open-stance e arresti multi-planari (100% copertura anche Indoor).",
    },
    {
      label: "GPS Lineare 2D (Soglia Alta |a| > 2,0 m/s²)",
      value: 111.5,
      display: "111,5 / match (−66,0% persi rispetto a IMU 3D)",
      pct: 34.0,
      color: "#F59E0B",
      note: "Due terzi degli sforzi neuromuscolari ad alta magnitudine non producono traslazione lineare sufficiente al Doppler.",
    },
    {
      label: "GPS Lineare 2D (Soglia Estrema |a| > 3,5 m/s²)",
      value: 105.5,
      display: "105,5 / match (−67,8% persi · 67,1 Dec + 38,4 Acc)",
      pct: 32.2,
      color: "#E11D48",
      note: "Intercetta solo gli allunghi e gli arresti lineari più lunghi (0,86/min), perdendo il 67,8% degli impulsi 3D.",
    },
  ];

  return (
    <ResearchChartShell
      code="1"
      title='Il "Punto Cieco" del GPS 2D (66,0%–67,8% Persi) & Densità Spaziale sul Campo'
      subtitle="Confronto diretto sulle medesime 50 partite outdoor: 327,9 impulsi esplosivi IMU 3D contro 111,5 (>2,0 m/s²) e 105,5 (>3,5 m/s²) rilevati dal canale lineare GPS"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-4">
        <div className="space-y-3">
          {layers.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                <span className="font-bold text-slate-900">{item.label}</span>
                <span
                  className="font-mono text-[11px] font-extrabold"
                  style={{ color: item.color }}
                >
                  {item.display}
                </span>
              </div>
              <div className="mt-2 h-3.5 w-full overflow-hidden rounded-full bg-slate-200">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${item.pct}%` }}
                  transition={{ duration: 0.45 }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: item.color }}
                />
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">{item.note}</p>
            </div>
          ))}
        </div>

        {/* Spatial Density Strip */}
        <div className="grid grid-cols-1 gap-3 rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white sm:grid-cols-3">
          <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
            <p className="font-mono text-[9.5px] uppercase text-sky-300">
              Impulso HI IMU 3D
            </p>
            <p className="mt-1 font-mono text-xl font-extrabold text-white">
              1 ogni 16,6 m
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              322,5 eventi su tutti i 57 match
            </p>
          </div>
          <div className="rounded-lg border border-rose-500/40 bg-rose-950/30 p-3">
            <p className="font-mono text-[9.5px] uppercase text-rose-300">
              Frenata Estrema (&lt;−3,5 m/s²)
            </p>
            <p className="mt-1 font-mono text-xl font-extrabold text-rose-400">
              1 ogni 81,3 m
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              67,1 eventi/match (0,55/min)
            </p>
          </div>
          <div className="rounded-lg border border-slate-700 bg-slate-900/70 p-3">
            <p className="font-mono text-[9.5px] uppercase text-emerald-300">
              Acc. Estrema (&gt;+3,5 m/s²)
            </p>
            <p className="mt-1 font-mono text-xl font-extrabold text-emerald-400">
              1 ogni 141,9 m
            </p>
            <p className="mt-0.5 text-[11px] text-slate-400">
              38,4 eventi/match (0,31/min)
            </p>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Morfologia dell'Impulso (2,34 s / 5,39 m vs 1,12 s / 2,14 m)     */
/* -------------------------------------------------------------------------- */
type BandMode = "extreme" | "high";

export function Chart2ImpulseMorphology() {
  const [band, setBand] = useState<BandMode>("extreme");

  return (
    <ResearchChartShell
      code="2"
      title="Morfologia Comparata dell'Impulso: Spinta Progressiva vs Urto Eccentrico Acuto"
      subtitle="Le frenate estreme (< −3,5 m/s²) sono 1,75× più frequenti ma si esauriscono in metà tempo (1,12 s vs 2,34 s) e meno di metà spazio (2,14 m vs 5,39 m)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setBand("extreme")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              band === "extreme"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Fascia Estrema (|a| &gt; 3,5 m/s²)
          </button>
          <button
            type="button"
            onClick={() => setBand("high")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              band === "high"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Banda Alta (|a| &gt; 2,0 m/s²)
          </button>
        </div>
      }
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: Count vs Cumulative Time & Distance */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-6">
          <p className="mb-3 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-700">
            {band === "extreme"
              ? "Inversione Frequenza vs Cumulato (|a| > 3,5 m/s²)"
              : "Conferma su Banda Alta Totale (|a| > 2,0 m/s²)"}
          </p>

          {band === "extreme" ? (
            <div className="space-y-3.5 text-xs">
              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-bold text-slate-900">
                  Numero Eventi / Match (Ratio 1,75 : 1)
                </p>
                <div className="mt-2 space-y-1.5 font-mono text-[11px]">
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-rose-700">
                    <span>Decelerazioni &lt; −3,5 m/s²</span>
                    <strong>67,1 ± 28,4 (+74,6%)</strong>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-rose-600" style={{ width: "92%" }} />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[#185CFF]">
                    <span>Accelerazioni &gt; +3,5 m/s²</span>
                    <strong>38,4 ± 18,9</strong>
                  </div>
                  <div className="h-2.5 w-full rounded-full bg-slate-100">
                    <div className="h-full rounded-full bg-[#185CFF]" style={{ width: "53%" }} />
                  </div>
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-white p-3">
                <p className="font-bold text-slate-900">
                  Tempo &amp; Spazio Cumulato / Match (Inversione!)
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2 font-mono text-[11px]">
                  <div className="rounded bg-blue-50 p-2 text-[#185CFF]">
                    <span className="block text-[9.5px] uppercase">Accelerazione</span>
                    <strong>81,3 s · 188,7 m</strong>
                  </div>
                  <div className="rounded bg-rose-50 p-2 text-rose-700">
                    <span className="block text-[9.5px] uppercase">Decelerazione</span>
                    <strong>73,7 s · 141,4 m</strong>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-3 font-mono text-xs">
              <div className="rounded-lg border border-blue-200 bg-blue-50/50 p-3.5 text-[#185CFF]">
                <p className="text-[10px] uppercase">Accelerazione &gt; +2,0 m/s²</p>
                <p className="mt-1 text-base font-extrabold">255,5 s · 508,3 m</p>
                <p className="mt-0.5 font-sans text-[11px] text-slate-600">
                  Più tempo e più metri percorsi in progressione concentrica.
                </p>
              </div>
              <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3.5 text-rose-700">
                <p className="text-[10px] uppercase">Decelerazione &lt; −2,0 m/s²</p>
                <p className="mt-1 text-base font-extrabold">222,5 s · 360,4 m</p>
                <p className="mt-0.5 font-sans text-[11px] text-slate-600">
                  Spazio compresso del −29,1% rispetto alla fase di accelerazione.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Right: Scaled Single-Impulse Geometry */}
        <div className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white lg:col-span-6">
          <div>
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
              Scala Reale del Singolo Impulso Estremo (|a| &gt; 3,5 m/s²)
            </p>
            <p className="mt-1 text-xs text-slate-300">
              A parità di Δv (<code>F · Δt = m · Δv</code>), dimezzare Δt
              raddoppia il tasso di carico eccentrico (Braking RFD):
            </p>
          </div>

          <div className="my-4 space-y-4">
            {/* Concentric Push */}
            <div>
              <div className="flex flex-wrap justify-between gap-x-2 gap-y-0.5 font-mono text-[11px]">
                <span className="font-bold text-sky-300">
                  Spinta Concentrica (&gt; +3,5 m/s²)
                </span>
                <span className="text-white">
                  <strong>2,34 ± 0,84 s</strong> · <strong>5,39 ± 1,84 m</strong>
                </span>
              </div>
              <div className="mt-1.5 flex h-8 w-full items-center rounded-lg bg-[#185CFF] px-3 font-mono text-[10px] font-bold text-white">
                5,39 m (2,52× spazio · progressione multi-appoggio)
              </div>
            </div>

            {/* Eccentric Braking Wall */}
            <div>
              <div className="flex flex-wrap justify-between gap-x-2 gap-y-0.5 font-mono text-[11px]">
                <span className="font-bold text-rose-400">
                  Muro di Frenata (&lt; −3,5 m/s²)
                </span>
                <span className="text-white">
                  <strong>1,12 ± 0,14 s</strong> · <strong>2,14 ± 0,25 m</strong>
                </span>
              </div>
              <div className="mt-1.5 h-8 w-full rounded-lg bg-slate-800">
                <div
                  className="flex h-full items-center rounded-lg bg-rose-600 px-3 font-mono text-[10px] font-bold text-white"
                  style={{ width: "40%" }}
                >
                  2,14 m · 1,12 s
                </div>
              </div>
            </div>
          </div>

          <p className="font-mono text-[10px] text-slate-400">
            Variabilità inter-match bassissima nella frenata (SD ±0,14 s / ±0,25 m):
            vincolo fisico rigido dettato dalla geometria del campo.
          </p>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Profilo Forza-Velocità >50% Amax per Velocità d'Ingresso         */
/* -------------------------------------------------------------------------- */
const FV_BANDS = [
  {
    band: "0 – 16 km/h (Partenze da fermo / uscita split-step)",
    sec: "84,0 ± 34,8 s",
    pct: 92.75,
    color: "#185CFF",
    desc: "Dominio assoluto del lato Forza Orizzontale Massima (F0) nei primi 2–3 appoggi entro 5 metri.",
  },
  {
    band: "16 – 24 km/h (Transizioni veloci / recuperi su palla corta)",
    sec: "6,4 ± 4,2 s",
    pct: 7.09,
    color: "#0EA5E9",
    desc: "Recuperi a tutto campo in allungo moderato prima dell'arresto e cambio di direzione.",
  },
  {
    band: "> 24 km/h (Sprint lanciati ad alta velocità)",
    sec: "0,14 ± 0,35 s",
    pct: 0.15,
    color: "#94A3B8",
    desc: "Praticamente inesistente: gli sprint lanciati su 30–40 m non appartengono al modello prestativo del tennis.",
  },
];

export function Chart3ForceVelocityEntryBands() {
  return (
    <ResearchChartShell
      code="3"
      title="Tempo Accelerativo Intenso (>50% Amax Individuale) per Velocità d'Ingresso (n = 50 Match)"
      subtitle="a_max(v) = A₀ · (1 − v / V₀): il 92,75% del lavoro accelerativo relativo intenso si svolge sotto i 16 km/h"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-4">
        {/* Proportional Bar */}
        <div className="flex h-8 w-full overflow-hidden rounded-xl bg-slate-200 font-mono text-[11px] font-bold">
          <div
            className="flex items-center justify-center bg-[#185CFF] text-white"
            style={{ width: "92.75%" }}
          >
            0–16 km/h: 92,75% (84,0 s / match)
          </div>
          <div
            className="flex items-center justify-center bg-sky-400 text-slate-950"
            style={{ width: "7.09%" }}
          >
            7,1%
          </div>
          <div className="bg-slate-400" style={{ width: "0.16%" }} />
        </div>

        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {FV_BANDS.map((b) => (
            <div
              key={b.band}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-3.5"
            >
              <p className="text-xs font-bold text-slate-900">{b.band}</p>
              <p
                className="mt-1.5 font-mono text-xl font-extrabold"
                style={{ color: b.color }}
              >
                {b.pct.toFixed(2).replace(".", ",")}%
              </p>
              <p className="font-mono text-[11px] font-semibold text-slate-600">
                {b.sec} / match
              </p>
              <p className="mt-1.5 text-[11px] leading-relaxed text-slate-500">
                {b.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Gap Allenamento vs Gara & 4 Regole di Prescrizione MOV3          */
/* -------------------------------------------------------------------------- */
type GapMetric = "dec35" | "imuHi";

const TAXONOMY = [
  { label: "Drills / Tennis Base (n=40)", dec35: 0.14, imuHi: 0.83, note: "9,5 frenate <−3,5/seduta (4× meno della gara)" },
  { label: "Match Doppio Ufficiale (n=5)", dec35: 0.19, imuHi: 1.57, note: "14,8 Dec vs 14,6 Acc (unica simmetria 1,01 : 1)" },
  { label: "Practice On-Site / Torneo (n=74)", dec35: 0.25, imuHi: 1.26, note: "19,8 frenate estreme/seduta" },
  { label: "Practice Match / Set (n=52)", dec35: 0.28, imuHi: 1.87, note: "22,1 frenate estreme (solo metà densità gara!)" },
  { label: "Match Singolare Ufficiale (n=57)", dec35: 0.55, imuHi: 2.72, note: "67,1 frenate estreme · 322,5 impulsi HI IMU", highlight: true },
];

const RULES = [
  {
    id: "r1",
    short: "1. Braking RFD ≤2,1 m",
    title: "Braking RFD & Arresti in Spazio Vincolato (≤ 2,1 m / ~1,1 s)",
    desc: "Allenare la capacità di dissipare quantità di moto in 1–2 appoggi (horizontal braking impulse, sovraccarichi eccentrici/isoinerziali, drop-and-stick multi-planari) anziché decelerazioni lunghe su 5–8 metri.",
  },
  {
    id: "r2",
    short: "2. Dominanza F0 <16 km/h",
    title: "Dominanza F0 nei Primi 3 Passi (< 16 km/h)",
    desc: "Concentrare oltre il 90% del lavoro propulsivo su partenze esplosive da split-step e angoli d'uscita bassi entro 3–5,4 metri (traini orizzontali su 5–10 m, balzi monopodalici asimmetrici).",
  },
  {
    id: "r3",
    short: "3. Vaccino Eccentrico",
    title: 'Micro-Dosi "Vaccino Eccentrico" nelle Settimane Senza Gara',
    desc: "Poiché i normali allenamenti dimezzano la frequenza di arresti <−3,5 m/s² (0,14–0,28/min vs 0,55/min), inserire 1–2 blocchi brevi ad alta intensità decisionale o isoinerziale per mantenere alto il denominatore cronico tendineo.",
  },
  {
    id: "r4",
    short: "4. IMU 3D Obbligatoria",
    title: "Monitoraggio Obbligatorio IMU 3D in Ogni Seduta",
    desc: "Non valutare mai il carico neuromuscolare di una seduta tennistica sulle sole soglie di velocità o accelerazione lineare GPS, che omettono ~67% degli impulsi reali.",
  },
];

export function Chart4TrainingGapAndRules() {
  const [metric, setMetric] = useState<GapMetric>("dec35");
  const [activeRule, setActiveRule] = useState(RULES[0].id);
  const currentRule = RULES.find((r) => r.id === activeRule) ?? RULES[0];

  return (
    <ResearchChartShell
      code="4"
      title="Il Deficit Eccentrico dell'Allenamento (0,28 vs 0,55/min) & Le 4 Regole MOV3"
      subtitle="Persino i Practice Set raggiungono solo metà della densità di frenate estreme del Singolare Ufficiale"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setMetric("dec35")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              metric === "dec35"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Frenate &lt;−3,5 m/s² (/min)
          </button>
          <button
            type="button"
            onClick={() => setMetric("imuHi")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              metric === "imuHi"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Impulsi HI IMU 3D (/min)
          </button>
        </div>
      }
    >
      <div className="space-y-5">
        <div className="space-y-2.5">
          {TAXONOMY.map((t) => {
            const val = metric === "dec35" ? t.dec35 : t.imuHi;
            const max = metric === "dec35" ? 0.6 : 3.0;
            const pct = Math.min(100, (val / max) * 100);
            return (
              <div
                key={t.label}
                className={`rounded-xl border p-3 ${
                  t.highlight
                    ? "border-rose-300 bg-rose-50/50"
                    : "border-slate-200 bg-slate-50/50"
                }`}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-900">{t.label}</span>
                  <span className="font-mono font-extrabold text-slate-900">
                    {val.toFixed(2).replace(".", ",")} / min
                  </span>
                </div>
                <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    key={`${metric}-${t.label}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: t.highlight ? "#E11D48" : "#185CFF",
                    }}
                  />
                </div>
                <p className="mt-1 text-[11px] text-slate-500">{t.note}</p>
              </div>
            );
          })}
        </div>

        {/* 4 Prescriptive Rules */}
        <div>
          <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
            4 REGOLE DI PRESCRIZIONE BIOMECCANICA MOV3
          </p>
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {RULES.map((r) => (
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
              {currentRule.title}
            </h5>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
              {currentRule.desc}
            </p>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

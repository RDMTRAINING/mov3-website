"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG =
  "Disegno Within-Subject ATP · 59 Singolari vs 5 Doppi (100% Sensore Diretto)";
const SOURCE_CAPTION =
  "Fonte dati: MOV3 Project S.r.l. — Direzione Scientifica & Performance Lab (2026)";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Profilo Satellitare GPS Singolare vs Doppio                      */
/* -------------------------------------------------------------------------- */
type GpsView = "delta" | "values";

interface GpsCompRow {
  label: string;
  singles: string;
  doubles: string;
  deltaPct: number;
  pValue: string;
  sig: "ns" | "sig" | "high";
}

const GPS_ROWS: GpsCompRow[] = [
  {
    label: "Distanza Relativa (m/min)",
    singles: "39,9 m/min",
    doubles: "42,0 m/min",
    deltaPct: 5.3,
    pValue: "p = 0,1215 (n.s.)",
    sig: "ns",
  },
  {
    label: "Tempo Recupero (<5 W/kg)",
    singles: "75,0%",
    doubles: "77,6%",
    deltaPct: 3.5,
    pValue: "p = 0,0679 (n.s.)",
    sig: "ns",
  },
  {
    label: "Durata Match (min)",
    singles: "121,1 min",
    doubles: "83,1 min",
    deltaPct: -31.3,
    pValue: "p = 0,0211*",
    sig: "sig",
  },
  {
    label: "Distanza Totale (m)",
    singles: "4.889 m",
    doubles: "3.524 m",
    deltaPct: -27.9,
    pValue: "−1.365 m / match",
    sig: "sig",
  },
  {
    label: "HML (>25,5 W/kg)",
    singles: "490,4 m",
    doubles: "175,4 m",
    deltaPct: -64.2,
    pValue: "p = 0,0129*",
    sig: "high",
  },
  {
    label: "Azioni Metaboliche Intense",
    singles: "144,5",
    doubles: "50,0",
    deltaPct: -65.4,
    pValue: "p = 0,0089**",
    sig: "high",
  },
  {
    label: "VHML (>50 W/kg)",
    singles: "202,4 m",
    doubles: "63,2 m",
    deltaPct: -68.8,
    pValue: "p = 0,0120*",
    sig: "high",
  },
  {
    label: "Sprint Lineare (>20 km/h)",
    singles: "38,6 m",
    doubles: "6,4 m",
    deltaPct: -83.4,
    pValue: "p = 0,0144*",
    sig: "high",
  },
];

export function Chart1GpsSinglesVsDoubles() {
  const [view, setView] = useState<GpsView>("delta");

  return (
    <ResearchChartShell
      code="1"
      title="Profilo Satellitare GPS Singolare vs Doppio (Test Mann-Whitney U)"
      subtitle="Il paradosso dei metri al minuto (+5,3% n.s., riposizionamenti tattici) contro il crollo verticale di HML (−64,2%), VHML (−68,8%) e sprint lineare >20 km/h (−83,4%)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setView("delta")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              view === "delta"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Variazione % (Doppio vs Singolare)
          </button>
          <button
            type="button"
            onClick={() => setView("values")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              view === "values"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Valori per Match
          </button>
        </div>
      }
    >
      {view === "delta" ? (
        <div className="space-y-2.5">
          {GPS_ROWS.map((row) => {
            const isPos = row.deltaPct >= 0;
            const barWidth = Math.min(100, (Math.abs(row.deltaPct) / 90) * 100);
            const barColor =
              row.sig === "ns"
                ? "#64748B"
                : row.sig === "sig"
                ? "#185CFF"
                : "#E11D48";
            return (
              <div
                key={row.label}
                className="rounded-xl border border-slate-200 bg-slate-50/60 p-3"
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                  <span className="font-bold text-slate-900">{row.label}</span>
                  <div className="flex items-center gap-2.5 font-mono text-[11px]">
                    <span
                      className="font-extrabold"
                      style={{ color: barColor }}
                    >
                      {isPos ? "+" : ""}
                      {row.deltaPct.toFixed(1).replace(".", ",")}%
                    </span>
                    <span className="rounded border border-slate-200 bg-white px-1.5 py-0.5 text-[10px] text-slate-600">
                      {row.pValue}
                    </span>
                  </div>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${barWidth}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: barColor }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full min-w-[480px] text-left text-xs">
            <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[10px] uppercase text-slate-500">
              <tr>
                <th className="px-3.5 py-2.5">Metrica GPS</th>
                <th className="px-3.5 py-2.5">Singolare (n = 59)</th>
                <th className="px-3.5 py-2.5">Doppio (n = 5)</th>
                <th className="px-3.5 py-2.5">Delta &amp; Mann-Whitney U</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 font-mono text-[11.5px]">
              {GPS_ROWS.map((row) => (
                <tr key={row.label}>
                  <td className="px-3.5 py-2.5 font-sans font-semibold text-slate-900">
                    {row.label}
                  </td>
                  <td className="px-3.5 py-2.5 text-slate-700">{row.singles}</td>
                  <td className="px-3.5 py-2.5 font-bold text-[#185CFF]">
                    {row.doubles}
                  </td>
                  <td
                    className={`px-3.5 py-2.5 font-bold ${
                      row.sig === "high"
                        ? "text-rose-600"
                        : row.sig === "sig"
                        ? "text-[#185CFF]"
                        : "text-slate-500"
                    }`}
                  >
                    {row.deltaPct > 0 ? "+" : ""}
                    {row.deltaPct.toFixed(1).replace(".", ",")}% · {row.pValue}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Fasce IMU 3D (Stand/Low/Med/High) & Curva WCS (5s → 5min)        */
/* -------------------------------------------------------------------------- */
const WCS_POINTS = [
  { win: "5 s", s: 115.0, d: 97.4, diff: "−15,3%", p: "0,0025" },
  { win: "15 s", s: 93.6, d: 76.4, diff: "−18,4%", p: "0,0008" },
  { win: "30 s", s: 73.5, d: 56.4, diff: "−23,3%", p: "0,0015" },
  { win: "1 min", s: 52.0, d: 41.8, diff: "−19,6%", p: "0,0103" },
  { win: "5 min", s: 33.9, d: 28.8, diff: "−15,1%", p: "0,0187" },
];

export function Chart2ImuZonesAndWcs() {
  const getX = (i: number) => 56 + (i / (WCS_POINTS.length - 1)) * 284;
  const getY = (v: number) => 176 - ((v - 20) / 105) * 144;

  return (
    <ResearchChartShell
      code="2"
      title="Shift delle Fasce Gravitazionali IMU 3D & Curva Worst-Case Scenarios (5 s → 5 min)"
      subtitle="A sinistra: TL% High (>1,5 g) dimezzato al 12,2% (p = 0,0003) mentre TL% Medium sale al 41,0% (+19,8%, postura reattiva a rete). A destra: curva WCS TLmax."
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left: 4 Gravitational Bands */}
        <div className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white lg:col-span-6">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-sky-300">
            Ripartizione % Training Load 3D (Stand / Low / Medium / High)
          </p>

          <div className="mt-4 space-y-5">
            {[
              {
                name: "Singolare Ufficiale (n = 59)",
                stand: 10.9,
                low: 30.4,
                med: 34.2,
                high: 24.5,
              },
              {
                name: "Doppio Ufficiale (n = 5)",
                stand: 14.6,
                low: 32.2,
                med: 41.0,
                high: 12.2,
              },
            ].map((row) => (
              <div key={row.name} className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="font-bold text-white">{row.name}</span>
                  <span className="font-mono text-[11px] text-slate-300">
                    High{" "}
                    <strong className="text-rose-400">
                      {row.high.toFixed(1).replace(".", ",")}%
                    </strong>{" "}
                    · Med{" "}
                    <strong className="text-amber-300">
                      {row.med.toFixed(1).replace(".", ",")}%
                    </strong>
                  </span>
                </div>
                <div className="flex h-7 w-full overflow-hidden rounded-lg bg-slate-800 font-mono text-[10px] font-bold">
                  <div
                    className="flex items-center justify-center bg-slate-600 text-slate-200"
                    style={{ width: `${row.stand}%` }}
                  >
                    {row.stand.toFixed(0)}%
                  </div>
                  <div
                    className="flex items-center justify-center bg-sky-600 text-white"
                    style={{ width: `${row.low}%` }}
                  >
                    {row.low.toFixed(0)}%
                  </div>
                  <div
                    className="flex items-center justify-center bg-amber-400 text-slate-950"
                    style={{ width: `${row.med}%` }}
                  >
                    {row.med.toFixed(1).replace(".", ",")}%
                  </div>
                  <div
                    className="flex items-center justify-center bg-rose-500 text-white"
                    style={{ width: `${row.high}%` }}
                  >
                    {row.high.toFixed(1).replace(".", ",")}%
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-700/80 pt-3.5 text-center font-mono">
            <div className="rounded-lg bg-slate-900/70 p-2">
              <p className="text-[9.5px] text-slate-400">DecHI</p>
              <p className="text-xs font-extrabold text-rose-400">−56,3%</p>
              <p className="text-[9px] text-slate-400">p = 0,0007</p>
            </div>
            <div className="rounded-lg bg-slate-900/70 p-2">
              <p className="text-[9.5px] text-slate-400">AccHI</p>
              <p className="text-xs font-extrabold text-rose-400">−59,6%</p>
              <p className="text-[9px] text-slate-400">p = 0,0006</p>
            </div>
            <div className="rounded-lg bg-slate-900/70 p-2">
              <p className="text-[9.5px] text-slate-400">Sforzi &gt;5 s</p>
              <p className="text-xs font-extrabold text-rose-400">−69,1%</p>
              <p className="text-[9px] text-slate-400">p = 0,0004</p>
            </div>
          </div>
        </div>

        {/* Right: WCS Decay Curve */}
        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 lg:col-span-6">
          <p className="mb-2 font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-700">
            Curva Picchi Worst-Case Scenarios (TLmax: 5 s → 5 min)
          </p>

          <svg viewBox="0 0 380 205" className="w-full">
            {[30, 60, 90, 120].map((v) => (
              <g key={v}>
                <line
                  x1="44"
                  y1={getY(v)}
                  x2="356"
                  y2={getY(v)}
                  stroke="#E2E8F0"
                  strokeDasharray="3 3"
                />
                <text
                  x="38"
                  y={getY(v) + 3}
                  textAnchor="end"
                  fill="#64748B"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {v}
                </text>
              </g>
            ))}

            {/* Singles line */}
            <polyline
              fill="none"
              stroke="#185CFF"
              strokeWidth="2.6"
              points={WCS_POINTS.map(
                (p, i) => `${getX(i).toFixed(1)},${getY(p.s).toFixed(1)}`
              ).join(" ")}
            />
            {/* Doubles line */}
            <polyline
              fill="none"
              stroke="#059669"
              strokeWidth="2.6"
              strokeDasharray="5 3"
              points={WCS_POINTS.map(
                (p, i) => `${getX(i).toFixed(1)},${getY(p.d).toFixed(1)}`
              ).join(" ")}
            />

            {WCS_POINTS.map((p, i) => {
              const x = getX(i);
              return (
                <g key={p.win}>
                  <circle cx={x} cy={getY(p.s)} r="4" fill="#185CFF" />
                  <text
                    x={x}
                    y={getY(p.s) - 7}
                    textAnchor="middle"
                    fill="#185CFF"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {p.s.toFixed(1).replace(".", ",")}
                  </text>
                  <circle cx={x} cy={getY(p.d)} r="4" fill="#059669" />
                  <text
                    x={x}
                    y={getY(p.d) + 13}
                    textAnchor="middle"
                    fill="#047857"
                    fontSize="8.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {p.d.toFixed(1).replace(".", ",")}
                  </text>
                  <text
                    x={x}
                    y="196"
                    textAnchor="middle"
                    fill="#0F172A"
                    fontSize="9.5"
                    fontWeight="700"
                    fontFamily="monospace"
                  >
                    {p.win}
                  </text>
                </g>
              );
            })}
          </svg>

          <div className="mt-1 flex flex-wrap gap-4 font-mono text-[10px]">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#185CFF]">
              <span className="h-2.5 w-2.5 rounded-full bg-[#185CFF]" />
              Singolare (TLmax)
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-700">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-600" />
              Doppio (−15% .. −23%, p &lt; 0,02 su tutte le finestre)
            </span>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — Spettro Mezzi On-Court: Doppio = Practice Set + Specificità Gara */
/* -------------------------------------------------------------------------- */
type SpectrumMetric = "tl" | "dechi" | "hml" | "spec";

const SPECTRUM_ITEMS = [
  { id: "base", label: "Drills Base", tl: 1580, dechi: 42, hml: 115, imb: "−6,8%", jumps: "3,3" },
  { id: "torneo", label: "Torneo Practice", tl: 1690, dechi: 52, hml: 148, imb: "−8,4%", jumps: "5,2" },
  { id: "doppio", label: "Doppio Ufficiale", tl: 1824, dechi: 77, hml: 175, imb: "−12,2%", jumps: "8,0 (max 35)", highlight: true },
  { id: "set", label: "Practice Match/Set", tl: 1827, dechi: 75.6, hml: 200, imb: "−10,5%", jumps: "7,5" },
  { id: "singolare", label: "Singolare Ufficiale", tl: 3100, dechi: 176.3, hml: 490, imb: "−11,2%", jumps: "9,0" },
];

export function Chart3OnCourtSpectrum() {
  const [metric, setMetric] = useState<SpectrumMetric>("tl");

  return (
    <ResearchChartShell
      code="3"
      title='Posizionamento del Doppio nello Spettro On-Court: Un "Practice Match" col Vestito da Gara'
      subtitle="Il Doppio eguaglia un Set d'Allenamento in Training Load (1.824 vs 1.827 AU) e DecHI (77 vs 75,6), ma preserva l'asimmetria specifica (−12,2%) e i salti del Singolare"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex flex-wrap rounded-lg border border-slate-200 bg-white p-0.5 text-[11px] font-medium">
          {(
            [
              { id: "tl", label: "TL (AU)" },
              { id: "dechi", label: "DecHI" },
              { id: "hml", label: "HML (m)" },
              { id: "spec", label: "Imbalance & Salti" },
            ] as { id: SpectrumMetric; label: string }[]
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => setMetric(btn.id)}
              className={`rounded-md px-2 py-1 transition-colors ${
                metric === btn.id
                  ? "bg-[#185CFF] text-white"
                  : "text-slate-600 hover:bg-slate-50"
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
      }
    >
      {metric === "spec" ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {SPECTRUM_ITEMS.map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border p-3.5 ${
                item.highlight
                  ? "border-emerald-400 bg-emerald-50/70"
                  : "border-slate-200 bg-slate-50/50"
              }`}
            >
              <p className="text-xs font-extrabold text-slate-900">
                {item.label}
              </p>
              <div className="mt-2.5 space-y-1.5 font-mono text-[11px]">
                <p className="text-slate-600">
                  Imbalance:{" "}
                  <strong className="text-slate-900">{item.imb}</strong>
                </p>
                <p className="text-slate-600">
                  Salti:{" "}
                  <strong className="text-[#185CFF]">{item.jumps}</strong>
                </p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-2.5">
          {SPECTRUM_ITEMS.map((item) => {
            const val =
              metric === "tl"
                ? item.tl
                : metric === "dechi"
                ? item.dechi
                : item.hml;
            const max = metric === "tl" ? 3300 : metric === "dechi" ? 190 : 520;
            const pct = Math.min(100, (val / max) * 100);
            const display =
              metric === "tl"
                ? `${val.toLocaleString("it-IT")} AU`
                : metric === "dechi"
                ? `${val.toFixed(1).replace(".", ",")} DecHI`
                : `${val} m`;
            return (
              <div
                key={item.id}
                className={`rounded-xl border p-3 ${
                  item.highlight
                    ? "border-emerald-400 bg-emerald-50/60"
                    : "border-slate-200 bg-slate-50/50"
                }`}
              >
                <div className="flex items-baseline justify-between text-xs">
                  <span className="font-bold text-slate-900">
                    {item.label}
                    {item.highlight ? " ★" : ""}
                  </span>
                  <span className="font-mono font-extrabold text-slate-900">
                    {display}
                  </span>
                </div>
                <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-slate-200">
                  <motion.div
                    key={`${metric}-${item.id}`}
                    initial={{ width: 0 }}
                    animate={{ width: `${pct}%` }}
                    transition={{ duration: 0.45 }}
                    className="h-full rounded-full"
                    style={{
                      backgroundColor: item.highlight
                        ? "#059669"
                        : item.id === "singolare"
                        ? "#185CFF"
                        : "#94A3B8",
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Protocollo Dual-Entry (4 Scenari Strategici ATP)                 */
/* -------------------------------------------------------------------------- */
type DualKey = "transition" | "bridge" | "deep" | "autumn";

const DUAL_SCENARIOS: Record<
  DualKey,
  {
    code: string;
    short: string;
    verdict: string;
    verdictCls: string;
    boxCls: string;
    title: string;
    detail: string;
  }
> = {
  transition: {
    code: "SCENARIO 01",
    short: "1. Cambio Superficie",
    verdict: "ALTAMENTE CONSIGLIATO",
    verdictCls: "bg-emerald-50 text-emerald-800 border-emerald-200",
    boxCls: "border-emerald-200 bg-emerald-50/40",
    title: "Settimana di Transizione Superficie (es. Ingresso su Erba o Cemento Rapido)",
    detail:
      "Sostituisce una seduta di sparring/allenamento offrendo adattamento percettivo-visivo alla risposta, split-step reattivi e salti a metà costo eccentrico (~77 DecHI) e metabolico (−64% HML), con metà turni di servizio sulla spalla.",
  },
  bridge: {
    code: "SCENARIO 02",
    short: "2. Post-1° Turno",
    verdict: 'OTTIMO "PONTE" COMPETITIVO',
    verdictCls: "bg-blue-50 text-[#185CFF] border-blue-200",
    boxCls: "border-blue-200 bg-blue-50/40",
    title: "Rientro dopo Eliminazione al 1° Turno di Singolare o Scudo Cronico in Calo",
    detail:
      "Mantiene il tono agonistico e contribuisce con ~1.700–1.850 AU per match a sostenere la Base Cronica a 28 giorni senza svuotare le riserve di glicogeno né affaticare eccessivamente le strutture tendinee.",
  },
  deep: {
    code: "SCENARIO 03",
    short: "3. Quarti / Semi",
    verdict: "ZONA CRITICA DI SOMMAZIONE",
    verdictCls: "bg-amber-50 text-amber-800 border-amber-200",
    boxCls: "border-amber-200 bg-amber-50/40",
    title: "Qualificazione ai Quarti/Semifinali di Singolare nello Stesso Torneo",
    detail:
      "Disputare 2–3 turni di doppio nella stessa settimana di 4–5 singolari aggiunge +3.500..+5.400 AU e +150..+230 frenate intense extra, comprimendo le finestre di recupero a 48 ore ed elevando l'ACWR DecHI verso >1,65. Azzerare warm-up lunghi e volumi accessori.",
  },
  autumn: {
    code: "SCENARIO 04",
    short: "4. Base Erosa Indoor",
    verdict: "SCONSIGLIATO IN DUAL-ENTRY",
    verdictCls: "bg-rose-50 text-rose-800 border-rose-200",
    boxCls: "border-rose-200 bg-rose-50/40",
    title: "Fase Autunnale Indoor con Base Cronica Erosa (<10.500 AU) o Sensibilità Tendinea",
    detail:
      "Quando lo scudo cronico è ridotto o è presente sensibilità tendinea/spalla, privilegiare integralmente la protezione del margine eccentrico per il solo tabellone di singolare.",
  },
};

export function Chart4DualEntryProtocol() {
  const [selected, setSelected] = useState<DualKey>("transition");
  const current = DUAL_SCENARIOS[selected];

  return (
    <ResearchChartShell
      code="4"
      title='Protocollo Strategico MOV3 per il "Dual-Entry" (Singolare + Doppio nello Stesso Torneo)'
      subtitle="Seleziona il contesto di calendario per valutare quando il Doppio è una risorsa agonistica e quando diventa un fattore di sommazione critica"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(["transition", "bridge", "deep", "autumn"] as DualKey[]).map(
            (key) => {
              const s = DUAL_SCENARIOS[key];
              const isAct = selected === key;
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() => setSelected(key)}
                  className={`rounded-xl border px-3 py-2.5 text-left text-xs font-bold transition-all ${
                    isAct
                      ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100"
                  }`}
                >
                  <span
                    className={`block font-mono text-[9.5px] uppercase ${
                      isAct ? "text-blue-100" : "text-slate-400"
                    }`}
                  >
                    {s.code}
                  </span>
                  <span className="mt-0.5 block">{s.short}</span>
                </button>
              );
            }
          )}
        </div>

        <div className={`rounded-xl border p-5 ${current.boxCls}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h5 className="text-base font-extrabold text-slate-900">
              {current.title}
            </h5>
            <span
              className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase ${current.verdictCls}`}
            >
              {current.verdict}
            </span>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-800">
            {current.detail}
          </p>
        </div>
      </div>
    </ResearchChartShell>
  );
}

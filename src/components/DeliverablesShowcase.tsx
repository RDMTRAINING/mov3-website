"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Activity,
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Dumbbell,
  FileText,
  Gauge,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

type MainTab = "dossier" | "analytics" | "sc";
type DossierSubTab = "radar" | "asymmetry" | "field";
type AnalyticsSubTab = "acwr" | "battery" | "clinical";

/* -------------------------------------------------------------------------- */
/* Helper: Regular Polygon Coordinates for SVG Radar                          */
/* -------------------------------------------------------------------------- */
function polarPoint(
  cx: number,
  cy: number,
  r: number,
  angleDeg: number
): [number, number] {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(rad), cy + r * Math.sin(rad)];
}

/* -------------------------------------------------------------------------- */
/* TAB 1 SUB-VIEWS — DOSSIER CLINICO-FUNZIONALE (58 PAGINE)                   */
/* -------------------------------------------------------------------------- */
const PENTAGON_AXES = [
  { label: "Postura & Mobilità", score: 76, angle: 0 },
  { label: "Forza Massimale", score: 80, angle: 72 },
  { label: "Potenza & Reattività", score: 71, angle: 144 },
  { label: "Simmetria Bilaterale", score: 63, angle: 216 },
  { label: "Resilienza Campo", score: 78, angle: 288 },
];

const DOSSIER_KPIS = [
  { label: "CMJ (ForceDecks)", value: "36.5 cm · 4704 W", status: "ok" },
  { label: "EUR (CMJ / SJ)", value: "1.00", status: "warn" },
  { label: "DSI (CMJ / IMTP)", value: "0.75", status: "ok" },
  { label: "IMTP Peak & RFD 200ms", value: "3491 N · 6525 N/s", status: "ok" },
  { label: "NordBord Eccentric", value: "511 / 456 N (10.7% L)", status: "warn" },
  { label: "Synapse Ecc. Pallof CIR", value: "104%", status: "ok" },
];

const ASYMMETRY_ROWS = [
  {
    test: "DynaMo — Spalla IR (Seduto 90°)",
    pct: 42.3,
    side: "R" as const,
    level: "alert" as const,
    note: "Allerta",
  },
  {
    test: "ForceDecks DJ — Peak Impact Force",
    pct: 41.0,
    side: "R" as const,
    level: "alert" as const,
    note: "Allerta",
  },
  {
    test: "ForceDecks SLLAH — Time to Stabilization",
    pct: 35.0,
    side: "R" as const,
    level: "alert" as const,
    note: "Allerta · 1.63s vs 2.48s",
  },
  {
    test: "ForceDecks IMTP — Peak Vertical Force",
    pct: 18.0,
    side: "R" as const,
    level: "alert" as const,
    note: "Allerta",
  },
  {
    test: "ForceDecks CMJ — Ecc. Braking Impulse",
    pct: 17.0,
    side: "R" as const,
    level: "alert" as const,
    note: "Allerta",
  },
  {
    test: "NordBord — Eccentric Peak Force",
    pct: 10.7,
    side: "L" as const,
    level: "warn" as const,
    note: "Attenzione",
  },
  {
    test: "ForceDecks SLJ — Max Jump Height",
    pct: 3.6,
    side: "R" as const,
    level: "ok" as const,
    note: "Ottimale · 15.0 vs 15.6 cm",
  },
];

const MOV3_INDICES = [
  {
    code: "EDI",
    name: "Explosivity Decay Index",
    r6: "87.6%",
    avg: "Media 93.1%",
    tag: "Profilo Diesel / Calo Esplosivo",
  },
  {
    code: "TPS",
    name: "Total Performance Score",
    r6: "84.5%",
    avg: "Media 94.5%",
    tag: "50% Picco Inerziale 5\"/30\" + 50% Dist. >25.5 W/kg",
  },
  {
    code: "CMJ Int.",
    name: "Modello 3 Pilastri (H% × η_coord × η_sym)",
    r6: "88.3%",
    avg: "Media 85.9%",
    tag: "Inibizione Neurale",
  },
  {
    code: "GRS",
    name: "Global Resilience Score",
    r6: "86.4%",
    avg: "Media 90.2%",
    tag: "Guardrail Clinico Attivo",
  },
  {
    code: "PCI",
    name: "Physiological Cost Index (TPS − CMJ)",
    r6: "-3.8",
    avg: "Picco R1 +17.2",
    tag: "Bilancio costo neuro-meccanico vs metabolico",
  },
];

/* -------------------------------------------------------------------------- */
/* TAB 2 SUB-VIEWS — MOV3 ANALYTICS (AREA CLIENTI WEB)                        */
/* -------------------------------------------------------------------------- */
const ACWR_HEX = [
  { label: "Durata", pct: 122, angle: 0 },
  { label: "Training Load", pct: 121, angle: 60 },
  { label: "TL High", pct: 130, angle: 120 },
  { label: "High Decel", pct: 147, angle: 180 },
  { label: "High Accel", pct: 149, angle: 240 },
  { label: 'Azioni >2"', pct: 111, angle: 300 },
];

const BEFORE_TOMORROW_ROWS = [
  { metric: "Durata (min)", w7: "536", m28: "373", pct: 144 },
  { metric: "Training Load (AU)", w7: "12784", m28: "9233", pct: 138 },
  { metric: "TL High (AU)", w7: "2168", m28: "1668", pct: 130 },
  { metric: "Decelerazioni Intense IMU", w7: "554", m28: "345", pct: 161 },
  { metric: "Accelerazioni Intense IMU", w7: "413", m28: "252", pct: 164 },
];

/* -------------------------------------------------------------------------- */
/* TAB 3 — PROGRAMMAZIONE S&C INDIVIDUALIZZATA (GYMOV3)                       */
/* -------------------------------------------------------------------------- */
const SUPERSETS = [
  {
    code: "SUPERSET A",
    theme: "Forza Asimmetrica & Decelerazione",
    exercises: [
      {
        id: "A.1",
        name: "Bulgarian Split Squat Asimmetrico",
        setup:
          "Manubrio pesante in suitcase + manubrio leggero in isometria a 90° frontale",
        sets: "3",
        reps: "6 / lato",
        rest: '20"',
        vel: "80%",
        load: "Asimmetrico",
        note: "Intenzione concentrica massimale",
        matrix: {
          zone: "Lower Body + Anti-Lateroflessione",
          muscles: "Quadricipiti, Glutei, Core",
          stance: "1 Gamba · 2 Braccia Asim.",
          loadType: "Forza / Stiffness",
          torsion: "Anti-Rotazione",
        },
      },
      {
        id: "A.2",
        name: "[ECC] Salto in Lungo con Atterraggio Monopodalico",
        setup: "Con elastico facilitante",
        sets: "3",
        reps: "4 / lato",
        rest: "2'00\"",
        vel: "Max",
        load: "BW + Elastico",
        note: 'Pliometria Decelerativa: ammortizzare e "congelare" l\'impatto su un piede',
        matrix: {
          zone: "Lower Body — Assorbimento",
          muscles: "Glutei, Quadricipiti, Polpacci",
          stance: "2→1 Gamba",
          loadType: "Eccentrico / Pliometrico",
          torsion: "Controllo Frontale",
        },
      },
    ],
  },
  {
    code: "SUPERSET B",
    theme: "Potenza VBT & Rapidità Specifica",
    exercises: [
      {
        id: "B.1",
        name: "Girata in Sospensione + Split Step su Box 30 cm",
        setup: "Bilanciere monitorato con encoder lineare GymAware VBT",
        sets: "3",
        reps: "4 + 4",
        rest: '30"',
        vel: "VBT 0.90 m/s",
        load: "Target VBT",
        note: "Bloccaggio all'incastro e controllo bacino in eccentrica",
        matrix: {
          zone: "Full Body — Triple Extension",
          muscles: "Catena Posteriore, Spalle",
          stance: "2 Gambe → Split Step",
          loadType: "Potenza Balistica VBT",
          torsion: "Stabilizzazione",
        },
      },
      {
        id: "B.2",
        name: '["T"] Corsa Laterale con Elastico in Vita e Recupero Pallina a 3 m',
        setup: "Resistenza elastica laterale + stimolo reattivo su pallina",
        sets: "3",
        reps: "6",
        rest: '90"',
        vel: "Max",
        load: "Esplosivo",
        note: "Tipo Carico: Esplosivo — primo passo radente e riassetto rapido",
        matrix: {
          zone: "Transfer Specifico Campo",
          muscles: "Abduttori, Adduttori, Polpacci",
          stance: "Appoggi Dinamici",
          loadType: "Esplosivo / Reattivo",
          torsion: "Cambio Direzione",
        },
      },
    ],
  },
  {
    code: "SUPERSET C",
    theme: "Stabilità Overhead & Core Rotazionale",
    exercises: [
      {
        id: "C.1",
        name: "Dead Snatch Alternato 1 KB Bottoms Up",
        setup: "Kettlebell singola in presa Bottoms Up",
        sets: "3",
        reps: "4 / lato",
        rest: '10"',
        vel: "100%",
        load: "KB Singola",
        note: "Atterraggio in divaricata sagittale con controllo scapolare",
        matrix: {
          zone: "Spalla Overhead + Core",
          muscles: "Cuffia Rotatori, Deltoide, Glutei",
          stance: "Divaricata Sagittale · 1 Braccio",
          loadType: "Stabilità Dinamica",
          torsion: "Anti-Rotazione",
        },
      },
      {
        id: "C.2",
        name: '["T"] Ricezione e Lancio Palla Medica (5 kg)',
        setup: "Palla medica 5 kg — sequenza dinamica laterale",
        sets: "3",
        reps: "4 / lato",
        rest: '90"',
        vel: "100%",
        load: "MedBall 5 kg",
        note: "Con torsioni: passi laterali rapidi, rilascio/ripresa pallina e lancio immediato",
        matrix: {
          zone: "Core Rotazionale — Transfer",
          muscles: "Obliqui, Anche, Catena Crociata",
          stance: "Appoggi Laterali · 2 Braccia",
          loadType: "Balistico Rotazionale",
          torsion: "Con Torsioni",
        },
      },
    ],
  },
];

export function DeliverablesShowcase() {
  const [mainTab, setMainTab] = useState<MainTab>("dossier");
  const [dossierTab, setDossierTab] = useState<DossierSubTab>("radar");
  const [analyticsTab, setAnalyticsTab] = useState<AnalyticsSubTab>("acwr");

  return (
    <section
      id="deliverable"
      className="relative scroll-mt-24 border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            I DELIVERABLE MOV3 // DAL DATO GREZZO ALLA DECISIONE OPERATIVA
          </p>
          <h2 className="mt-2.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Cosa Ricevi Concretamente: Report Certificati, Portale &amp; Schede
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Esplora in anteprima interattiva i tre output operativi consegnati a
            Club, Studi Fisioterapici partner e Atleti (profili demo
            anonimizzati).
          </p>
        </div>

        {/* 3 Main Tabs */}
        <div
          role="tablist"
          aria-label="Deliverable MOV3"
          className="mt-8 grid grid-cols-1 gap-3 md:grid-cols-3"
        >
          {(
            [
              {
                id: "dossier" as const,
                icon: FileText,
                kicker: "TAB 01 // MOV3 ASSESSMENT → PDF",
                title: "Dossier Clinico-Funzionale (58 p.)",
              },
              {
                id: "analytics" as const,
                icon: BarChart3,
                kicker: "TAB 02 // AREA CLIENTI WEB",
                title: "Portale MOV3 Analytics",
              },
              {
                id: "sc" as const,
                icon: Dumbbell,
                kicker: "TAB 03 // GYMOV3 → PDF",
                title: "Programmazione S&C & VBT",
              },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            const active = mainTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setMainTab(tab.id)}
                className={`flex items-center gap-3.5 rounded-2xl border p-4 text-left transition-all ${
                  active
                    ? "border-[#185CFF] bg-[#0B1528] text-white shadow-[0_10px_28px_rgba(11,21,40,0.16)]"
                    : "border-slate-200 bg-white text-slate-800 hover:border-[#185CFF]/50"
                }`}
              >
                <div
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    active
                      ? "bg-[#185CFF] text-white"
                      : "bg-[#F4F7FF] text-[#185CFF]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <p
                    className={`font-mono text-[10px] font-bold uppercase tracking-wider ${
                      active ? "text-[#E6FF00]" : "text-[#185CFF]"
                    }`}
                  >
                    {tab.kicker}
                  </p>
                  <p className="mt-0.5 truncate text-sm font-extrabold">
                    {tab.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* ================================================================ */}
        {/* TAB 1 CONTENT — DOSSIER CLINICO-FUNZIONALE                       */}
        {/* ================================================================ */}
        {mainTab === "dossier" && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
            {/* Top Bar */}
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-[#0B1528] px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E6FF00]">
                  REPORT PDF CERTIFICATO · FINO A 58 PAGINE · HUMAN-IN-THE-LOOP
                </p>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Elaborato tramite piattaforma interna proprietaria{" "}
                  <strong className="text-white">MOV3 Assessment</strong> ·
                  Profilo Demo:{" "}
                  <strong className="text-white">
                    Atleta 1 (Tennis, 22 anni, 182 cm, 76 kg)
                  </strong>
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-500/15 px-3 py-1 font-mono text-[10px] font-bold text-emerald-300">
                <ShieldCheck className="h-3.5 w-3.5" />
                M0V3 VERIFIED DATA
              </span>
            </div>

            {/* Mini-tabs */}
            <div className="flex flex-wrap gap-2 border-b border-slate-200 bg-[#F8FAFC] px-5 py-3 sm:px-6">
              {(
                [
                  ["radar", "1. Quadro Esecutivo & Performance Radar (74/100)"],
                  ["asymmetry", "2. Mappa Asimmetrie Bilaterali (L ◄ 0 ► R)"],
                  ["field", "3. M0V3 Test (6 Round + 7 CMJ) & Indici Proprietari"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setDossierTab(id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                    dossierTab === id
                      ? "border-[#185CFF] bg-[#185CFF] text-white"
                      : "border-slate-200 bg-white text-slate-700 hover:border-[#185CFF]/50 hover:text-[#185CFF]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-7">
              {dossierTab === "radar" && (
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
                  {/* Pentagon Radar SVG */}
                  <div className="flex flex-col items-center rounded-2xl border border-slate-200 bg-[#0B1528] p-5 text-white lg:col-span-5">
                    <div className="flex w-full items-center justify-between">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#60A5FA]">
                        PERFORMANCE RADAR M0V3
                      </span>
                      <span className="rounded-md bg-[#185CFF] px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                        74 / 100
                      </span>
                    </div>

                    <svg
                      viewBox="0 0 320 280"
                      className="mt-2 h-auto w-full max-w-[310px]"
                    >
                      {/* Concentric pentagon grid */}
                      {[25, 50, 75, 100].map((lvl) => {
                        const pts = PENTAGON_AXES.map((a) =>
                          polarPoint(160, 145, (lvl / 100) * 92, a.angle).join(",")
                        ).join(" ");
                        return (
                          <polygon
                            key={lvl}
                            points={pts}
                            fill="none"
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="1"
                          />
                        );
                      })}
                      {/* Axis spokes */}
                      {PENTAGON_AXES.map((a) => {
                        const [x, y] = polarPoint(160, 145, 92, a.angle);
                        return (
                          <line
                            key={a.label}
                            x1={160}
                            y1={145}
                            x2={x}
                            y2={y}
                            stroke="rgba(255,255,255,0.14)"
                            strokeWidth="1"
                          />
                        );
                      })}
                      {/* Data Polygon */}
                      <polygon
                        points={PENTAGON_AXES.map((a) =>
                          polarPoint(160, 145, (a.score / 100) * 92, a.angle).join(",")
                        ).join(" ")}
                        fill="rgba(24,92,255,0.34)"
                        stroke="#38BDF8"
                        strokeWidth="2.4"
                      />
                      {/* Vertices & Labels */}
                      {PENTAGON_AXES.map((a) => {
                        const [px, py] = polarPoint(
                          160,
                          145,
                          (a.score / 100) * 92,
                          a.angle
                        );
                        const [lx, ly] = polarPoint(160, 145, 114, a.angle);
                        return (
                          <g key={a.label}>
                            <circle
                              cx={px}
                              cy={py}
                              r="4"
                              fill="#E6FF00"
                              stroke="#0B1528"
                              strokeWidth="1.5"
                            />
                            <text
                              x={lx}
                              y={ly}
                              textAnchor="middle"
                              className="fill-slate-200 font-mono text-[8.5px] font-semibold"
                            >
                              {a.label}
                            </text>
                            <text
                              x={lx}
                              y={ly + 11}
                              textAnchor="middle"
                              className="fill-[#E6FF00] font-mono text-[9px] font-bold"
                            >
                              {a.score}/100
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>

                  {/* Semaforo Funzionale & Synthetic KPIs */}
                  <div className="space-y-4 lg:col-span-7">
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-amber-200 bg-amber-50/70 p-4">
                      <div>
                        <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-amber-800">
                          SEMAFORO FUNZIONALE — PROFILO DEMO ATLETA 1
                        </p>
                        <p className="mt-1 text-sm font-bold text-slate-900">
                          Base di forza solida; priorità su controllo asimmetrie
                          d&apos;impatto e rotazione interna spalla.
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <span className="rounded-full bg-amber-500 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          DA OTTIMIZZARE
                        </span>
                        <span className="rounded-full bg-rose-600 px-2.5 py-0.5 font-mono text-[10px] font-bold text-white">
                          PRIORITÀ
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {DOSSIER_KPIS.map((kpi) => (
                        <div
                          key={kpi.label}
                          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10.5px] font-semibold text-slate-500">
                              {kpi.label}
                            </span>
                            <span
                              className={`h-2 w-2 rounded-full ${
                                kpi.status === "ok"
                                  ? "bg-emerald-500"
                                  : "bg-amber-500"
                              }`}
                            />
                          </div>
                          <p className="mt-1.5 font-mono text-sm font-extrabold text-slate-900">
                            {kpi.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {dossierTab === "asymmetry" && (
                <div>
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold text-slate-900">
                      Mappa Asimmetrie Bilaterali — Sinistra (L) ◄ 0% ► Destra (R)
                    </p>
                    <div className="flex flex-wrap gap-3 font-mono text-[10.5px]">
                      <span className="inline-flex items-center gap-1.5 text-emerald-700">
                        <span className="h-2.5 w-2.5 rounded-sm bg-emerald-500" />
                        &lt;10% Ottimale
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-amber-700">
                        <span className="h-2.5 w-2.5 rounded-sm bg-amber-500" />
                        10–15% Attenzione
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-rose-700">
                        <span className="h-2.5 w-2.5 rounded-sm bg-rose-600" />
                        &gt;15% Allerta
                      </span>
                    </div>
                  </div>

                  <div className="space-y-3">
                    {ASYMMETRY_ROWS.map((row) => {
                      const barPct = Math.min(50, (row.pct / 50) * 50);
                      const color =
                        row.level === "alert"
                          ? "bg-rose-600"
                          : row.level === "warn"
                          ? "bg-amber-500"
                          : "bg-emerald-500";
                      return (
                        <div
                          key={row.test}
                          className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3"
                        >
                          <div className="mb-2 flex flex-wrap items-baseline justify-between gap-2 text-xs">
                            <span className="font-bold text-slate-900">
                              {row.test}
                            </span>
                            <span className="font-mono text-[11px] font-bold text-slate-700">
                              {row.pct.toFixed(1)}% {row.side} ·{" "}
                              <span
                                className={
                                  row.level === "alert"
                                    ? "text-rose-600"
                                    : row.level === "warn"
                                    ? "text-amber-600"
                                    : "text-emerald-600"
                                }
                              >
                                {row.note}
                              </span>
                            </span>
                          </div>

                          {/* Diverging bar track: center = 50%, ±10% at 40%/60%, ±15% at 35%/65% */}
                          <div className="relative h-5 w-full overflow-hidden rounded bg-slate-200/70">
                            {/* Threshold bands */}
                            <div
                              className="absolute inset-y-0 border-x border-amber-400/70 bg-amber-100/40"
                              style={{ left: "40%", width: "20%" }}
                            />
                            <div
                              className="absolute inset-y-0 border-x border-rose-400/70"
                              style={{ left: "35%", width: "30%" }}
                            />
                            {/* Center zero line */}
                            <div className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-slate-700" />
                            {/* Value bar */}
                            <div
                              className={`absolute inset-y-0.5 rounded-sm ${color}`}
                              style={
                                row.side === "R"
                                  ? { left: "50%", width: `${barPct}%` }
                                  : {
                                      left: `${50 - barPct}%`,
                                      width: `${barPct}%`,
                                    }
                              }
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {dossierTab === "field" && (
                <div className="space-y-6">
                  {/* 5 Proprietary Indices */}
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                    {MOV3_INDICES.map((idx) => (
                      <div
                        key={idx.code}
                        className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white"
                      >
                        <div>
                          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E6FF00]">
                            {idx.code}
                          </p>
                          <p className="mt-1 text-[11px] font-medium text-slate-300">
                            {idx.name}
                          </p>
                        </div>
                        <div className="mt-3">
                          <p className="font-mono text-2xl font-extrabold text-white">
                            {idx.r6}
                          </p>
                          <p className="font-mono text-[10px] text-[#60A5FA]">
                            {idx.avg}
                          </p>
                          <p className="mt-2 border-t border-white/10 pt-2 text-[10.5px] leading-snug text-slate-300">
                            {idx.tag}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* R.A.A. 8x15m + Clinical Roadmap */}
                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#185CFF]">
                        R.A.A. TEST 8×15m (IMU 1000 Hz + GPS 50 Hz)
                      </p>
                      <div className="mt-3 grid grid-cols-2 gap-3">
                        <div className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="font-mono text-[10px] text-slate-500">
                            IF% Velocità
                          </p>
                          <p className="mt-1 font-mono text-base font-extrabold text-emerald-700">
                            1.5% · Eccellente
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="font-mono text-[10px] text-slate-500">
                            IF% Accelerazione
                          </p>
                          <p className="mt-1 font-mono text-base font-extrabold text-amber-600">
                            13.7% · Calo Rapido
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="font-mono text-[10px] text-slate-500">
                            GAP (Acc − Vel)
                          </p>
                          <p className="mt-1 font-mono text-base font-extrabold text-slate-900">
                            +12.2%
                          </p>
                        </div>
                        <div className="rounded-lg border border-slate-200 bg-white p-3">
                          <p className="font-mono text-[10px] text-slate-500">
                            Efficiency Trend
                          </p>
                          <p className="mt-1 font-mono text-base font-extrabold text-slate-900">
                            -0.19 · Stabile
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                      <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#185CFF]">
                        ROADMAP CLINICA VALIDATA (HUMAN-IN-THE-LOOP)
                      </p>
                      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
                        <div className="rounded-lg border border-emerald-200 bg-emerald-50/50 p-3">
                          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-emerald-800">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            PUNTI DI FORZA
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                            <li>• Forza massimale IMTP (3491 N) &amp; DSI 0.75</li>
                            <li>• Core anti-rotazionale (CIR 104%)</li>
                            <li>• Tenuta velocità R.A.A. (IF% 1.5%)</li>
                          </ul>
                        </div>
                        <div className="rounded-lg border border-rose-200 bg-rose-50/50 p-3">
                          <p className="flex items-center gap-1.5 font-mono text-[10px] font-bold text-rose-800">
                            <ShieldAlert className="h-3.5 w-3.5" />
                            ASSI PRIORITARI
                          </p>
                          <ul className="mt-1.5 space-y-1 text-xs text-slate-700">
                            <li>• Asimmetria impatto DJ (41% R) &amp; TTS</li>
                            <li>• Rinforzo eccentrico spalla IR &amp; NordBord</li>
                            <li>• Esplosività ripetuta ultimi round (EDI)</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2 CONTENT — MOV3 ANALYTICS (PORTALE AREA CLIENTI WEB)        */}
        {/* ================================================================ */}
        {mainTab === "analytics" && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-[#0B1528] text-white shadow-[0_14px_38px_rgba(11,21,40,0.2)]">
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 bg-white/[0.03] px-5 py-4 sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E6FF00]">
                  PORTALE WEB AREA CLIENTI · TELEMETRIA &amp; CARICO ESTERNO
                </p>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Riservato a Club, Staff e Atleti seguiti da MOV3 · Profilo
                  Demo:{" "}
                  <strong className="text-white">
                    Atleta Pro — Circuito ATP (Demo)
                  </strong>
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#60A5FA]/35 bg-[#185CFF]/20 px-3 py-1 font-mono text-[10px] font-bold text-[#93C5FD]">
                <Activity className="h-3.5 w-3.5" />
                IMU-FIRST 1000 Hz + GPS 50 Hz
              </span>
            </div>

            {/* Mini-tabs */}
            <div className="flex flex-wrap gap-2 border-b border-white/10 bg-white/[0.02] px-5 py-3 sm:px-6">
              {(
                [
                  ["acwr", '1. Profilo Esagonale ACWR & "Before Tomorrow"'],
                  ["battery", "2. Batteria M0V3 (LSI 0–100%) & Scudo 28gg"],
                  ["clinical", "3. Lente Clinica Multi-Corsia + Gym 70/30"],
                ] as const
              ).map(([id, label]) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setAnalyticsTab(id)}
                  className={`rounded-lg border px-3 py-1.5 font-mono text-[11px] font-semibold transition-colors ${
                    analyticsTab === id
                      ? "border-[#185CFF] bg-[#185CFF] text-white"
                      : "border-white/15 bg-white/5 text-slate-300 hover:border-[#60A5FA]/50 hover:text-white"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="p-5 sm:p-7">
              {analyticsTab === "acwr" && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                    {/* Hexagon ACWR SVG */}
                    <div className="flex flex-col items-center rounded-xl border border-white/10 bg-white/[0.03] p-4 lg:col-span-5">
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#60A5FA]">
                        % RAGGIUNTA VS BASELINE CRONICA (100%)
                      </p>
                      <svg
                        viewBox="0 0 320 270"
                        className="mt-2 h-auto w-full max-w-[300px]"
                      >
                        {[50, 100, 150].map((lvl) => {
                          const pts = ACWR_HEX.map((a) =>
                            polarPoint(160, 138, (lvl / 160) * 90, a.angle).join(",")
                          ).join(" ");
                          return (
                            <polygon
                              key={lvl}
                              points={pts}
                              fill="none"
                              stroke={
                                lvl === 100
                                  ? "rgba(230,255,0,0.45)"
                                  : "rgba(255,255,255,0.12)"
                              }
                              strokeDasharray={lvl === 100 ? "4 3" : undefined}
                              strokeWidth={lvl === 100 ? "1.4" : "1"}
                            />
                          );
                        })}
                        <polygon
                          points={ACWR_HEX.map((a) =>
                            polarPoint(
                              160,
                              138,
                              (Math.min(160, a.pct) / 160) * 90,
                              a.angle
                            ).join(",")
                          ).join(" ")}
                          fill="rgba(24,92,255,0.36)"
                          stroke="#38BDF8"
                          strokeWidth="2.4"
                        />
                        {ACWR_HEX.map((a) => {
                          const [px, py] = polarPoint(
                            160,
                            138,
                            (Math.min(160, a.pct) / 160) * 90,
                            a.angle
                          );
                          const [lx, ly] = polarPoint(160, 138, 112, a.angle);
                          return (
                            <g key={a.label}>
                              <circle cx={px} cy={py} r="3.5" fill="#E6FF00" />
                              <text
                                x={lx}
                                y={ly}
                                textAnchor="middle"
                                className="fill-slate-200 font-mono text-[8.5px]"
                              >
                                {a.label}
                              </text>
                              <text
                                x={lx}
                                y={ly + 11}
                                textAnchor="middle"
                                className="fill-[#E6FF00] font-mono text-[9px] font-bold"
                              >
                                {a.pct}%
                              </text>
                            </g>
                          );
                        })}
                      </svg>
                    </div>

                    {/* 3 Lateral KPIs + Before Tomorrow Bars */}
                    <div className="space-y-5 lg:col-span-7">
                      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                        <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3.5">
                          <p className="font-mono text-[10px] uppercase text-emerald-300">
                            Indice Volume
                          </p>
                          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                            118%
                          </p>
                          <p className="font-mono text-[10px] text-emerald-200">
                            Optimal Zone (80–125%)
                          </p>
                        </div>
                        <div className="rounded-xl border border-amber-400/30 bg-amber-500/10 p-3.5">
                          <p className="font-mono text-[10px] uppercase text-amber-300">
                            Indice Alta Intensità
                          </p>
                          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                            141%
                          </p>
                          <p className="font-mono text-[10px] text-amber-200">
                            High Zone (125–150%)
                          </p>
                        </div>
                        <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3.5">
                          <p className="font-mono text-[10px] uppercase text-emerald-300">
                            Work Rate
                          </p>
                          <p className="mt-1 font-mono text-2xl font-extrabold text-white">
                            108%
                          </p>
                          <p className="font-mono text-[10px] text-emerald-200">
                            Optimal Zone
                          </p>
                        </div>
                      </div>

                      <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
                        <p className="mb-3 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#60A5FA]">
                          Before Tomorrow — Carico Cronico (7gg vs Media 28gg)
                        </p>
                        <div className="space-y-2.5">
                          {BEFORE_TOMORROW_ROWS.map((r) => (
                            <div key={r.metric} className="space-y-1">
                              <div className="flex flex-wrap justify-between gap-2 font-mono text-[11px]">
                                <span className="text-slate-200">
                                  {r.metric}
                                </span>
                                <span className="text-slate-300">
                                  7gg <strong>{r.w7}</strong> vs 28gg{" "}
                                  {r.m28} ·{" "}
                                  <strong
                                    className={
                                      r.pct >= 150
                                        ? "text-rose-400"
                                        : "text-[#E6FF00]"
                                    }
                                  >
                                    {r.pct}%
                                  </strong>
                                </span>
                              </div>
                              <div className="h-2 w-full overflow-hidden rounded-full bg-white/10">
                                <div
                                  className={`h-full rounded-full ${
                                    r.pct >= 150
                                      ? "bg-rose-500"
                                      : "bg-[#185CFF]"
                                  }`}
                                  style={{
                                    width: `${Math.min(100, (r.pct / 175) * 100)}%`,
                                  }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {analyticsTab === "battery" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono text-xs font-bold text-white">
                      Batteria M0V3 (LSI 0–100%) sovrapposta allo Scudo Cronico
                      28gg (AU/sett)
                    </p>
                    <div className="flex flex-wrap gap-2 font-mono text-[9.5px]">
                      <span className="rounded bg-emerald-500/20 px-2 py-0.5 text-emerald-300">
                        ≥82% Sweet Spot
                      </span>
                      <span className="rounded bg-amber-500/20 px-2 py-0.5 text-amber-300">
                        Accumulo / Decoupling
                      </span>
                      <span className="rounded bg-purple-500/20 px-2 py-0.5 text-purple-300">
                        Deplezione Torneo
                      </span>
                      <span className="rounded bg-rose-500/20 px-2 py-0.5 text-rose-300">
                        Overload / Rischio
                      </span>
                      <span className="rounded bg-sky-500/20 px-2 py-0.5 text-sky-300">
                        Taper / Off-Season
                      </span>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#071020] p-3">
                    <svg
                      viewBox="0 0 680 240"
                      className="h-auto w-full min-w-[500px]"
                    >
                      {/* Vertical traffic-light phase bands */}
                      <rect x="44" y="18" width="120" height="180" fill="rgba(16,185,129,0.12)" />
                      <rect x="164" y="18" width="120" height="180" fill="rgba(245,158,11,0.12)" />
                      <rect x="284" y="18" width="120" height="180" fill="rgba(168,85,247,0.14)" />
                      <rect x="404" y="18" width="110" height="180" fill="rgba(244,63,94,0.14)" />
                      <rect x="514" y="18" width="146" height="180" fill="rgba(56,189,248,0.12)" />

                      {/* Chronic 28d Shield Area */}
                      <path
                        d="M 44 160 L 110 142 L 180 124 L 250 108 L 320 116 L 390 104 L 460 112 L 540 128 L 660 135 L 660 198 L 44 198 Z"
                        fill="rgba(56,189,248,0.22)"
                        stroke="#38BDF8"
                        strokeWidth="1.5"
                      />

                      {/* White LSI Battery Curve */}
                      <path
                        d="M 44 52 L 110 46 L 180 68 L 250 86 L 320 114 L 390 128 L 460 148 L 540 94 L 610 62 L 660 54"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="3"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Sweet spot 82% dashed reference */}
                      <line
                        x1="44"
                        y1="56"
                        x2="660"
                        y2="56"
                        stroke="rgba(230,255,0,0.45)"
                        strokeDasharray="5 4"
                      />
                      <text
                        x="654"
                        y="51"
                        textAnchor="end"
                        className="fill-[#E6FF00] font-mono text-[9px] font-bold"
                      >
                        Sweet Spot ≥82%
                      </text>

                      {/* Y ticks */}
                      {[
                        { y: 24, t: "100%" },
                        { y: 108, t: "50%" },
                        { y: 194, t: "0%" },
                      ].map((tick) => (
                        <text
                          key={tick.t}
                          x="38"
                          y={tick.y}
                          textAnchor="end"
                          className="fill-slate-400 font-mono text-[9px]"
                        >
                          {tick.t}
                        </text>
                      ))}

                      {/* X labels */}
                      {[
                        { x: 104, t: "Pre-Season" },
                        { x: 224, t: "Blocco Carico" },
                        { x: 344, t: "Torneo ATP 1" },
                        { x: 459, t: "Picco Back-to-Back" },
                        { x: 587, t: "Taper & Recupero" },
                      ].map((lbl) => (
                        <text
                          key={lbl.t}
                          x={lbl.x}
                          y="222"
                          textAnchor="middle"
                          className="fill-slate-300 font-mono text-[9.5px]"
                        >
                          {lbl.t}
                        </text>
                      ))}
                    </svg>
                  </div>
                </div>
              )}

              {analyticsTab === "clinical" && (
                <div className="space-y-4">
                  <p className="font-mono text-xs font-bold text-white">
                    Lente Clinica Multi-Corsia — Campo GPS/sRPE + Readiness +
                    Fisioterapia + Palestra 70/30
                  </p>
                  <div className="overflow-x-auto rounded-xl border border-white/10 bg-[#071020] p-3">
                    <svg
                      viewBox="0 0 680 260"
                      className="h-auto w-full min-w-[500px]"
                    >
                      {/* Top lane title */}
                      <text x="48" y="16" className="fill-[#60A5FA] font-mono text-[9px] font-bold">
                        CORSIA SUPERIORE: TRAINING LOAD GPS + sRPE + READINESS (0–10) + FISIO
                      </text>
                      {/* Adapted Load 70% threshold */}
                      <line
                        x1="48"
                        y1="62"
                        x2="660"
                        y2="62"
                        stroke="#E6FF00"
                        strokeDasharray="5 4"
                        strokeWidth="1.3"
                      />
                      <text x="656" y="57" textAnchor="end" className="fill-[#E6FF00] font-mono text-[8.5px]">
                        Tetto Clinico 70%
                      </text>

                      {/* GPS / sRPE Bars */}
                      {[72, 92, 64, 108, 96, 52, 84, 78, 90, 60].map((h, i) => {
                        const x = 62 + i * 58;
                        return (
                          <g key={i}>
                            <rect
                              x={x}
                              y={140 - h * 0.95}
                              width="26"
                              height={h * 0.95}
                              rx="3"
                              fill="#185CFF"
                              fillOpacity="0.78"
                            />
                            {/* Physio markers on sessions 2, 5, 8 */}
                            {(i === 2 || i === 5 || i === 8) && (
                              <circle
                                cx={x + 13}
                                cy={148}
                                r="4.5"
                                fill="#10B981"
                              />
                            )}
                          </g>
                        );
                      })}

                      {/* Purple Readiness Curve */}
                      <path
                        d="M 75 56 L 133 48 L 191 66 L 249 78 L 307 72 L 365 54 L 423 50 L 481 58 L 539 46 L 597 44"
                        fill="none"
                        stroke="#C084FC"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                      />

                      {/* Divider */}
                      <line x1="48" y1="164" x2="660" y2="164" stroke="rgba(255,255,255,0.14)" />
                      <text x="48" y="180" className="fill-slate-300 font-mono text-[9px] font-bold">
                        CORSIA INFERIORE: CARICO PALESTRA GYM (70% BLOCCO PRIMARIO + 30% COMPLEMENTARE)
                      </text>

                      {[44, 0, 52, 0, 48, 36, 0, 50, 0, 42].map((gVal, i) => {
                        const x = 62 + i * 58;
                        const h70 = gVal * 0.7;
                        const h30 = gVal * 0.3;
                        return (
                          <g key={i}>
                            {gVal > 0 && (
                              <>
                                <rect
                                  x={x}
                                  y={242 - h70}
                                  width="26"
                                  height={h70}
                                  rx="2"
                                  fill="#38BDF8"
                                />
                                <rect
                                  x={x}
                                  y={242 - h70 - h30 - 2}
                                  width="26"
                                  height={h30}
                                  rx="2"
                                  fill="#E6FF00"
                                  fillOpacity="0.85"
                                />
                              </>
                            )}
                            <text
                              x={x + 13}
                              y={256}
                              textAnchor="middle"
                              className="fill-slate-400 font-mono text-[8.5px]"
                            >
                              G{i + 1}
                            </text>
                          </g>
                        );
                      })}
                    </svg>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3 CONTENT — PROGRAMMAZIONE S&C INDIVIDUALIZZATA (GYMOV3)     */}
        {/* ================================================================ */}
        {mainTab === "sc" && (
          <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-[0_8px_30px_rgba(15,23,42,0.06)]">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-[#0B1528] px-5 py-4 text-white sm:flex-row sm:items-center sm:px-6">
              <div>
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#E6FF00]">
                  SCHEDA PDF TECNICA · GYMOV3 ENGINE · VBT &amp; TRANSFER
                </p>
                <p className="mt-1 text-xs text-slate-300 sm:text-sm">
                  Elaborata tramite motore interno proprietario{" "}
                  <strong className="text-white">GyMov3</strong> · Profilo Demo:{" "}
                  <strong className="text-white">
                    Atleta Agonista — Tennis
                  </strong>
                </p>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#60A5FA]/35 bg-[#185CFF]/20 px-3 py-1 font-mono text-[10px] font-bold text-[#93C5FD]">
                <Gauge className="h-3.5 w-3.5" />
                3 SUPERSET · PRESCRIZIONE VBT
              </span>
            </div>

            <div className="space-y-6 p-5 sm:p-7">
              {SUPERSETS.map((sup) => (
                <div
                  key={sup.code}
                  className="overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-slate-100/80 px-4 py-2.5">
                    <span className="font-mono text-xs font-extrabold text-[#185CFF]">
                      {sup.code}
                    </span>
                    <span className="text-xs font-bold text-slate-800">
                      {sup.theme}
                    </span>
                  </div>

                  <div className="divide-y divide-slate-200">
                    {sup.exercises.map((ex) => (
                      <div key={ex.id} className="bg-white p-4">
                        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
                          <div className="max-w-xl">
                            <div className="flex items-center gap-2">
                              <span className="rounded bg-[#0B1528] px-2 py-0.5 font-mono text-[11px] font-bold text-[#E6FF00]">
                                {ex.id}
                              </span>
                              <h4 className="text-sm font-extrabold text-slate-900 sm:text-base">
                                {ex.name}
                              </h4>
                            </div>
                            <p className="mt-1 text-xs text-slate-600">
                              {ex.setup}
                            </p>
                            <p className="mt-2 rounded-lg border border-[#185CFF]/20 bg-[#F4F7FF] px-3 py-1.5 text-xs text-slate-800">
                              <strong className="font-mono text-[10.5px] text-[#185CFF]">
                                NOTE COACH:
                              </strong>{" "}
                              {ex.note}
                            </p>
                          </div>

                          {/* Parameters Grid */}
                          <div className="grid shrink-0 grid-cols-3 gap-2 sm:grid-cols-5">
                            {[
                              ["SETS", ex.sets],
                              ["REPS", ex.reps],
                              ["REST", ex.rest],
                              ["VEL./VBT", ex.vel],
                              ["CARICO", ex.load],
                            ].map(([k, v]) => (
                              <div
                                key={k}
                                className="rounded-lg border border-slate-200 bg-[#F8FAFC] px-2.5 py-2 text-center"
                              >
                                <p className="font-mono text-[9px] font-bold text-slate-400">
                                  {k}
                                </p>
                                <p className="mt-0.5 font-mono text-[11px] font-extrabold text-slate-900">
                                  {v}
                                </p>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Biomechanical Matrix Pills */}
                        <div className="mt-3 flex flex-wrap gap-1.5 border-t border-slate-100 pt-3 font-mono text-[10px] text-slate-600">
                          <span className="rounded border border-slate-200 bg-[#F8FAFC] px-2 py-0.5">
                            <strong>Target:</strong> {ex.matrix.zone}
                          </span>
                          <span className="rounded border border-slate-200 bg-[#F8FAFC] px-2 py-0.5">
                            <strong>Muscoli:</strong> {ex.matrix.muscles}
                          </span>
                          <span className="rounded border border-slate-200 bg-[#F8FAFC] px-2 py-0.5">
                            <strong>Appoggi:</strong> {ex.matrix.stance}
                          </span>
                          <span className="rounded border border-slate-200 bg-[#F8FAFC] px-2 py-0.5">
                            <strong>Carico:</strong> {ex.matrix.loadType}
                          </span>
                          <span className="rounded border border-slate-200 bg-[#F8FAFC] px-2 py-0.5">
                            <strong>Torsioni:</strong> {ex.matrix.torsion}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Bottom CTA */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-200 bg-white px-5 py-4">
          <p className="text-xs text-slate-600 sm:text-sm">
            Vuoi ricevere un esempio di protocollo applicato al tuo Club, Studio
            Fisioterapico o Atleta?
          </p>
          <Link
            href="/contatti?tema=valutazione-funzionale"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#185CFF] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#1045D1]"
          >
            Richiedi una Valutazione
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}

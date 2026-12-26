"use client";

import { useState } from "react";
import { ResearchChartShell } from "./ChartPrimitives";

const DATASET_TAG =
  "Critical Review Fisiologia & Monitoring · 14 Studi Peer-Reviewed";
const SOURCE_CAPTION =
  "Fonte: Critical Review MOV3 Project S.r.l. — Letteratura Peer-Reviewed (2026)";

/* -------------------------------------------------------------------------- */
/* CHART 1 — Tetto Individuale VO2max (6–8 sett.) vs Adattamenti Periferici   */
/* -------------------------------------------------------------------------- */
export function Chart1Vo2MaxCeiling() {
  const [showPeripheral, setShowPeripheral] = useState(true);

  const weeks = ["S0", "S2", "S4", "S6", "S8", "S12", "S18", "S24", "S32"];
  // 3 entry profiles converging on the same individual VO2max ceiling (~100%) by Week 6-8
  const decond = [86, 92, 96, 98.8, 99.5, 99.8, 99.2, 99.6, 99.4];
  const standard = [92, 95.5, 98, 99.3, 99.8, 100.0, 99.5, 99.8, 99.7];
  const specific = [95, 97.5, 99.1, 99.8, 100.0, 100.1, 99.9, 100.2, 100.0];
  // Peripheral / Neuromuscular adaptations (anaerobic threshold +10-14%, braking economy, PCr)
  const peripheral = [88, 92, 96, 100, 103.5, 107.2, 110.5, 112.4, 113.8];

  const getX = (i: number) => 56 + (i / (weeks.length - 1)) * 524;
  const getY = (v: number) => 186 - ((v - 82) / 36) * 154;

  const toPoints = (arr: number[]) =>
    arr.map((v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`).join(" ");

  return (
    <ResearchChartShell
      code="1"
      title='Il "Tetto Individuale" del VO₂max (6–8 Settimane) vs Adattamenti Periferici Continui'
      subtitle="3 profili di ingresso post-off-season convergono sul medesimo asintoto genetico di VO₂max entro 6–8 settimane (oscillazioni 3%–6%), mentre soglia anaerobica ed efficienza neuromuscolare continuano a progredire (+10%–14%)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <button
          type="button"
          onClick={() => setShowPeripheral((p) => !p)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
            showPeripheral
              ? "border-[#185CFF] bg-[#185CFF] text-white"
              : "border-slate-200 bg-white text-slate-600"
          }`}
        >
          {showPeripheral
            ? "Confronto Adattamenti Periferici ON"
            : "Mostra Adattamenti Periferici"}
        </button>
      }
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-[#0B1528] p-4">
        <svg viewBox="0 0 610 220" className="w-full min-w-[490px]">
          {/* Pre-season convergence window S0..S8 */}
          <rect
            x={getX(0)}
            y="24"
            width={getX(4) - getX(0)}
            height="162"
            fill="#38BDF8"
            opacity="0.08"
          />
          <text
            x={(getX(0) + getX(4)) / 2}
            y="38"
            textAnchor="middle"
            fill="#38BDF8"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            FINESTRA PRE-SEASON (6–8 SETT.)
          </text>

          {/* Horizontal Gridlines */}
          {[85, 95, 100, 105, 110, 115].map((tick) => {
            const y = getY(tick);
            const isCeiling = tick === 100;
            return (
              <g key={tick}>
                <line
                  x1="50"
                  y1={y}
                  x2="586"
                  y2={y}
                  stroke={isCeiling ? "#F59E0B" : "#1E293B"}
                  strokeWidth={isCeiling ? "1.4" : "1"}
                  strokeDasharray={isCeiling ? "5 4" : "3 3"}
                />
                <text
                  x="44"
                  y={y + 3}
                  textAnchor="end"
                  fill={isCeiling ? "#FBBF24" : "#94A3B8"}
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {tick}%
                </text>
              </g>
            );
          })}

          <text
            x="582"
            y={getY(100) + 12}
            textAnchor="end"
            fill="#FBBF24"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            TETTO INDIVIDUALE VO₂max (PLATEAU STAGIONALE)
          </text>

          {/* 3 VO2max profiles */}
          <polyline
            fill="none"
            stroke="#94A3B8"
            strokeWidth="2"
            strokeDasharray="4 3"
            points={toPoints(decond)}
          />
          <polyline
            fill="none"
            stroke="#38BDF8"
            strokeWidth="2.2"
            points={toPoints(standard)}
          />
          <polyline
            fill="none"
            stroke="#F59E0B"
            strokeWidth="2.2"
            points={toPoints(specific)}
          />

          {/* Peripheral / Neuromuscular curve */}
          {showPeripheral && (
            <>
              <polyline
                fill="none"
                stroke="#34D399"
                strokeWidth="3"
                points={toPoints(peripheral)}
              />
              {peripheral.map((v, i) => (
                <circle
                  key={`p-${i}`}
                  cx={getX(i)}
                  cy={getY(v)}
                  r="3.5"
                  fill="#34D399"
                />
              ))}
              <text
                x={getX(8) - 4}
                y={getY(113.8) - 8}
                textAnchor="end"
                fill="#34D399"
                fontSize="9"
                fontWeight="700"
                fontFamily="monospace"
              >
                Soglia &amp; Efficienza NM (+10–14%)
              </text>
            </>
          )}

          {/* X-axis labels */}
          {weeks.map((w, i) => (
            <text
              key={w}
              x={getX(i)}
              y="204"
              textAnchor="middle"
              fill="#CBD5E1"
              fontSize="9.5"
              fontFamily="monospace"
            >
              {w}
            </text>
          ))}
        </svg>

        <div className="mt-2 flex flex-wrap gap-4 font-mono text-[10px] text-slate-300">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-slate-400" />
            VO₂max Rientro De-Condizionato
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
            VO₂max Mantenimento Standard
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
            VO₂max Protocollo Specifico
          </span>
          {showPeripheral && (
            <span className="inline-flex items-center gap-1.5 font-bold text-emerald-300">
              <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
              Soglia Anaerobica, Economia Frenate &amp; PCr
            </span>
          )}
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 2 — Simulazione Cinetica 90s: Potenza Istantanea vs HR Lag           */
/* -------------------------------------------------------------------------- */
export function Chart2HrKineticLag() {
  const [heatStress, setHeatStress] = useState(false);

  // 90 seconds sampled every 2s -> 46 points
  const pts = Array.from({ length: 46 }, (_, i) => {
    const t = i * 2;
    const inRally =
      (t >= 6 && t <= 14) || (t >= 38 && t <= 46) || (t >= 70 && t <= 78);
    const power = inRally ? 56 : 3.5;

    // Smoothed delayed HR model (tau ~25s) peaking AFTER each rally
    let hrBase = 122;
    if (t < 8) hrBase = 122;
    else if (t <= 20) hrBase = 122 + ((t - 8) / 12) * 28;
    else if (t <= 38) hrBase = 150 - ((t - 20) / 18) * 14;
    else if (t <= 52) hrBase = 136 + ((t - 38) / 14) * 24;
    else if (t <= 70) hrBase = 160 - ((t - 52) / 18) * 12;
    else if (t <= 84) hrBase = 148 + ((t - 70) / 14) * 20;
    else hrBase = 168 - ((t - 84) / 6) * 5;

    const hrDrift = heatStress ? hrBase + 15 + (t / 90) * 4 : hrBase;
    return { t, power, hr: hrDrift };
  });

  const getX = (t: number) => 48 + (t / 90) * 536;
  const getYPower = (p: number) => 176 - (p / 65) * 142;
  const getYHr = (bpm: number) => 176 - ((bpm - 105) / 90) * 142;

  const powerPath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${getX(p.t).toFixed(1)} ${getYPower(p.power).toFixed(1)}`)
    .join(" ");

  const hrPath = pts
    .map((p, i) => `${i === 0 ? "M" : "L"} ${getX(p.t).toFixed(1)} ${getYHr(p.hr).toFixed(1)}`)
    .join(" ");

  return (
    <ResearchChartShell
      code="2"
      title="Simulazione Cinetica su 90 Secondi: Potenza Istantanea (>50 W/kg) vs Ritardo Cardiaco (HR Lag)"
      subtitle="3 scambi esplosivi da 8 s separati da 24 s di pausa: la FC (τ ≈ 20–30 s) raggiunge il picco durante il recupero passivo, sfasata rispetto allo sforzo meccanico reale"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <button
          type="button"
          onClick={() => setHeatStress((v) => !v)}
          className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition-colors ${
            heatStress
              ? "border-rose-500 bg-rose-600 text-white"
              : "border-slate-200 bg-white text-slate-700 hover:bg-slate-50"
          }`}
        >
          {heatStress
            ? "Calore & Stress Punteggio (+15 bpm) ON"
            : "Simula Calore / Stress Punteggio (+15 bpm)"}
        </button>
      }
    >
      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <svg viewBox="0 0 610 212" className="w-full min-w-[490px]">
          {/* Rally shaded columns */}
          {[
            { s: 6, e: 14, label: "Scambio 1 (8s)" },
            { s: 38, e: 46, label: "Scambio 2 (8s)" },
            { s: 70, e: 78, label: "Scambio 3 (8s)" },
          ].map((r) => (
            <g key={r.label}>
              <rect
                x={getX(r.s)}
                y="24"
                width={getX(r.e) - getX(r.s)}
                height="152"
                fill="#185CFF"
                opacity="0.1"
              />
              <text
                x={(getX(r.s) + getX(r.e)) / 2}
                y="18"
                textAnchor="middle"
                fill="#185CFF"
                fontSize="8.5"
                fontWeight="700"
                fontFamily="monospace"
              >
                {r.label}
              </text>
            </g>
          ))}

          {/* Gridlines */}
          {[0, 20, 40, 60].map((w) => (
            <g key={w}>
              <line
                x1="48"
                y1={getYPower(w)}
                x2="584"
                y2={getYPower(w)}
                stroke="#E2E8F0"
                strokeDasharray="3 3"
              />
              <text
                x="42"
                y={getYPower(w) + 3}
                textAnchor="end"
                fill="#185CFF"
                fontSize="8.5"
                fontFamily="monospace"
              >
                {w}W
              </text>
            </g>
          ))}

          {/* Right Y axis BPM */}
          {[120, 150, 180].map((bpm) => (
            <text
              key={bpm}
              x="590"
              y={getYHr(bpm) + 3}
              textAnchor="start"
              fill="#E11D48"
              fontSize="8.5"
              fontFamily="monospace"
            >
              {bpm}
            </text>
          ))}

          {/* Mechanical Power Curve */}
          <path
            d={powerPath}
            fill="none"
            stroke="#185CFF"
            strokeWidth="2.4"
          />

          {/* HR Curve */}
          <path
            d={hrPath}
            fill="none"
            stroke="#E11D48"
            strokeWidth="2.8"
          />

          {/* Phase lag callout */}
          <text
            x={getX(22)}
            y={getYHr(heatStress ? 168 : 152) - 8}
            textAnchor="middle"
            fill="#BE123C"
            fontSize="8.5"
            fontWeight="700"
            fontFamily="monospace"
          >
            Picco FC in pausa! (Lag)
          </text>

          {/* X-axis seconds */}
          {[0, 15, 30, 45, 60, 75, 90].map((sec) => (
            <text
              key={sec}
              x={getX(sec)}
              y="194"
              textAnchor="middle"
              fill="#64748B"
              fontSize="9"
              fontFamily="monospace"
            >
              {sec}s
            </text>
          ))}
        </svg>

        <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
          <div className="flex flex-wrap gap-4 font-mono">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#185CFF]">
              <span className="h-2.5 w-2.5 rounded-sm bg-[#185CFF]" />
              Potenza Meccanica / Metabolica (W/kg)
            </span>
            <span className="inline-flex items-center gap-1.5 font-semibold text-rose-700">
              <span className="h-2.5 w-2.5 rounded-sm bg-rose-600" />
              Frequenza Cardiaca (bpm{heatStress ? " · +15 bpm Drift" : ""})
            </span>
          </div>
          {heatStress && (
            <span className="font-mono text-[10px] font-bold text-rose-700">
              Output meccanico identico, ma FC spostata di +15–19 bpm
            </span>
          )}
        </div>
      </div>
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 3 — HRV Spot (r = -0,02) vs Media Mobile 7gg + Matrice PRO/CONTRO    */
/* -------------------------------------------------------------------------- */
type Chart3Tab = "trend" | "procons";

// 28 days deterministic daily Ln rMSSD (high biological CV ~8%) + 7-day rolling mean
const DAILY_HRV = [
  4.35, 3.82, 4.48, 4.1, 4.52, 3.78, 4.3, 4.45, 3.92, 4.38, 4.22, 4.55, 3.88,
  4.28, 4.18, 3.75, 4.02, 3.62, 3.55, 3.72, 3.48, 3.58, 3.82, 4.08, 4.25, 4.42,
  4.12, 4.36,
];

const ROLLING_7D = DAILY_HRV.map((_, i) => {
  const start = Math.max(0, i - 6);
  const slice = DAILY_HRV.slice(start, i + 1);
  return slice.reduce((a, b) => a + b, 0) / slice.length;
});

export function Chart3HrvDailyCompliance() {
  const [tab, setTab] = useState<Chart3Tab>("trend");

  const getX = (i: number) => 52 + (i / (DAILY_HRV.length - 1)) * 532;
  const getY = (v: number) => 182 - ((v - 3.3) / 1.45) * 148;

  return (
    <ResearchChartShell
      code="3"
      title="HRV Wearable PPG: Rumore Giornaliero Spot (r = −0,02) vs Media Mobile 7gg su Baseline 60gg"
      subtitle="Solo la registrazione quotidiana continua (5–7 gg/sett) filtrata a 7 giorni nella banda SWC individuale distingue vere derive autonomiche dal rumore biologico quotidiano (CV 6,8%–10,1%)"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
      controls={
        <div className="inline-flex rounded-lg border border-slate-200 bg-white p-0.5 text-xs font-medium">
          <button
            type="button"
            onClick={() => setTab("trend")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              tab === "trend"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            Trend 7gg vs Spot
          </button>
          <button
            type="button"
            onClick={() => setTab("procons")}
            className={`rounded-md px-2.5 py-1 transition-colors ${
              tab === "procons"
                ? "bg-[#185CFF] text-white"
                : "text-slate-600 hover:bg-slate-50"
            }`}
          >
            PRO vs CONTRO Wearable
          </button>
        </div>
      }
    >
      {tab === "trend" ? (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-[#0B1528] p-4">
          <svg viewBox="0 0 610 212" className="w-full min-w-[490px]">
            {/* 60-day SWC Normal Corridor (4.00 - 4.40) */}
            <rect
              x="52"
              y={getY(4.4)}
              width="532"
              height={getY(4.0) - getY(4.4)}
              fill="#10B981"
              opacity="0.16"
            />
            <text
              x="580"
              y={getY(4.4) + 12}
              textAnchor="end"
              fill="#34D399"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              BANDA NORMALE INDIVIDUALE 60gg (BASELINE ± SWC)
            </text>

            {/* Y ticks */}
            {[3.5, 3.8, 4.1, 4.4, 4.7].map((v) => (
              <g key={v}>
                <line
                  x1="52"
                  y1={getY(v)}
                  x2="584"
                  y2={getY(v)}
                  stroke="#1E293B"
                  strokeDasharray="3 3"
                />
                <text
                  x="44"
                  y={getY(v) + 3}
                  textAnchor="end"
                  fill="#94A3B8"
                  fontSize="9"
                  fontFamily="monospace"
                >
                  {v.toFixed(1).replace(".", ",")}
                </text>
              </g>
            ))}

            {/* Noisy daily line + dots */}
            <polyline
              fill="none"
              stroke="#64748B"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
              points={DAILY_HRV.map(
                (v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`
              ).join(" ")}
            />
            {DAILY_HRV.map((v, i) => (
              <circle
                key={`d-${i}`}
                cx={getX(i)}
                cy={getY(v)}
                r="3.2"
                fill={v < 4.0 ? "#FB7185" : "#94A3B8"}
                opacity="0.85"
              />
            ))}

            {/* 7-day rolling mean */}
            <polyline
              fill="none"
              stroke="#38BDF8"
              strokeWidth="3"
              points={ROLLING_7D.map(
                (v, i) => `${getX(i).toFixed(1)},${getY(v).toFixed(1)}`
              ).join(" ")}
            />

            {/* True systemic drift annotation */}
            <text
              x={getX(20)}
              y={getY(3.52) + 14}
              textAnchor="middle"
              fill="#FDA4AF"
              fontSize="8.5"
              fontWeight="700"
              fontFamily="monospace"
            >
              Vera deriva sistemica (7gg &lt; SWC)
            </text>
            <text
              x={getX(5)}
              y={getY(3.78) + 14}
              textAnchor="middle"
              fill="#94A3B8"
              fontSize="8"
              fontFamily="monospace"
            >
              Falso allarme spot (1 gg)
            </text>

            {/* X-axis days */}
            {[1, 7, 14, 21, 28].map((day) => (
              <text
                key={day}
                x={getX(day - 1)}
                y="200"
                textAnchor="middle"
                fill="#CBD5E1"
                fontSize="9"
                fontFamily="monospace"
              >
                G{day}
              </text>
            ))}
          </svg>

          <div className="mt-2 flex flex-wrap gap-4 font-mono text-[10px] text-slate-300">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-rose-400" />
              Misura Spot Giornaliera (CV 6,8–10,1% · r = −0,02)
            </span>
            <span className="inline-flex items-center gap-1.5 font-bold text-sky-300">
              <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
              Media Mobile 7gg (Ln rMSSD_7d · min. 5–7 gg/sett)
            </span>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-4">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-emerald-800">
              PRO REALI (SOLO CON CONTINUITÀ QUOTIDIANA)
            </p>
            <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-700">
              <li>
                <strong>Validità del PPG notturno a riposo:</strong> durante
                l&apos;immobilità del sonno, i sensori ottici moderni (specie al
                dito) offrono buona accuratezza su <code>FC minima</code> e{" "}
                <code>rMSSD</code> media notturna rispetto all&apos;ECG.
              </li>
              <li>
                <strong>Sentinella sistemica del SNA:</strong> il trend a 7
                giorni intercetta efficacemente incubazione virale/febbrile,
                jet-lag intercontinentale ATP, deprivazione cronica di sonno,
                disidratazione sistemica o alcol.
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-rose-200 bg-rose-50/40 p-4">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-rose-800">
              CONTRO CRITICI &amp; LIMITI DEI WEARABLE
            </p>
            <ul className="mt-3 space-y-2 text-xs leading-relaxed text-slate-700">
              <li>
                <strong>Cecità neuromuscolare:</strong> dopo 190 frenate su
                cemento, l&apos;HRV può restare &ldquo;verde&rdquo; in presenza
                di severo sovraccarico tendineo o danno eccentrico.
              </li>
              <li>
                <strong>Saturazione parasimpatica &amp; Overreaching:</strong>{" "}
                negli atleti bradicardici la curva non è lineare; stati di{" "}
                <em>functional overreaching</em> possono paradossalmente alzare
                l&apos;HRV media.
              </li>
              <li>
                <strong>Confondenti notturni &amp; Black-Box Nocebo:</strong>{" "}
                cene tardive / match serali deprimono le prime ore notturne; gli
                score proprietari 0–100% non validati inducono ansia pre-gara.
              </li>
            </ul>
          </div>
        </div>
      )}
    </ResearchChartShell>
  );
}

/* -------------------------------------------------------------------------- */
/* CHART 4 — Architettura Diagnostica Multi-Livello MOV3 (4 Pilastri)         */
/* -------------------------------------------------------------------------- */
type PillarKey = "imu" | "nm" | "perc" | "ans";

const PILLARS: Record<
  PillarKey,
  {
    code: string;
    short: string;
    title: string;
    tools: string;
    whatItSees: string;
    whatItAvoids: string;
  }
> = {
  imu: {
    code: "PILASTRO 01",
    short: "1. Carico 3D IMU",
    title: "Stress Meccanico & Eccentrico Periferico",
    tools: "Telemetria IMU Triassiale 3D + Potenza Metabolica GPS",
    whatItSees:
      "Training Load 3D, fascia esplosiva TL High (>1,5 g), decelerazioni intense (High Decel) e ACWR specifico su base cronica 28gg.",
    whatItAvoids:
      "Colma la cecità totale di Frequenza Cardiaca e HRV verso gli arresti secchi ad alto attrito e lo stress tendineo.",
  },
  nm: {
    code: "PILASTRO 02",
    short: "2. Test CMJ / Forza",
    title: "Fatica Neuromuscolare Oggettiva",
    tools: "Pedane di Forza (CMJ · metriche tempo-forza) & Dinamometria Isometrica",
    whatItSees:
      "Verifica diretta della prontezza contrattile periferica, della stiffness reattiva e delle asimmetrie bilaterali post-torneo.",
    whatItAvoids:
      "Evita di affidarsi a semafori verdi autonomici quando la catena estensoria presenta fatica miofibrillare residua.",
  },
  perc: {
    code: "PILASTRO 03",
    short: "3. Z-Score Percettivi",
    title: "Risposta Percepita Contestualizzata",
    tools: "Z-Score Intra-Individuale RPE & Sottoscale Fisiche (Body Condition · Energia)",
    whatItSees:
      "Cattura la risposta psicobiologica soggettiva e il dolore muscolare localizzato rispetto alla baseline storica del singolo atleta (Saw et al., 2016).",
    whatItAvoids:
      "Supera la fallacia delle medie di squadra e l'effetto soffitto dei punteggi compositi aggregati.",
  },
  ans: {
    code: "PILASTRO 04",
    short: "4. HRV Continua",
    title: "Omeostasi Autonomica Sistemica (Solo se Continua)",
    tools: "Dato grezzo Ln rMSSD_7d + RHR (min. 5–7 gg/sett su baseline 30–60gg)",
    whatItSees:
      "Intercetta perturbazioni sistemiche globali del SNA: jet-lag intercontinentale, incubazioni virali, deficit cronico di sonno.",
    whatItAvoids:
      "Ignora completamente i Readiness Score black-box 0–100% e le misure spot isolate prive di valore predittivo.",
  },
};

export function Chart4Mov3DiagnosticFramework() {
  const [selected, setSelected] = useState<PillarKey>("imu");
  const active = PILLARS[selected];

  return (
    <ResearchChartShell
      code="4"
      title="La Matrice Diagnostica Multi-Livello MOV3: Cosa Usare per Cosa"
      subtitle="Seleziona uno dei 4 pilastri complementari per sostituire i 'numeri magici' isolati con una triangolazione specifica"
      datasetTag={DATASET_TAG}
      sourceCaption={SOURCE_CAPTION}
    >
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {(["imu", "nm", "perc", "ans"] as PillarKey[]).map((key) => {
            const p = PILLARS[key];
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
                  {p.code}
                </span>
                <span className="mt-0.5 block">{p.short}</span>
              </button>
            );
          })}
        </div>

        <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
            {active.tools}
          </p>
          <h5 className="mt-1 text-base font-extrabold text-slate-900">
            {active.title}
          </h5>
          <div className="mt-3 grid grid-cols-1 gap-3 md:grid-cols-2">
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
              <p className="font-mono text-[10px] font-bold uppercase text-emerald-700">
                Cosa Misura con Specificità
              </p>
              <p className="mt-1">{active.whatItSees}</p>
            </div>
            <div className="rounded-lg border border-slate-200 bg-white p-3.5 text-xs leading-relaxed text-slate-700">
              <p className="font-mono text-[10px] font-bold uppercase text-rose-700">
                Bias Evitato
              </p>
              <p className="mt-1">{active.whatItAvoids}</p>
            </div>
          </div>
        </div>
      </div>
    </ResearchChartShell>
  );
}

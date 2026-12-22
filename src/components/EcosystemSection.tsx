"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Cpu,
  ShieldCheck,
  GitMerge,
  ArrowUpRight,
  LineChart,
  Layers,
  FileText,
  Download,
  CheckCircle2,
  Activity,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { KineticBackground } from "@/components/ui/KineticBackground";

const WORKFLOW_STEPS = [
  {
    step: "01",
    code: "STEP 01 // INPUT",
    title: "Acquisizione Validata",
    description:
      "Raccolta standardizzata dei segnali biomeccanici e meccanici tramite sensoristica inerziale IMU 1000 Hz, GPS 50 Hz, pedane di forza biassiali e dinamometri.",
    icon: Cpu,
  },
  {
    step: "02",
    code: "STEP 02 // AUDITING",
    title: "M0V3 Sentinel & Indici Proprietari",
    description:
      "Controllo qualità automatizzato del dato grezzo, sigillo M0V3 Verified Data ed elaborazione di metriche composite specifiche per disciplina.",
    icon: ShieldCheck,
  },
  {
    step: "03",
    code: "STEP 03 // DECISION",
    title: "Decisione Integrata",
    description:
      "Allineamento operativo continuo tra preparatore atletico, analista performance, fisioterapista e staff tecnico su priorità di lavoro e carichi.",
    icon: GitMerge,
  },
];

const ANALYTICS_MACRO_AREAS = [
  {
    code: "01",
    title: "Web-App Mobile Atleta",
    detail:
      "Check mattutino 5 pilastri (IT/EN), RPE doppio slot, benchmark ultimo allenamento e carico 7gg.",
  },
  {
    code: "02",
    title: "Carico & Telemetria",
    detail:
      "Analisi sessione/match, Batteria M0V3 LSI 0-100%, Base Cronica EWMA 28gg e bande tornei reali.",
  },
  {
    code: "03",
    title: "Readiness & Carico Interno",
    detail:
      "Allineamento tra carico meccanico esterno e risposta biologica Wellness + sRPE campo/palestra per intercettare fatica latente.",
  },
  {
    code: "04",
    title: "Test Fisici & Campo",
    detail:
      "Archivio longitudinale pedane di forza/dinamometria (CMJ, SJ, IMTP), asimmetrie Dx/Sx e M0V3 Tennis Test.",
  },
  {
    code: "05",
    title: "Clinica, RTP & Palestra",
    detail:
      "Cartella sanitaria, semaforo disponibilità con Tetto Clinico 70% Return-to-Play e ripartizione palestra GYM 70/30.",
  },
  {
    code: "06",
    title: "Operatività & M0V3 Sentinel",
    detail:
      "Ingestione CSV multi-sensore, simulatore No-GPS individualizzato e console M0V3 Sentinel 1-click.",
  },
  {
    code: "07",
    title: "Governance & Report PDF",
    detail:
      "Permessi granulari per ruolo, regia Admin multi-atleta ed export PDF con sigillo M0V3 Verified Data.",
  },
];

const TENNIS_ASSESSMENT_AREAS = [
  {
    num: "01",
    title: "Clinica, Posture Lab (5 viste, 28 parametri) & Squat Goniometrico 4×2",
    detail:
      "Analisi clinica iniziale, Posture Lab multi-planare su 5 viste (28 parametri) e valutazione cinematica goniometrica dello squat 4×2.",
  },
  {
    num: "02",
    title: "VALD ForceDecks (6 protocolli: CMJ, SJ/EUR, Drop Jump/RSI, SLJ, Land & Hold, IMTP/DSI)",
    detail:
      "Batteria completa su pedane di forza biassiali per misurare forza esplosiva, riuso elastico, reattività, controllo dell'atterraggio e forza isometrica.",
  },
  {
    num: "03",
    title: "Scudo Distrettuale & Core",
    detail:
      "NordBord per la protezione muscolo-tendinea degli ischiocrurali, DynaMo per ROM/forza spalla (GIRD) e grip, Synapse Pallof per l'indice CIR%.",
  },
  {
    num: "04",
    title: "Campo Vivo (IMU 1000 Hz + GPS 50 Hz)",
    detail:
      "R.A.A. Sprint 8×15m + M0V3 Test 6 Round + 7 CMJ Live con estrazione automatica degli indici EDI%, GRS%, TPS% e Costo PCI.",
  },
];

const TENNIS_FORMULAS = [
  {
    name: "1. M0V3 Field & Speed",
    target: "Under 12–18 · Scuole d'Élite · Raduni",
    description:
      "Screening collegiale su singola giornata per gruppi agonistici: R.A.A. Sprint 8×15m, M0V3 Test 6R + 7 CMJ Live e pedane monopodaliche SLJ/SLLAH.",
  },
  {
    name: "2. M0V3 Full Pro 360°",
    target: "ATP/WTA · ITF Junior · 2ª Cat. · RTP",
    description:
      "Batteria integrale 10 moduli Lab + Campo con Dossier integrale 44 pagine, Sintesi Coach 1 pagina e 4 Direttive Staff.",
  },
  {
    name: "3. M0V3 Season Partner",
    target: "Accademie · Team Privati · Annuale",
    description:
      "Percorso annuale su 3 verifiche stagionali (Pre, Mid, End Season) con confronto longitudinale e affiancamento allo staff del club per certificare i progressi e proteggere la continuità agonistica nei picchi tornei.",
  },
];

type EcosystemTab = "analytics" | "tennis";

export function EcosystemSection() {
  const [activeTab, setActiveTab] = useState<EcosystemTab>("analytics");

  return (
    <section
      id="metodo"
      className="relative overflow-hidden border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <KineticBackground variant="subtle" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#185CFF]">
            02 // PROPRIETARY ECOSYSTEM
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Metodo &amp; Ecosistema Proprietario
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Una pipeline scientifica riproducibile basata su piattaforme
            proprietarie interne e sul portale clienti{" "}
            <strong>MOV3 Analytics</strong>, progettata per operare direttamente
            sul campo e consegnare report clinico-funzionali certificati.
          </p>
        </div>

        {/* Operating Model Clarification Box (No Public SaaS Ambiguity) */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-2xl border border-[#185CFF]/25 bg-[#0B1528] p-5 text-white shadow-md md:grid-cols-2 sm:p-6">
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E6FF00]">
              SOFTWARE PROPRIETARI INTERNI → DELIVERABLE PDF
            </p>
            <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">
              MOV3 Assessment &amp; GyMov3 (Non SaaS self-service)
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Piattaforme software proprietarie interne — sviluppate da Riccardo
              Di Maio e concesse in licenza d&apos;uso a MOV3 Project S.r.l. —
              impiegate dallo staff MOV3 per l&apos;elaborazione multi-sensore e
              S&amp;C. Il cliente (atleta, club o studio partner) riceve{" "}
              <strong className="text-white">
                Dossier Clinico-Funzionali PDF certificati
              </strong>{" "}
              (fino a 58 pagine validate <em>Human-in-the-Loop</em>) e{" "}
              <strong className="text-white">
                Programmi Individualizzati PDF
              </strong>
              .
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.04] p-4">
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#60A5FA]">
              PORTALE WEB RISERVATO // AREA CLIENTI
            </p>
            <h3 className="mt-1.5 text-sm font-bold text-white sm:text-base">
              MOV3 Analytics — Telemetria &amp; Carico Esterno
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
              Portale web di monitoraggio longitudinale riservato ad{" "}
              <strong className="text-white">
                Atleti, Staff e Club seguiti da MOV3
              </strong>
              : integra carichi esterni IMU/GPS, Readiness quotidiana, Batteria
              LSI 0–100%, Base Cronica EWMA 28gg e auditing automatico M0V3
              Sentinel.
            </p>
          </div>
        </div>

        {/* 3-Step Rigorous Operational Pipeline */}
        <div className="relative mt-10 grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-11 right-16 left-16 hidden h-px bg-slate-200 lg:block"
          />

          {WORKFLOW_STEPS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="relative rounded-xl border border-slate-200 bg-white p-5 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-[#185CFF]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <span className="font-mono text-[10.5px] font-semibold tracking-wider text-slate-500">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-bold tracking-tight text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </motion.div>
            );
          })}
        </div>

        {/* Interactive Ecosystem Tabs */}
        <div id="ecosistema" className="mt-14 scroll-mt-24">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-mono text-[11px] font-semibold tracking-widest text-slate-500">
                ARCHITETTURA OPERATIVA
              </p>
              <h3 className="mt-1 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
                Piattaforma Cloud &amp; Verticali Strumentali
              </h3>
            </div>

            {/* Clean Clinical Tab Switcher */}
            <div
              role="tablist"
              aria-label="Seleziona modulo ecosistema MOV3"
              className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-[0_1px_2px_rgba(15,23,42,0.04)]"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "analytics"}
                onClick={() => setActiveTab("analytics")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === "analytics"
                    ? "bg-[#185CFF] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <LineChart className="h-4 w-4" />
                M0V3 Analytics
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={activeTab === "tennis"}
                onClick={() => setActiveTab("tennis")}
                className={`inline-flex items-center gap-2 rounded-lg px-4 py-2 text-xs font-semibold transition-all sm:text-sm ${
                  activeTab === "tennis"
                    ? "bg-[#185CFF] text-white shadow-sm"
                    : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                }`}
              >
                <Layers className="h-4 w-4" />
                M0V3 Tennis Assessment
              </button>
            </div>
          </div>

          {/* Tab Panel Content */}
          <div className="mt-6">
            <AnimatePresence mode="wait">
              {activeTab === "analytics" ? (
                <motion.div
                  key="analytics"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-8"
                >
                  {/* Block A Header: IMU-First & Sentinel */}
                  <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-center">
                    <div className="max-w-2xl">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-[#185CFF]/25 bg-[#185CFF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#185CFF]">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#185CFF]" />
                          PIATTAFORMA CLOUD · 7 MACRO-AREE
                        </span>
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-emerald-700">
                          <img
                            src="/images/logo-circle.svg"
                            alt=""
                            className="h-3.5 w-3.5 object-contain"
                          />
                          M0V3 VERIFIED DATA
                        </span>
                      </div>

                      <h4 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl">
                        Principio Operativo IMU-First &amp; Dati Certificati
                      </h4>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">
                        All&apos;aperto la piattaforma integra parametri{" "}
                        <strong className="text-slate-800">IMU 3D e GPS</strong>;
                        al coperto (<strong className="text-slate-800">Indoor</strong>)
                        esclude in automatico le metriche satellitari mantenendo
                        piena continuità meccanica. Ogni report esportato è
                        protetto dal motore di validazione interna{" "}
                        <strong className="text-slate-800">M0V3 Sentinel</strong>{" "}
                        con sigillo{" "}
                        <strong className="text-slate-800">
                          M0V3 Verified Data
                        </strong>
                        .
                      </p>
                    </div>

                    <a
                      href={siteConfig.mov3AnalyticsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[#185CFF] px-5 py-3 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(24,92,255,0.2)] transition-colors hover:bg-[#1045D1]"
                    >
                      Accedi a M0V3 Analytics Live
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>

                  {/* 7 Macro-Areas Compact Technical Grid */}
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                    {ANALYTICS_MACRO_AREAS.map((area) => (
                      <div
                        key={area.code}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#185CFF]/35 hover:bg-white"
                      >
                        <p className="font-mono text-[11px] font-bold text-[#185CFF]">
                          {area.code} // {area.title}
                        </p>
                        <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="tennis"
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-8"
                >
                  {/* Block B Header: Case Study Verticale */}
                  <div className="border-b border-slate-200 pb-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#185CFF]/25 bg-[#185CFF]/10 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#185CFF]">
                        <Activity className="h-3 w-3" />
                        CASE STUDY METODOLOGICO · LABORATORIO MOBILE
                      </span>
                    </div>

                    <h4 className="mt-3 text-lg font-bold text-slate-900 sm:text-xl">
                      M0V3 Tennis Assessment — Dal Laboratorio alla Riga di Fondo
                    </h4>
                    <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
                      Esempio concreto di protocollo verticale MOV3 (affiancato
                      ai progetti dedicati a sport di squadra e altri sport
                      individuali):{" "}
                      <strong className="text-slate-800">
                        operatività 365 giorni Outdoor &amp; Indoor
                      </strong>{" "}
                      direttamente sui campi del club o dell&apos;academy.
                    </p>

                    {/* Key Specs Monospace Badges */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800">
                        10 MODULI
                      </span>
                      <span className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-800">
                        +90 PARAMETRI OGGETTIVI
                      </span>
                      <span className="rounded-md border border-[#185CFF]/25 bg-[#185CFF]/5 px-2.5 py-1 font-mono text-[11px] font-semibold text-[#185CFF]">
                        VALD (ForceDecks, NordBord, DynaMo) + SYNAPSE + IMU 1000
                        Hz / GPS 50 Hz
                      </span>
                    </div>
                  </div>

                  {/* 4 Assessment Areas */}
                  <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                    {TENNIS_ASSESSMENT_AREAS.map((area) => (
                      <div
                        key={area.num}
                        className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
                      >
                        <p className="font-mono text-[11px] font-bold text-[#185CFF]">
                          AREA {area.num} //
                        </p>
                        <h5 className="mt-1 text-sm font-bold text-slate-900">
                          {area.title}
                        </h5>
                        <p className="mt-1.5 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                          {area.detail}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* 3 Operational Formulas */}
                  <div className="mt-7 border-t border-slate-200 pt-6">
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-500">
                      Formule Operative per Atleti &amp; Academy
                    </p>
                    <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
                      {TENNIS_FORMULAS.map((formula) => (
                        <div
                          key={formula.name}
                          className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-[0_1px_4px_rgba(15,23,42,0.03)]"
                        >
                          <div>
                            <h5 className="text-sm font-bold text-slate-900">
                              {formula.name}
                            </h5>
                            <p className="mt-0.5 font-mono text-[10px] font-semibold text-[#185CFF]">
                              {formula.target}
                            </p>
                            <p className="mt-2.5 text-xs leading-relaxed text-slate-600">
                              {formula.description}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Executive Dossier Download Banner */}
        <div className="mt-10 rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] sm:p-7">
          <div className="flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#185CFF]/25 bg-[#185CFF]/5 text-[#185CFF]">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <p className="font-mono text-[10.5px] font-semibold uppercase tracking-wider text-[#185CFF]">
                  DOCUMENTAZIONE TECNICA · DIRETTORI TECNICI, CLUB &amp; ACADEMY
                </p>
                <h3 className="mt-1 text-base font-bold text-slate-900 sm:text-lg">
                  Executive Dossier — Presentazione &amp; Architettura Tecnica
                </h3>
                <p className="mt-1 max-w-2xl text-sm text-slate-600">
                  Scarica il documento ufficiale completo su metodologia Mov3
                  Project Srl, 7 macro-aree di M0V3 Analytics e batteria
                  strumentale da 10 moduli.
                </p>
              </div>
            </div>

            <a
              href={siteConfig.executiveDossierUrl}
              target="_blank"
              rel="noopener noreferrer"
              download="MOV3-Project-Executive-Dossier.pdf"
              className="inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#185CFF] md:w-auto"
            >
              <Download className="h-4 w-4" />
              Scarica Executive Dossier (PDF)
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

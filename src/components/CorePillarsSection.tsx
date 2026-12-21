"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Activity,
  Radar,
  Gauge,
  GraduationCap,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { KineticBackground } from "@/components/ui/KineticBackground";

const PILLARS = [
  {
    code: "01",
    tag: "BIOMECHANICAL DIAGNOSTICS",
    title: "Valutazione funzionale e biomeccanica",
    description:
      "Utilizziamo pedane di forza e dinamometri per misurare forza, potenza e differenze tra gli arti. I risultati aiutano lo staff a individuare le priorità di lavoro e a verificarne l'evoluzione con test periodici.",
    metrics: [
      "Pedane Biassiali",
      "Dinamometria",
      "Forza & Potenza",
      "Asimmetrie Dx/Sx",
    ],
    icon: Activity,
    hasAnalyticsCta: false,
  },
  {
    code: "02",
    tag: "IMU-FIRST & GPS LOAD",
    title: "Monitoraggio e analisi del carico",
    description:
      "Utilizziamo sistemi GPS e sensori inerziali (IMU) per descrivere il lavoro svolto in campo. Interpretiamo i dati insieme allo staff per valutare come distribuire i carichi tra allenamento, gara e recupero.",
    metrics: [
      "IMU Triassiale 1000 Hz",
      "GPS 50 Hz Outdoor",
      "Continuità Indoor",
      "Batteria M0V3",
    ],
    icon: Radar,
    hasAnalyticsCta: true,
  },
  {
    code: "03",
    tag: "GYM, FIELD & RETURN-TO-PLAY",
    title: "Preparazione atletica e riatletizzazione",
    description:
      "Contribuiamo alla programmazione del lavoro in palestra e sul campo. Nei percorsi post-infortunio, supportiamo la progressione verso il gesto sportivo in coordinamento con i professionisti che seguono l'atleta.",
    metrics: [
      "Palestra & Campo",
      "Tolleranza al Carico",
      "Progressione RTP",
      "Continuità Agonistica",
    ],
    icon: Gauge,
    hasAnalyticsCta: false,
  },
  {
    code: "04",
    tag: "APPLIED EDUCATION",
    title: "Formazione applicata",
    description:
      "Organizziamo corsi e workshop sulla valutazione funzionale, sull'uso delle tecnologie di monitoraggio e sull'interpretazione dei dati nella pratica quotidiana.",
    metrics: [
      "Corsi Tecnici",
      "Workshop Operativi",
      "Sensoristica Applicata",
      "Staff Club & Academy",
    ],
    icon: GraduationCap,
    hasAnalyticsCta: false,
  },
];

export function CorePillarsSection() {
  return (
    <section
      id="aree"
      className="relative overflow-hidden border-b border-slate-200 bg-[#F8FAFC] py-20 sm:py-24"
    >
      <KineticBackground variant="subtle" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold tracking-widest text-[#185CFF]">
              01 // CORE PILLARS
            </p>
            <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
              Aree di Intervento
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              Quattro pilastri integrati da un&apos;unica metodologia quantitativa:
              dalla misurazione strumentale delle priorità fino alla gestione
              quotidiana del carico e della continuità agonistica.
            </p>
          </div>

          <Link
            href="/ecosistema"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 shadow-[0_1px_2px_rgba(15,23,42,0.04)] transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
          >
            Approfondisci i Protocolli
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        {/* 4 Technical Cards Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.article
                key={pillar.code}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.06 }}
                className={`group flex flex-col justify-between rounded-xl border bg-white/90 p-6 shadow-sm backdrop-blur-sm transition-all sm:p-7 ${
                  pillar.hasAnalyticsCta
                    ? "border-[#185CFF]/40 ring-1 ring-[#185CFF]/10 hover:border-[#185CFF]"
                    : "border-slate-200/80 hover:border-[#185CFF]/60"
                }`}
              >
                <div>
                  {/* Card Top Bar */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-[#185CFF] transition-colors group-hover:border-[#185CFF]/30 group-hover:bg-[#185CFF]/5">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs font-bold text-[#185CFF]">
                          {pillar.code} //
                        </span>
                        <p className="font-mono text-[10px] font-medium tracking-wider text-slate-500">
                          {pillar.tag}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Title & Copy */}
                  <h3 className="mt-5 text-xl font-bold tracking-tight text-slate-900">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                    {pillar.description}
                  </p>

                  {/* Technical Tags */}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {pillar.metrics.map((item) => (
                      <span
                        key={item}
                        className="rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-medium text-slate-600"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* High-Visibility M0V3 Analytics Box inside Card 02 */}
                {pillar.hasAnalyticsCta && (
                  <div className="mt-6 rounded-xl border border-[#185CFF]/25 bg-[#185CFF]/[0.04] p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-[#185CFF]" />
                        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#185CFF]">
                          Web-App Cloud · IMU-First
                        </span>
                      </div>
                      <span className="font-mono text-[10px] text-slate-500">
                        M0V3 SENTINEL VERIFIED
                      </span>
                    </div>
                    <a
                      href={siteConfig.mov3AnalyticsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#185CFF] px-4 py-2.5 text-sm font-semibold text-white shadow-[0_2px_10px_rgba(24,92,255,0.2)] transition-colors hover:bg-[#1045D1]"
                    >
                      Apri Web-App M0V3 Analytics
                      <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

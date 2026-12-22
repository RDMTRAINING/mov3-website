"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  Shield,
  Stethoscope,
} from "lucide-react";

const PATHWAYS = [
  {
    code: "01 // CLUB & STAFF",
    title: "Club, Federazioni & Staff Tecnici",
    description:
      "Audit qualità dati GPS/IMU, costruzione del modello di prestazione specifico, monitoraggio longitudinale tramite MOV3 Analytics e supporto esterno allo staff.",
    cta: "Richiedi Consulenza Staff",
    href: "/contatti?tema=consulenza-analisi",
    icon: Shield,
  },
  {
    code: "02 // STUDI & CENTRI",
    title: "Studi di Fisioterapia & Centri Performance",
    description:
      "Mobile Functional Lab e giornate di valutazione strumentale in sede (pedane di forza biassiali, dinamometria, fotogrammetria Posture Lab, test neuro-meccanici) senza costi di acquisto hardware per lo studio, con Dossier clinico-funzionale MOV3 chiavi in mano.",
    cta: "Attiva una Partnership",
    href: "/contatti?tema=partnership-studio",
    icon: Stethoscope,
  },
  {
    code: "03 // ATLETI",
    title: "Atleti Professionisti & Agonisti",
    description:
      "Check-up biomeccanico completo, profilazione asimmetrie e Return-to-Play oggettivo post-infortunio, monitoraggio carico match/allenamento e programmazione fisica individualizzata.",
    cta: "Prenota una Valutazione",
    href: "/contatti?tema=valutazione-funzionale",
    icon: Building2,
  },
  {
    code: "04 // PROFESSIONISTI",
    title: "Preparatori, Fisioterapisti & Tecnici",
    description:
      "Formazione applicata sul territorio (Corsi & Workshop sull'analisi del carico esterno e valutazione funzionale) e accesso gratuito agli studi della libreria Ricerca & Metodo.",
    cta: "Vai a MOV3 Academy",
    href: "/academy",
    icon: GraduationCap,
  },
];

export function HomeAudiencePathways() {
  return (
    <section
      id="percorsi"
      className="relative border-b border-slate-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            CON CHI LAVORIAMO // SCEGLI IL TUO PERCORSO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Soluzioni su Misura per Ogni Contesto Sportivo e Clinico
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            Affianchiamo organizzazioni sportive, studi fisioterapici partner,
            atleti e professionisti del movimento con protocolli oggettivi e
            deliverable certificati.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {PATHWAYS.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.code}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_10px_28px_rgba(24,92,255,0.08)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
                      {item.code}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-[#185CFF] transition-colors group-hover:border-[#185CFF]/40 group-hover:bg-[#185CFF] group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                  </div>

                  <h3 className="mt-4 text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-200/80 pt-4">
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-2 text-sm font-bold text-[#185CFF] transition-all group-hover:gap-2.5 hover:text-[#1045D1]"
                  >
                    {item.cta}
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

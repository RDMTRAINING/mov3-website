"use client";

import { motion } from "framer-motion";
import { Instagram, ArrowUpRight } from "lucide-react";

const FOUNDERS = [
  {
    id: "BOARD-01",
    name: "Riccardo Di Maio",
    role: "Co-Founder · Direttore Scientifico, Preparatore Fisico & Performance Analyst",
    bio: "Laureato con lode in Scienze Motorie (“Tor Vergata” Roma), specializzato in fisiologia dell’esercizio, biomeccanica e match analysis. Con oltre vent’anni nello sport d’élite, è Preparatore Fisico e Responsabile Analisi Performance della Nazionale Italiana di Rugby (già guida della Nazionale Seven), fondatore ed ex direttore del Centro Ricerche Sportive delle Fiamme Oro. È il Direttore Scientifico di M0V3.",
    image: "/images/team/riccardo.webp",
    instagramHandle: "@_rdm_training_",
    instagramUrl: "https://www.instagram.com/_rdm_training_/",
    focus: "Biomeccanica & Performance Analysis",
  },
  {
    id: "BOARD-02",
    name: "Giulio Rubini",
    role: "Co-Founder · Fisioterapista & Preparatore Atletico",
    bio: "Ex giocatore professionista e della Nazionale Italiana di Rugby, ha intrapreso gli studi in Scienze Motorie laureandosi poi in Fisioterapia con il massimo dei voti. Ha collaborato con la Nazionale Italiana Rugby 7s (2018–2020) e dal 2016 segue atleti d'élite in scherma e kickboxing. Attivo nel tennis pro dal 2021, dal 2023 ha curato fisioterapia e preparazione atletica di Flavio Cobolli e dal 2025 guida l'area fisioterapica del pugile Guido Vianello.",
    image: "/images/team/giulio.webp",
    instagramHandle: "@giulio_rubini",
    instagramUrl: "https://www.instagram.com/giulio_rubini/",
    focus: "Fisioterapia Sportiva & Performance",
  },
  {
    id: "BOARD-03",
    name: "Fabio Coniglio",
    role: "Co-Founder · Fisioterapista Sportivo & Riabilitazione",
    bio: "Fisioterapista laureato nel 2004 (\"La Sapienza\" Roma), specializzato in riabilitazione sportiva e traumatologia. Con oltre vent'anni di esperienza, ha collaborato con Nazionale Italiana di Rugby Maggiore e 7s, S.S. Lazio Rugby 1927, Empoli Calcio e atleti del tennis professionistico. Socio fondatore, amministratore e responsabile dell'area riabilitativa del poliambulatorio PhysioTech di Roma, è docente e relatore in master e convegni medico-sportivi.",
    image: "/images/team/fabio.webp",
    instagramHandle: "@physio_fabio",
    instagramUrl: "https://www.instagram.com/physio_fabio/",
    focus: "Riabilitazione Sportiva & RTP",
  },
];

export function TeamSection() {
  return (
    <section
      id="team"
      className="border-b border-slate-200 bg-white py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#185CFF]">
            03 // LEADERSHIP MULTIDISCIPLINARE
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            I Co-Founders — Scienza del Movimento, Clinica &amp; Campo
          </h2>
          <p className="mt-3 text-base leading-relaxed text-slate-600">
            Mov3 Project Srl nasce dall&apos;esperienza condivisa sul campo
            internazionale di tre professionisti che uniscono analisi
            biomeccanica della performance, preparazione fisica d&apos;élite e
            fisioterapia sportiva.
          </p>
        </div>

        {/* 3-Column Team Grid */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FOUNDERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC]/60 shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
            >
              {/* Uniform 4:5 Portrait Frame */}
              <div className="relative aspect-[4/5] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                <img
                  src={member.image}
                  alt={`${member.name} — ${member.role}`}
                  className="h-full w-full object-cover object-top"
                  loading="lazy"
                />
                <div className="absolute bottom-3 left-3 rounded-md border border-white/25 bg-slate-900/75 px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider text-white backdrop-blur-sm">
                  {member.id}
                </div>
              </div>

              {/* Bio Content */}
              <div className="flex flex-1 flex-col justify-between bg-white p-6">
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-slate-900">
                    {member.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold leading-snug text-[#185CFF]">
                    {member.role}
                  </p>
                  <p className="mt-3.5 text-sm leading-relaxed text-slate-600">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-100 pt-4">
                  <a
                    href={member.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1.5 font-mono text-[11px] font-medium text-slate-700 transition-colors hover:border-[#185CFF]/40 hover:bg-white hover:text-[#185CFF]"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#185CFF]" />
                    <span>{member.instagramHandle}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-70" />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

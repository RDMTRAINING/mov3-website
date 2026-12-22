"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  BookOpen,
  GraduationCap,
  Clock,
  Users,
  Download,
  ArrowRight,
  X,
  CheckCircle2,
  BarChart3,
  Database,
} from "lucide-react";
import {
  academyItems,
  type AcademyCategory,
  type AcademyItem,
} from "@/content/academy";
import { researchCollections } from "@/data/researchArticles";

const FILTERS: Array<"Tutti" | AcademyCategory> = [
  "Tutti",
  "Research & Method",
  "Corsi & Workshop",
];

export function AcademyClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] = useState<"Tutti" | AcademyCategory>(
    "Tutti"
  );
  const [selectedItem, setSelectedItem] = useState<AcademyItem | null>(null);

  useEffect(() => {
    const idParam = searchParams.get("id");
    if (!idParam) return;
    const match = academyItems.find((item) => item.id === idParam);
    if (match) {
      setSelectedItem(match);
    }
  }, [searchParams]);

  function handleCloseModal() {
    setSelectedItem(null);
    if (searchParams.get("id")) {
      router.replace("/academy", { scroll: false });
    }
  }

  const filtered =
    activeFilter === "Tutti"
      ? academyItems
      : academyItems.filter((item) => item.category === activeFilter);

  return (
    <section className="relative bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* DEDICATED SCIENTIFIC LIBRARY SECTION (#ricerca) — Hosted RDM Research Series */}
        <div
          id="ricerca"
          className="mb-14 scroll-mt-36 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8"
        >
          <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
                LIBRERIA SCIENTIFICA // STUDI OSPITATI
              </p>
              <h2 className="mt-1.5 text-xl font-extrabold tracking-tight text-slate-900 sm:text-2xl">
                Ricerca Applicata &amp; Modelli di Prestazione
              </h2>
              <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
                Studi longitudinali originali e analisi quantitative dei modelli
                di prestazione resi disponibili nella libreria didattica di MOV3
                Academy con grafici interattivi.
              </p>
            </div>
            <span className="font-mono text-[11px] font-semibold text-slate-500">
              {researchCollections.length}{" "}
              {researchCollections.length === 1
                ? "MONOGRAFIA PUBBLICATA"
                : "MONOGRAFIE PUBBLICATE"}
            </span>
          </div>

          <div
            className={`mt-6 grid grid-cols-1 gap-6 ${
              researchCollections.length > 1 ? "lg:grid-cols-2" : ""
            }`}
          >
            {researchCollections.map((study) => (
              <motion.article
                key={study.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="relative overflow-hidden rounded-2xl border border-[#185CFF]/35 bg-[#0B1528] p-6 text-white shadow-[0_14px_38px_rgba(11,21,40,0.16)] sm:p-8"
              >
                <div
                  aria-hidden="true"
                  className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60"
                />

                <div className="relative space-y-6">
                  {/* Top Badges Row */}
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6FF00]/45 bg-[#E6FF00]/15 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#E6FF00]">
                        <BookOpen className="h-3.5 w-3.5" />
                        {study.badge}
                      </span>
                      <span className="inline-flex items-center rounded-full border border-[#185CFF]/50 bg-[#185CFF]/20 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#93C5FD]">
                        {study.sportCategory}
                      </span>
                    </div>

                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#60A5FA]">
                      <BarChart3 className="h-3.5 w-3.5" />
                      60+ Grafici &amp; Tabelle Interattive
                    </span>
                  </div>

                  {/* Two-Tier Authorship (RDM) vs Hosting Platform (MOV3 Academy) */}
                  <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-white/10 bg-white/[0.04] p-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-12 w-18 shrink-0 items-center justify-center rounded-lg bg-white p-2 shadow-sm">
                        <img
                          src={study.authorLogo}
                          alt={`Logo ${study.authorBrand} — ${study.authorName}`}
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div>
                        <p className="font-mono text-[9.5px] font-bold uppercase tracking-widest text-[#E6FF00]">
                          PATERNITÀ ESCLUSIVA DELLA RICERCA
                        </p>
                        <p className="mt-0.5 text-sm font-bold text-white">
                          Ricerca originale {study.authorName} ({study.authorBrand},{" "}
                          {study.year})
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5">
                      <img
                        src="/images/logo-circle.svg"
                        alt="MOV3"
                        className="h-5 w-5 shrink-0 rounded-full object-cover"
                      />
                      <div className="leading-tight">
                        <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
                          Piattaforma ospitante
                        </p>
                        <p className="font-mono text-[10.5px] font-semibold text-slate-200">
                          {study.hostedBy}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Title & Executive Summary */}
                  <div>
                    <h3 className="text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl">
                      {study.title}
                    </h3>
                    <p className="mt-3 max-w-4xl text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                      {study.executiveSummary}
                    </p>
                  </div>

                  {/* Compact 10-Topic Pills Overview */}
                  <div>
                    <p className="mb-2.5 flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-slate-400">
                      <Database className="h-3.5 w-3.5 text-[#60A5FA]" />
                      Struttura dell&apos;Opera ({study.chapterSlugs.length} Capitoli)
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {study.topicsOverview.map((topic) => (
                        <span
                          key={topic}
                          className="rounded-lg border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[11px] font-medium text-slate-200"
                        >
                          {topic}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Row: Dataset Badges + Primary CTA */}
                  <div className="flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
                    <div className="flex flex-wrap gap-2">
                      {study.datasetBadges.map((b) => (
                        <span
                          key={b}
                          className="rounded-md border border-[#60A5FA]/25 bg-[#185CFF]/15 px-2.5 py-1 font-mono text-[10.5px] font-semibold text-[#93C5FD]"
                        >
                          {b}
                        </span>
                      ))}
                    </div>

                    <Link
                      href={`/academy/ricerca/${study.collectionSlug}`}
                      className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#185CFF] px-5 py-3 text-sm font-bold text-white shadow-md transition-all hover:bg-[#1045D1]"
                    >
                      Esplora la Ricerca Completa ({study.chapterSlugs.length}{" "}
                      Capitoli)
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Filter Bar for Whitepapers & Courses */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filtra contenuti MOV3 Academy"
            className="inline-flex flex-wrap gap-2"
          >
            {FILTERS.map((filter) => {
              const active = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(filter)}
                  className={`rounded-lg border px-4 py-2 font-mono text-xs font-semibold transition-all ${
                    active
                      ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#185CFF]/50 hover:bg-white hover:text-[#185CFF]"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-slate-500">
            {filtered.length}{" "}
            {filtered.length === 1 ? "RISORSA DISPONIBILE" : "RISORSE DISPONIBILI"}
          </p>
        </div>

        {/* Cards Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filtered.map((item, idx) => {
            const isWorkshop = item.category === "Corsi & Workshop";
            return (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                        isWorkshop
                          ? "border-amber-200 bg-amber-50 text-amber-800"
                          : "border-[#185CFF]/25 bg-[#185CFF]/10 text-[#185CFF]"
                      }`}
                    >
                      {isWorkshop ? (
                        <GraduationCap className="h-3 w-3" />
                      ) : (
                        <BookOpen className="h-3 w-3" />
                      )}
                      {item.category}
                    </span>
                    <span className="font-mono text-[10.5px] font-semibold text-slate-400">
                      {item.code}
                    </span>
                  </div>

                  <h2 className="mt-4 text-lg font-bold leading-snug text-slate-900">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                    {item.summary}
                  </p>

                  {/* Meta Info */}
                  <div className="mt-5 space-y-1.5 border-t border-slate-200/80 pt-4 text-xs text-slate-500">
                    <p className="flex items-center gap-2">
                      <Clock className="h-3.5 w-3.5 shrink-0 text-[#185CFF]" />
                      <span className="font-medium text-slate-700">
                        {item.dateOrStatus}
                      </span>
                    </p>
                    <p className="flex items-center gap-2">
                      <Users className="h-3.5 w-3.5 shrink-0 text-[#185CFF]" />
                      <span>{item.audience}</span>
                    </p>
                  </div>

                  {/* Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-200 pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedItem(item)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#185CFF] transition-colors hover:text-[#1045D1]"
                  >
                    {isWorkshop ? "Programma & Dettagli" : "Leggi Approfondimento"}
                    <ArrowRight className="h-4 w-4" />
                  </button>

                  {item.pdfUrl && (
                    <a
                      href={item.pdfUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      download
                      className="inline-flex items-center gap-1 rounded-md border border-slate-200 bg-white px-2.5 py-1 font-mono text-[10.5px] font-semibold text-slate-700 transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
                    >
                      <Download className="h-3 w-3" />
                      PDF
                    </a>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bottom CTA Banner for Custom Club Workshops */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#0B1528] p-7 text-white sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold tracking-widest text-[#60A5FA]">
                FORMAZIONE SU MISURA // CLUB, FEDERAZIONI &amp; ACADEMY
              </p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                Vuoi organizzare un Workshop MOV3 presso la tua struttura?
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Progettiamo percorsi formativi pratici dedicati a preparatori
                atletici, fisioterapisti e staff tecnici su pedane di forza,
                sensoristica IMU/GPS e gestione oggettiva del carico.
              </p>
            </div>
            <Link
              href="/contatti"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#185CFF] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#1045D1]"
            >
              Richiedi un Workshop
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Expandable Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseModal}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={selectedItem.title}
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            >
              <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-[#185CFF]/25 bg-[#185CFF]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#185CFF]">
                      {selectedItem.category} · {selectedItem.code}
                    </span>
                    <span className="font-mono text-[11px] text-slate-500">
                      {selectedItem.readTimeOrDuration}
                    </span>
                  </div>
                  <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                    {selectedItem.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600">
                    {selectedItem.subtitle}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                  aria-label="Chiudi dettaglio"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              {/* Key Highlights */}
              <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#185CFF]">
                  Punti Chiave
                </p>
                <ul className="mt-3 space-y-2">
                  {selectedItem.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-sm text-slate-700"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#185CFF]" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Full Technical Sections */}
              <div className="mt-6 space-y-5">
                {selectedItem.sections.map((sec) => (
                  <div key={sec.heading}>
                    <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
                      {sec.heading}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {sec.body}
                    </p>
                  </div>
                ))}
              </div>

              {/* Modal Footer Actions */}
              <div className="mt-8 flex flex-col items-stretch justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
                {selectedItem.pdfUrl ? (
                  <a
                    href={selectedItem.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    download
                    className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#185CFF]"
                  >
                    <Download className="h-4 w-4" />
                    {selectedItem.pdfLabel ?? "Scarica PDF"}
                  </a>
                ) : (
                  <span className="font-mono text-xs text-slate-500">
                    {selectedItem.dateOrStatus}
                  </span>
                )}

                <Link
                  href="/contatti"
                  onClick={() => setSelectedItem(null)}
                  className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#185CFF] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1045D1]"
                >
                  Richiedi Informazioni / Workshop
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

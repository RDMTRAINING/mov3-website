"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, GraduationCap } from "lucide-react";
import { academyItems, type AcademyItem } from "@/content/academy";
import { researchCollections } from "@/data/researchArticles";
import { AcademyItemModal } from "@/components/academy/AcademyItemModal";

export function AcademyClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedItem, setSelectedItem] = useState<AcademyItem | null>(null);

  useEffect(() => {
    const idParam = searchParams.get("id");
    if (!idParam) return;
    const match = academyItems.find((item) => item.id === idParam);
    if (match) setSelectedItem(match);
  }, [searchParams]);

  function handleCloseModal() {
    setSelectedItem(null);
    if (searchParams.get("id")) {
      router.replace("/academy", { scroll: false });
    }
  }

  const coursesCount = academyItems.filter(
    (i) => i.category === "Corsi & Workshop"
  ).length;
  const researchCount =
    researchCollections.length +
    academyItems.filter((i) => i.category === "Research & Method").length;

  return (
    <section className="relative bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
            ARCHITETTURA MOV3 ACADEMY
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
            Due aree dedicate: Formazione sul Campo e Ricerca Scientifica
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Esplora i percorsi formativi pratici rivolti a club e professionisti
            oppure accedi alla libreria scientifica con studi originali e
            whitepaper metodologici.
          </p>
        </div>

        {/* Two Balanced Portal Cards — Zero Mega-Cards Outside Subsections */}
        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Portal 1: Corsi & Workshop */}
          <Link
            href="/academy/corsi"
            className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_10px_28px_rgba(24,92,255,0.08)] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-amber-800">
                  <GraduationCap className="h-3.5 w-3.5" />
                  Corsi &amp; Workshop
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-500">
                  {coursesCount} {coursesCount === 1 ? "percorso" : "percorsi"}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#185CFF] sm:text-2xl">
                Formazione Pratica &amp; Workshop per Staff
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Corsi formativi in presenza, giornate applicate presso club e
                federazioni e percorsi operativi sull&apos;uso di pedane di
                forza, IMU/GPS e Return-to-Play.
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {["Workshop Pratici", "Club & Federazioni", "Calendario Tappe"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="font-mono text-xs text-slate-500">
                /academy/corsi
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#185CFF] transition-transform group-hover:translate-x-0.5">
                Vai a Corsi &amp; Workshop
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>

          {/* Portal 2: Ricerca & Metodo */}
          <Link
            id="ricerca"
            href="/academy/ricerca"
            className="group flex scroll-mt-36 flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-7 shadow-[0_2px_12px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_10px_28px_rgba(24,92,255,0.08)] sm:p-8"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#185CFF]/25 bg-[#185CFF]/10 px-3 py-1 font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#185CFF]">
                  <BookOpen className="h-3.5 w-3.5" />
                  Ricerca &amp; Metodo
                </span>
                <span className="font-mono text-[11px] font-semibold text-slate-500">
                  {researchCount} {researchCount === 1 ? "studio" : "studi"}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-extrabold tracking-tight text-slate-900 transition-colors group-hover:text-[#185CFF] sm:text-2xl">
                Libreria Scientifica &amp; Modelli di Prestazione
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Monografie scientifiche ospitate (come lo studio RDM in 10
                capitoli sul Rugby Sevens) e whitepaper metodologici MOV3 su
                sensoristica IMU-First e valutazione Lab-to-Field.
              </p>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {[
                  "Monografie 10 Capitoli",
                  "Grafici Interattivi",
                  "Whitepaper Tecnici",
                ].map((tag) => (
                  <span
                    key={tag}
                    className="rounded border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-7 flex items-center justify-between border-t border-slate-200 pt-4">
              <span className="font-mono text-xs text-slate-500">
                /academy/ricerca
              </span>
              <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[#185CFF] transition-transform group-hover:translate-x-0.5">
                Vai a Ricerca &amp; Metodo
                <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </Link>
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

      <AcademyItemModal item={selectedItem} onClose={handleCloseModal} />
    </section>
  );
}

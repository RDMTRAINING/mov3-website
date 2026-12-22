"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowRight,
  Clock,
  Download,
  GraduationCap,
  Users,
} from "lucide-react";
import { academyItems, type AcademyItem } from "@/content/academy";
import { AcademyItemModal } from "./AcademyItemModal";

export function AcademyCoursesClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [selectedItem, setSelectedItem] = useState<AcademyItem | null>(null);

  const courses = academyItems.filter(
    (item) => item.category === "Corsi & Workshop"
  );

  useEffect(() => {
    const idParam = searchParams.get("id");
    if (!idParam) return;
    const match = courses.find((item) => item.id === idParam);
    if (match) setSelectedItem(match);
  }, [searchParams, courses]);

  function handleCloseModal() {
    setSelectedItem(null);
    if (searchParams.get("id")) {
      router.replace("/academy/corsi", { scroll: false });
    }
  }

  return (
    <section className="relative bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
              FORMAZIONE APPLICATA // CORSI &amp; WORKSHOP
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900">
              Percorsi Formativi per Preparatori, Fisioterapisti e Staff
            </h2>
            <p className="mt-1.5 max-w-2xl text-sm text-slate-600">
              Giornate pratiche in sede o presso club e federazioni dedicate a
              pedane di forza, sensoristica IMU/GPS e gestione oggettiva del
              carico.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500">
            {courses.length}{" "}
            {courses.length === 1 ? "PERCORSO ATTIVO" : "PERCORSI ATTIVI"}
          </span>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {courses.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-6 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-200 bg-amber-50 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-amber-800">
                    <GraduationCap className="h-3 w-3" />
                    {item.category}
                  </span>
                  <span className="font-mono text-[10.5px] font-semibold text-slate-400">
                    {item.code}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-bold leading-snug text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.summary}
                </p>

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
                  Programma &amp; Dettagli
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
            </article>
          ))}
        </div>

        {/* Dedicated Section: Ospita un Corso MOV3 nel tuo Centro / Club */}
        <div className="mt-14 rounded-2xl border border-white/10 bg-[#0B1528] p-7 text-white sm:p-9">
          <div className="flex flex-col items-start justify-between gap-6 lg:flex-row lg:items-center">
            <div className="max-w-2xl">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-widest text-[#E6FF00]">
                NORD · CENTRO · SUD ITALIA // PARTNERSHIP FORMATIVE
              </p>
              <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                Ospita un Corso MOV3 nel tuo Centro / Club
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                Collaboriamo con{" "}
                <strong className="text-white">
                  Circoli Tennis, Club Sportivi, Università e Centri
                  Fisioterapici
                </strong>{" "}
                in tutta Italia per co-organizzare tappe formative ufficiali
                MOV3 Academy (come{" "}
                <em>Analisi del Carico Esterno nel Tennis</em> o{" "}
                <em>Valutazione Funzionale &amp; Return-to-Play</em>) con
                strumentazione live del nostro staff.
              </p>
            </div>
            <Link
              href="/contatti?tema=ospita-corso"
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#185CFF] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1045D1]"
            >
              Candidati per Ospitare una Tappa
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      <AcademyItemModal item={selectedItem} onClose={handleCloseModal} />
    </section>
  );
}

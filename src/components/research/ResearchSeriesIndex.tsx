import Link from "next/link";
import { BookOpen, CheckCircle2, Lock } from "lucide-react";
import { RUGBY_7S_SERIES } from "@/data/researchArticles";

interface ResearchSeriesIndexProps {
  activeChapter: number;
}

export function ResearchSeriesIndex({
  activeChapter,
}: ResearchSeriesIndexProps) {
  const publishedCount = RUGBY_7S_SERIES.filter(
    (c) => c.status === "published"
  ).length;

  return (
    <nav
      aria-label="Indice dell'opera Rugby Sevens RDM"
      className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3.5">
        <Link
          href="/academy/ricerca/rugby-sevens-modello-di-prestazione"
          className="group flex items-center gap-2 transition-colors hover:text-[#185CFF]"
        >
          <BookOpen className="h-4 w-4 text-[#185CFF]" />
          <h2 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900 group-hover:text-[#185CFF]">
            Indice dell&apos;Opera — Rugby Sevens: Studio del Modello di
            Prestazione (RDM)
          </h2>
        </Link>
        <Link
          href="/academy/ricerca/rugby-sevens-modello-di-prestazione"
          className="font-mono text-[10.5px] font-semibold text-[#185CFF] hover:underline"
        >
          SOMMARIO GENERALE ({publishedCount}/{RUGBY_7S_SERIES.length}) ↗
        </Link>
      </div>

      <ol className="mt-4 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-3">
        {RUGBY_7S_SERIES.map((chapter) => {
          const isCurrent = chapter.number === activeChapter;
          const isPublished = chapter.status === "published" && chapter.slug;

          if (isCurrent) {
            return (
              <li
                key={chapter.number}
                className="flex items-center gap-2 rounded-lg border border-[#185CFF] bg-[#185CFF] px-3 py-2 text-xs font-semibold text-white shadow-sm"
              >
                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#E6FF00]" />
                <span className="truncate">
                  {chapter.number}. {chapter.title}
                </span>
              </li>
            );
          }

          if (isPublished) {
            return (
              <li key={chapter.number}>
                <Link
                  href={`/academy/ricerca/${chapter.slug}`}
                  className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-800 transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
                >
                  <span className="font-mono text-[10px] font-bold text-[#185CFF]">
                    {chapter.number}.
                  </span>
                  <span className="truncate">{chapter.title}</span>
                </Link>
              </li>
            );
          }

          return (
            <li
              key={chapter.number}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200/80 bg-white/60 px-3 py-2 text-xs text-slate-500"
            >
              <span className="truncate">
                <span className="font-mono text-[10px] font-semibold text-slate-400">
                  {chapter.number}.{" "}
                </span>
                {chapter.title}
              </span>
              <Lock className="h-3 w-3 shrink-0 text-slate-300" />
            </li>
          );
        })}
      </ol>
      <p className="mt-3 font-mono text-[10.5px] text-slate-500">
        {publishedCount >= RUGBY_7S_SERIES.length
          ? `Opera completa (${publishedCount}/${RUGBY_7S_SERIES.length} capitoli disponibili) · Libreria didattica MOV3 Academy — Ricerca originale RDM (2021).`
          : `Capitoli 1–${publishedCount} disponibili ora · I capitoli ${publishedCount + 1}–${RUGBY_7S_SERIES.length} saranno pubblicati in sequenza nella libreria didattica MOV3 Academy.`}
      </p>
    </nav>
  );
}

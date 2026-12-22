import Link from "next/link";
import { ArrowLeft, ArrowRight, Lock } from "lucide-react";
import { getAdjacentChapters } from "@/data/researchArticles";
import { ResearchConsultingBridge } from "./ResearchConsultingBridge";

interface ResearchChapterNavProps {
  currentChapter: number;
}

export function ResearchChapterNav({
  currentChapter,
}: ResearchChapterNavProps) {
  const { prev, next, nextUpcoming } = getAdjacentChapters(currentChapter);

  return (
    <>
    <div className="mt-10 grid grid-cols-1 gap-4 border-t border-slate-200 pt-8 sm:grid-cols-2">
      {/* Previous Chapter */}
      <div>
        {prev && prev.slug ? (
          <Link
            href={`/academy/ricerca/${prev.slug}`}
            className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all hover:border-[#185CFF] hover:bg-white"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-[#185CFF]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Capitolo Precedente
            </span>
            <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-[#185CFF]">
              {prev.number}. {prev.title}
            </p>
          </Link>
        ) : (
          <Link
            href="/academy/ricerca/rugby-sevens-modello-di-prestazione"
            className="group flex h-full flex-col justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all hover:border-[#185CFF] hover:bg-white"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-500 group-hover:text-[#185CFF]">
              <ArrowLeft className="h-3.5 w-3.5" />
              Sommario dello Studio
            </span>
            <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-[#185CFF]">
              Torna all&apos;Indice dello Studio
            </p>
          </Link>
        )}
      </div>

      {/* Next Chapter */}
      <div>
        {next && next.slug ? (
          <Link
            href={`/academy/ricerca/${next.slug}`}
            className="group flex h-full flex-col items-end justify-between rounded-xl border border-[#185CFF]/35 bg-[#185CFF]/[0.04] p-4 text-right transition-all hover:border-[#185CFF] hover:bg-[#185CFF]/[0.08]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
              Capitolo Successivo
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-[#185CFF]">
              {next.number}. {next.title}
            </p>
          </Link>
        ) : nextUpcoming ? (
          <div className="flex h-full flex-col items-end justify-between rounded-xl border border-slate-200 bg-slate-50/70 p-4 text-right">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Prossima Uscita
              <Lock className="h-3 w-3" />
            </span>
            <p className="mt-2 text-sm font-semibold text-slate-500">
              {nextUpcoming.number}. {nextUpcoming.title} (In arrivo)
            </p>
          </div>
        ) : (
          <Link
            href="/academy/ricerca/rugby-sevens-modello-di-prestazione"
            className="group flex h-full flex-col items-end justify-between rounded-xl border border-[#185CFF]/35 bg-[#185CFF]/[0.04] p-4 text-right transition-all hover:border-[#185CFF] hover:bg-[#185CFF]/[0.08]"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
              Collana Completa (10/10)
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="mt-2 text-sm font-bold text-slate-900 group-hover:text-[#185CFF]">
              Torna al Sommario Generale dello Studio
            </p>
          </Link>
        )}
      </div>
    </div>
    <ResearchConsultingBridge />
    </>
  );
}

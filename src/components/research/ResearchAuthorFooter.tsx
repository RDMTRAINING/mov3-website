import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";

interface ResearchAuthorFooterProps {
  article: ResearchArticleMeta;
}

export function ResearchAuthorFooter({ article }: ResearchAuthorFooterProps) {
  return (
    <aside className="mt-12 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
      <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
        {/* Exclusive Research Authorship (RDM — Original Black on Light) */}
        <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:col-span-8">
          <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5">
            <img
              src={article.authorLogo}
              alt="Logo RDM — Riccardo Di Maio"
              className="h-full w-full object-contain"
            />
          </div>
          <div>
            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
              AUTORE &amp; PROPRIETÀ INTELLETTUALE DELLO STUDIO
            </p>
            <h3 className="mt-1 text-base font-bold text-slate-900">
              Ricerca e Studio originale di {article.authorName} (
              {article.authorBrand}, {article.originalYear})
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-slate-600">
              {article.datasetSummary} Tutti i dati, le elaborazioni statistiche
              e i grafici presentati in questo capitolo derivano dal dataset
              originale di Riccardo Di Maio (RDM).
            </p>
          </div>
        </div>

        {/* Hosting Channel Notice (MOV3) */}
        <div className="flex flex-col justify-between bg-white p-6 md:col-span-4">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
              CANALE DI DIVULGAZIONE
            </p>
            <div className="mt-2.5 flex items-center gap-2.5">
              <img
                src="/images/logo-circle.svg"
                alt="MOV3"
                className="h-8 w-8 shrink-0 rounded-full object-cover"
              />
              <p className="text-xs font-semibold leading-snug text-slate-800">
                {article.publishedOnPlatformLabel}
              </p>
            </div>
            <p className="mt-1.5 text-[11px] text-slate-500">
              {article.authorRoleInMov3}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-100">
            <Link
              href="/contatti"
              className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#185CFF] hover:text-[#1045D1]"
            >
              Contatta l&apos;autore / MOV3
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </aside>
  );
}

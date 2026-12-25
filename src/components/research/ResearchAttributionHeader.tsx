import Link from "next/link";
import { ArrowLeft, BookOpen, ChevronRight, Clock, Database } from "lucide-react";
import { Mov3Logo } from "@/components/ui/Mov3Logo";
import type {
  ResearchArticleMeta,
  StandaloneResearchArticle,
} from "@/data/researchArticles";

interface ResearchAttributionHeaderProps {
  article?: ResearchArticleMeta;
  standalone?: StandaloneResearchArticle;
  brand?: "MOV3" | "RDM";
}

export function ResearchAttributionHeader({
  article,
  standalone,
  brand,
}: ResearchAttributionHeaderProps) {
  const data = article ?? standalone;
  if (!data) return null;
  const isChapter = Boolean(article);
  const resolvedBrand = brand ?? standalone?.brand ?? "RDM";
  const isMov3 = resolvedBrand === "MOV3";
  return (
    <header className="relative overflow-hidden border-b border-white/10 bg-[#0B1528] text-white">
      <div
        aria-hidden="true"
        className="bg-navy-grid pointer-events-none absolute inset-0"
      />

      <div className="relative mx-auto max-w-5xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-400"
        >
          <Link href="/academy" className="transition-colors hover:text-white">
            Academy
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-500" />
          <Link
            href="/academy/ricerca"
            className="transition-colors hover:text-white"
          >
            Ricerca &amp; Metodo
          </Link>
          <ChevronRight className="h-3 w-3 text-slate-500" />
          {article ? (
            <>
              <Link
                href={`/academy/ricerca/${article.collectionSlug}`}
                className="transition-colors hover:text-white"
              >
                Rugby Sevens
              </Link>
              <ChevronRight className="h-3 w-3 text-slate-500" />
              <span className="font-semibold text-white">
                Parte {article.chapterNumber}
              </span>
            </>
          ) : (
            <span className="font-semibold text-white">
              {standalone?.breadcrumbTitle}
            </span>
          )}
        </nav>

        {/* Back link & Badge */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <Link
            href={
              article
                ? `/academy/ricerca/${article.collectionSlug}`
                : "/academy/ricerca"
            }
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#185CFF] hover:bg-white/10 hover:text-white"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            {isChapter ? "Torna all'Indice dello Studio" : "Torna a Ricerca & Metodo"}
          </Link>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6FF00]/40 bg-[#E6FF00]/10 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#E6FF00]">
            <BookOpen className="h-3 w-3" />
            {data.badge}
          </span>
        </div>

        {/* Series / Category & Title */}
        <p className="mt-6 font-mono text-xs font-semibold tracking-wider text-[#60A5FA]">
          {article
            ? `${article.seriesTitle} · CAPITOLO ${article.chapterNumber} DI ${article.totalChapters}`
            : `${standalone?.categoryBadge} · ${isMov3 ? "RICERCA MOV3" : "ARTICOLO SCIENTIFICO"}`}
        </p>

        <h1 className="mt-2.5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
          {data.title}
        </h1>

        <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
          {data.subtitle}
        </p>

        {/* Clear Editorial Separation: Exclusive Research Authorship (RDM vs MOV3) */}
        <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Authorship Box */}
          <div className="flex flex-col gap-4 rounded-xl border border-white/15 bg-white/[0.05] p-4 sm:flex-row sm:items-center sm:p-5 lg:col-span-8">
            {isMov3 ? (
              <div className="flex h-16 w-16 shrink-0 items-center justify-center">
                <Mov3Logo alt="MOV3 Project S.r.l." compactHat className="h-14 w-14" />
              </div>
            ) : (
              <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-2.5 shadow-sm">
                <img
                  src={data.authorLogo}
                  alt="Logo RDM — Riccardo Di Maio"
                  className="h-full w-full object-contain"
                />
              </div>
            )}

            <div className="min-w-0">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E6FF00]">
                {isMov3
                  ? "RICERCA UFFICIALE MOV3 PROJECT S.R.L."
                  : "PATERNITÀ ESCLUSIVA DELLA RICERCA"}
              </p>
              <p className="mt-1 text-sm font-bold text-white sm:text-base">
                {isMov3
                  ? `Ricerca Originale MOV3 Project S.r.l. — Direzione Scientifica & Performance Lab (${data.originalYear})`
                  : `Ricerca e Studio originale di ${data.authorName} (${data.authorBrand}, ${data.originalYear})`}
              </p>
              <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-slate-300">
                <Database className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                <span>{data.datasetSummary}</span>
              </p>
            </div>
          </div>

          {/* Hosting / Official Publication Box — MOV3 */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                {isMov3 ? "PUBBLICAZIONE UFFICIALE" : "PIATTAFORMA OSPITANTE"}
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <Mov3Logo alt="MOV3" compactHat className="h-8 w-8" />
                <p className="text-xs font-semibold leading-snug text-slate-200">
                  {data.publishedOnPlatformLabel}
                </p>
              </div>
              <p className="mt-2 text-[11px] text-slate-400">
                ({data.authorRoleInMov3})
              </p>
            </div>

            <div className="mt-3 flex items-center gap-1.5 border-t border-white/10 pt-2.5 font-mono text-[10.5px] text-slate-400">
              <Clock className="h-3 w-3 text-[#60A5FA]" />
              <span>{data.readTime}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}

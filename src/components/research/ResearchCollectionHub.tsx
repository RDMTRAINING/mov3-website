import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  BarChart3,
  BookOpen,
  ChevronRight,
  Clock,
  Database,
} from "lucide-react";
import { ResearchConsultingBridge } from "./ResearchConsultingBridge";
import {
  ResearchBibliography,
  RUGBY_7S_REFERENCES,
} from "./ResearchBibliography";
import {
  ResearchConclusionAbstract,
  RUGBY_7S_GENERAL_ABSTRACT,
} from "@/components/academy/ResearchConclusionAbstract";
import { Mov3Logo } from "@/components/ui/Mov3Logo";
import type {
  ResearchArticleMeta,
  ResearchCollection,
} from "@/data/researchArticles";

interface ResearchCollectionHubProps {
  collection: ResearchCollection;
  articles: ResearchArticleMeta[];
}

export function ResearchCollectionHub({
  collection,
  articles,
}: ResearchCollectionHubProps) {
  const firstChapter = articles[0];

  return (
    <div>
      {/* Monograph Hero Header */}
      <header className="relative overflow-hidden border-b border-white/10 bg-[#0B1528] text-white">
        <div
          aria-hidden="true"
          className="bg-navy-grid pointer-events-none absolute inset-0"
        />

        <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 md:py-14 lg:px-8">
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
            <span className="font-semibold text-white">
              {collection.shortTitle}
            </span>
          </nav>

          {/* Back link & Badges */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <Link
              href="/academy/ricerca"
              className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#185CFF] hover:bg-white/10 hover:text-white"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Torna a Ricerca &amp; Metodo
            </Link>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6FF00]/40 bg-[#E6FF00]/10 px-3 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#E6FF00]">
                <BookOpen className="h-3 w-3" />
                {collection.badge}
              </span>
              <span className="rounded-full border border-[#185CFF]/50 bg-[#185CFF]/20 px-2.5 py-1 font-mono text-[10px] font-bold tracking-widest text-[#93C5FD]">
                {collection.sportCategory}
              </span>
            </div>
          </div>

          {/* Title & Methodological Intro */}
          <h1 className="mt-6 text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            {collection.title}
          </h1>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-slate-300 sm:text-base">
            {collection.methodologicalIntro}
          </p>

          {/* Two-Tier Attribution Box (Exclusive RDM Authorship vs MOV3 Hosting) */}
          <div className="mt-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="flex flex-col gap-4 rounded-xl border border-white/15 bg-white/[0.05] p-4 sm:flex-row sm:items-center sm:p-5 lg:col-span-8">
              <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl bg-white p-2.5 shadow-sm">
                <img
                  src={collection.authorLogo}
                  alt={`Logo ${collection.authorBrand} — ${collection.authorName}`}
                  className="h-full w-full object-contain"
                />
              </div>

              <div className="min-w-0">
                <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E6FF00]">
                  PATERNITÀ ESCLUSIVA DELLA RICERCA
                </p>
                <p className="mt-1 text-sm font-bold text-white sm:text-base">
                  Ricerca e Studio originale di {collection.authorName} (
                  {collection.authorBrand}, {collection.year})
                </p>
                <p className="mt-1.5 flex items-start gap-1.5 text-xs leading-relaxed text-slate-300">
                  <Database className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#60A5FA]" />
                  <span>{collection.datasetSummary}</span>
                </p>
              </div>
            </div>

            <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-4 sm:p-5 lg:col-span-4">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-400">
                  PIATTAFORMA OSPITANTE
                </p>
                <div className="mt-2.5 flex items-center gap-2.5">
                  <Mov3Logo alt="MOV3" compactHat className="h-8 w-8" />
                  <p className="text-xs font-semibold leading-snug text-slate-200">
                    {collection.hostedLabel}
                  </p>
                </div>
                <p className="mt-2 text-[11px] text-slate-400">
                  ({collection.authorRoleInMov3})
                </p>
              </div>

              {firstChapter && (
                <Link
                  href={`/academy/ricerca/${firstChapter.slug}`}
                  className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#185CFF] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1045D1]"
                >
                  Inizia dal Capitolo 1
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              )}
            </div>
          </div>

          {/* 5 Dataset KPI Stats */}
          <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {collection.kpiStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
              >
                <p className="font-mono text-xl font-extrabold text-[#E6FF00]">
                  {stat.value}
                </p>
                <p className="mt-1 font-mono text-[10.5px] leading-snug text-slate-300">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </header>

      {/* Structured 10-Chapter Table of Contents */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col justify-between gap-3 border-b border-slate-200 pb-5 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
              SOMMARIO RAGIONATO DELL&apos;OPERA
            </p>
            <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900">
              Tutti i {articles.length} Capitoli della Monografia
            </h2>
          </div>
          {firstChapter && (
            <Link
              href={`/academy/ricerca/${firstChapter.slug}`}
              className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#185CFF] hover:text-[#1045D1]"
            >
              Inizia dal Capitolo 1
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {articles.map((article) => (
            <Link
              key={article.slug}
              href={`/academy/ricerca/${article.slug}`}
              className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_8px_28px_rgba(24,92,255,0.08)]"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#0B1528] px-3 py-0.5 font-mono text-[10.5px] font-bold tracking-wider text-[#E6FF00]">
                    PARTE {article.chapterNumber} DI {article.totalChapters}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[10.5px] font-semibold text-[#185CFF]">
                    <BarChart3 className="h-3.5 w-3.5" />
                    {article.chartCount} Visualizzazioni
                  </span>
                </div>

                <h3 className="mt-3.5 text-lg font-extrabold leading-snug text-slate-900 transition-colors group-hover:text-[#185CFF]">
                  {article.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {article.excerpt}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {article.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded border border-slate-200 bg-white px-2 py-0.5 font-mono text-[10px] font-medium text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-slate-200/80 pt-4">
                <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-slate-500">
                  <Clock className="h-3 w-3 text-[#185CFF]" />
                  {article.readTime}
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-bold text-[#185CFF] transition-transform group-hover:translate-x-0.5">
                  Leggi Capitolo {article.chapterNumber}
                  <ArrowRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <ResearchConclusionAbstract {...RUGBY_7S_GENERAL_ABSTRACT} />

        <ResearchBibliography
          title="Riferimenti Bibliografici della Monografia"
          references={RUGBY_7S_REFERENCES}
        />

        <ResearchConsultingBridge />
      </section>
    </div>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  GraduationCap,
  Play,
  Clock,
} from "lucide-react";
import { academyItems } from "@/content/academy";
import { newsItems } from "@/content/news";
import { KineticBackground } from "@/components/ui/KineticBackground";

export function HomeLatestUpdates() {
  const featuredNews = newsItems[0];
  const secondaryNews = newsItems.slice(1, 3);
  const latestAcademy = academyItems.slice(0, 3);

  return (
    <section className="relative overflow-hidden border-t border-slate-200 bg-white py-20 sm:py-24">
      {/* Dynamic Vector Trajectory Background (Zero Square Grid) */}
      <KineticBackground variant="subtle" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl">
          <p className="font-mono text-xs font-semibold tracking-widest text-[#185CFF]">
            LIVE FEED // CAMPO, RICERCA &amp; FORMAZIONE
          </p>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">
            Ultimi Aggiornamenti da News &amp; MOV3 Academy
          </h2>
        </div>

        {/* 2-Column Editorial & Field Hub */}
        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2">
          {/* LEFT CARD: Ultime News & Campo */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-7"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#185CFF] opacity-60" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#185CFF]" />
                  </span>
                  <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                    News &amp; Attività sul Campo
                  </h3>
                </div>

                <Link
                  href="/news"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#185CFF] transition-colors hover:text-[#1045D1]"
                >
                  Vedi tutte
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* Featured #1 News Item */}
              {featuredNews && (
                <Link
                  href={`/news?item=${featuredNews.id}`}
                  className="group mt-5 block overflow-hidden rounded-xl border border-slate-200 bg-[#F8FAFC] transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_4px_18px_rgba(24,92,255,0.08)]"
                >
                  {/* Video / Image Preview Surface */}
                  {featuredNews.mediaSrc &&
                  featuredNews.mediaType === "video" ? (
                    <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden border-b border-slate-200 bg-[#0B1528]">
                      <div
                        aria-hidden="true"
                        className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60"
                      />
                      <video
                        src={`${featuredNews.mediaSrc}#t=0.5`}
                        poster={featuredNews.poster}
                        muted
                        playsInline
                        preload="metadata"
                        className={`relative z-10 h-full w-full ${
                          featuredNews.mediaOrientation === "portrait"
                            ? "object-contain"
                            : "object-cover"
                        }`}
                      />
                      {/* Subtle Play Overlay */}
                      <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center bg-slate-950/20 transition-colors group-hover:bg-slate-950/10">
                        <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/30 bg-[#185CFF]/90 text-white shadow-[0_0_24px_rgba(24,92,255,0.5)] backdrop-blur-sm transition-transform group-hover:scale-110">
                          <Play className="ml-0.5 h-5 w-5 fill-white" />
                        </span>
                      </div>
                      <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#185CFF]" />
                        VIDEO
                      </span>
                    </div>
                  ) : featuredNews.mediaSrc &&
                    featuredNews.mediaType === "image" ? (
                    <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
                      <img
                        src={featuredNews.mediaSrc}
                        alt={featuredNews.title}
                        className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                          featuredNews.mediaObjectPosition ?? "object-center"
                        }`}
                        loading="lazy"
                      />
                      {featuredNews.mediaBadge && (
                        <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
                          <span className="h-1.5 w-1.5 rounded-full bg-[#E6FF00]" />
                          {featuredNews.mediaBadge}
                        </span>
                      )}
                    </div>
                  ) : null}

                  <div className="p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-2 font-mono text-[10.5px]">
                      <span className="rounded bg-[#185CFF]/10 px-2 py-0.5 font-semibold text-[#185CFF]">
                        {featuredNews.tag}
                      </span>
                      <span className="text-slate-500">
                        {featuredNews.date}
                      </span>
                    </div>
                    <h4 className="mt-2.5 text-base font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#185CFF]">
                      {featuredNews.title}
                    </h4>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {featuredNews.excerpt}
                    </p>
                  </div>
                </Link>
              )}
            </div>

            {/* Secondary News #2 & #3 Compact Rows */}
            {secondaryNews.length > 0 && (
              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4">
                {secondaryNews.map((item) => (
                  <Link
                    key={item.id}
                    href={`/news?item=${item.id}`}
                    className="group flex items-start justify-between gap-3 rounded-xl border border-slate-200/80 bg-[#F8FAFC] p-3.5 transition-all hover:border-[#185CFF] hover:bg-white"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
                        <span className="font-semibold text-[#185CFF]">
                          {item.tag.toUpperCase()}
                        </span>
                        <span className="text-slate-400">·</span>
                        <span className="text-slate-500">{item.date}</span>
                      </div>
                      <p className="mt-1 line-clamp-1 text-sm font-semibold text-slate-900 transition-colors group-hover:text-[#185CFF]">
                        {item.title}
                      </p>
                    </div>
                    <ArrowUpRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-[#185CFF]" />
                  </Link>
                ))}
              </div>
            )}
          </motion.div>

          {/* RIGHT CARD: MOV3 Academy — Ricerca & Corsi */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-7"
          >
            <div>
              {/* Card Header */}
              <div className="flex items-center justify-between gap-3 border-b border-slate-200 pb-4">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-7 w-7 items-center justify-center rounded-lg border border-[#185CFF]/25 bg-[#185CFF]/10 text-[#185CFF]">
                    <BookOpen className="h-3.5 w-3.5" />
                  </div>
                  <h3 className="text-base font-bold tracking-tight text-slate-900 sm:text-lg">
                    MOV3 Academy
                  </h3>
                </div>

                <Link
                  href="/academy"
                  className="inline-flex shrink-0 items-center gap-1 font-mono text-xs font-semibold text-[#185CFF] transition-colors hover:text-[#1045D1]"
                >
                  Esplora Academy
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              {/* 3 Stacked Academy Sub-Cards */}
              <div className="mt-5 space-y-4">
                {latestAcademy.map((item) => {
                  const isWorkshop = item.category === "Corsi & Workshop";
                  return (
                    <Link
                      key={item.id}
                      href={`/academy?id=${item.id}`}
                      className="group block rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_4px_16px_rgba(24,92,255,0.06)] sm:p-5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-md border px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider ${
                            isWorkshop
                              ? "border-[#0B1528] bg-[#0B1528] text-white"
                              : "border-[#185CFF]/25 bg-[#185CFF]/10 text-[#185CFF]"
                          }`}
                        >
                          {isWorkshop ? (
                            <GraduationCap className="h-3 w-3" />
                          ) : (
                            <BookOpen className="h-3 w-3" />
                          )}
                          {isWorkshop
                            ? "CORSI & WORKSHOP"
                            : "RESEARCH & METHOD"}
                        </span>

                        <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-500">
                          <Clock className="h-3 w-3 text-[#185CFF]" />
                          {isWorkshop
                            ? item.readTimeOrDuration
                            : item.readTimeOrDuration}
                        </span>
                      </div>

                      <h4 className="mt-3 text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-[#185CFF] sm:text-base">
                        {item.title}
                      </h4>
                      <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-[13px]">
                        {item.summary}
                      </p>

                      <div className="mt-3 flex items-center justify-between text-[11px]">
                        <span className="font-mono text-slate-500">
                          {item.dateOrStatus}
                        </span>
                        <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#185CFF]">
                          Apri
                          <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-0.5" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

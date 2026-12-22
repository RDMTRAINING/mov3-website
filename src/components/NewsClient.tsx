"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  Calendar,
  MapPin,
  Maximize2,
  Play,
  X,
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Sparkles,
  ZoomIn,
  BookOpen,
  BarChart3,
} from "lucide-react";
import { newsItems, type NewsItem } from "@/content/news";
import { researchArticles } from "@/data/researchArticles";

type NewsFilterCategory =
  | "Tutti"
  | "Eventi & Academy"
  | "Ricerca & Modelli di Prestazione";

const CATEGORY_FILTERS: NewsFilterCategory[] = [
  "Tutti",
  "Eventi & Academy",
  "Ricerca & Modelli di Prestazione",
];

function NewsMediaSurface({
  item,
  onExpand,
}: {
  item: NewsItem;
  onExpand: (index?: number) => void;
}) {
  if (item.mediaSrc && item.mediaType === "image") {
    return (
      <div className="group/media relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
        <img
          src={item.mediaSrc}
          alt={item.title}
          className={`h-full w-full object-cover transition-transform duration-300 group-hover/media:scale-[1.03] ${
            item.mediaObjectPosition ?? "object-center"
          }`}
          loading="lazy"
        />
        {item.mediaBadge && (
          <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#185CFF]" />
            {item.mediaBadge}
          </span>
        )}
        <button
          type="button"
          onClick={() => onExpand(0)}
          aria-label={`Ingrandisci immagine: ${item.title}`}
          className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-slate-900/75 text-white backdrop-blur-sm transition-colors hover:bg-[#185CFF]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  if (item.mediaSrc && item.mediaType === "video") {
    const isPortrait = item.mediaOrientation === "portrait";
    return (
      <div className="relative flex aspect-[16/10] w-full items-center justify-center overflow-hidden border-b border-slate-200 bg-[#0B1528]">
        <div
          aria-hidden="true"
          className="bg-navy-grid pointer-events-none absolute inset-0 opacity-60"
        />
        <video
          src={`${item.mediaSrc}#t=0.5`}
          poster={item.poster}
          controls
          playsInline
          preload="metadata"
          className={`relative z-10 h-full w-full ${
            isPortrait ? "object-contain" : "object-cover"
          }`}
        />
        {item.mediaBadge && (
          <span className="pointer-events-none absolute top-3 left-3 z-20 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
            <span className="h-1.5 w-1.5 rounded-full bg-[#185CFF]" />
            {item.mediaBadge}
          </span>
        )}
        <button
          type="button"
          onClick={() => onExpand(0)}
          aria-label={`Apri video a schermo intero: ${item.title}`}
          className="absolute top-3 right-3 z-20 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/25 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-[#185CFF]"
        >
          <Maximize2 className="h-3.5 w-3.5" />
        </button>
      </div>
    );
  }

  if (item.mediaSrc && item.mediaType === "youtube") {
    return (
      <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-[#0B1528]">
        <iframe
          src={item.mediaSrc}
          title={item.title}
          className="h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden border-b border-slate-200 bg-[#0B1528] p-5 text-white">
      <div
        aria-hidden="true"
        className="bg-navy-grid pointer-events-none absolute inset-0"
      />
      <img
        src="/images/logo-circle.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -bottom-10 h-44 w-44 select-none opacity-[0.12]"
      />
      <div className="relative flex items-center justify-between">
        <span className="rounded-md border border-white/15 bg-white/5 px-2.5 py-0.5 font-mono text-[10px] font-semibold tracking-wider text-[#60A5FA]">
          {item.code} // {item.tag.toUpperCase()}
        </span>
        <img
          src="/images/logo-circle.svg"
          alt="MOV3"
          className="h-7 w-7 object-contain"
        />
      </div>
      <div className="relative">
        <p className="font-mono text-[10px] uppercase tracking-widest text-slate-400">
          MOV3 PROJECT S.R.L. · FIELD DISPATCH
        </p>
        <p className="mt-1 line-clamp-2 text-sm font-semibold text-white/95">
          {item.title}
        </p>
      </div>
    </div>
  );
}

export function NewsClient() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [activeFilter, setActiveFilter] =
    useState<NewsFilterCategory>("Tutti");
  const [lightboxState, setLightboxState] = useState<{
    item: NewsItem;
    galleryIndex: number;
  } | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const itemParam = searchParams.get("item") || searchParams.get("id");
    if (!itemParam) return;
    const match = newsItems.find((item) => item.id === itemParam);
    if (match) {
      setHighlightedId(match.id);
      if (match.mediaType === "video" && match.mediaSrc) {
        setLightboxState({ item: match, galleryIndex: 0 });
      } else {
        const el = document.getElementById(`news-${match.id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    }
  }, [searchParams]);

  function handleCloseLightbox() {
    setLightboxState(null);
    if (searchParams.get("item") || searchParams.get("id")) {
      router.replace("/news", { scroll: false });
    }
  }

  function stepGallery(delta: number) {
    if (!lightboxState || !lightboxState.item.gallery) return;
    const total = lightboxState.item.gallery.length;
    setLightboxState({
      ...lightboxState,
      galleryIndex: (lightboxState.galleryIndex + delta + total) % total,
    });
  }

  const showResearch =
    activeFilter === "Tutti" ||
    activeFilter === "Ricerca & Modelli di Prestazione";
  const showEvents =
    activeFilter === "Tutti" || activeFilter === "Eventi & Academy";

  const filtered = showEvents ? newsItems : [];
  const totalCount =
    (showResearch ? researchArticles.length : 0) + filtered.length;

  const featuredArticle = filtered.find(
    (item) => item.featured && item.gallery && item.gallery.length > 0
  );
  const regularItems = filtered.filter((item) => item.id !== featuredArticle?.id);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Category Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filtra contenuti News e Ricerca"
            className="inline-flex flex-wrap gap-2"
          >
            {CATEGORY_FILTERS.map((category) => {
              const active = activeFilter === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveFilter(category)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                    active
                      ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#185CFF]/50 hover:bg-white hover:text-[#185CFF]"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-slate-500">
            {totalCount}{" "}
            {totalCount === 1 ? "CONTENUTO" : "CONTENUTI"}
          </p>
        </div>

        {/* HOSTED SCIENTIFIC RESEARCH CARDS (RDM Authorship / MOV3 Hosting Platform) */}
        {showResearch && (
          <div className="mt-10 space-y-6">
            {researchArticles.map((article) => (
              <motion.article
                key={article.slug}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="overflow-hidden rounded-2xl border border-[#185CFF]/35 bg-[#0B1528] text-white shadow-[0_10px_34px_rgba(11,21,40,0.16)]"
              >
                <div className="grid grid-cols-1 items-center gap-6 p-6 sm:p-8 lg:grid-cols-12">
                  {/* Left: RDM Authorship Logo + Content */}
                  <div className="lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E6FF00]/45 bg-[#E6FF00]/15 px-3 py-1 font-mono text-[10px] font-bold tracking-wider text-[#E6FF00]">
                        <BookOpen className="h-3 w-3" />
                        {article.badge}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#60A5FA]">
                        <BarChart3 className="h-3.5 w-3.5" />8 Grafici
                        Interattivi · Collana 12 Capitoli
                      </span>
                    </div>

                    <h2 className="mt-4 text-xl font-extrabold leading-snug tracking-tight text-white sm:text-2xl">
                      {article.title}
                    </h2>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                      {article.excerpt}
                    </p>

                    <div className="mt-5 flex flex-wrap items-center gap-4">
                      <Link
                        href={`/news/${article.slug}`}
                        className="inline-flex items-center gap-2 rounded-xl bg-[#185CFF] px-5 py-2.5 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(24,92,255,0.35)] transition-colors hover:bg-[#1045D1]"
                      >
                        Leggi Capitolo 1 &amp; Grafici
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                      <span className="font-mono text-[11px] text-slate-400">
                        {article.readTime}
                      </span>
                    </div>
                  </div>

                  {/* Right: Clear Two-Tier Visual Hierarchy (RDM Author vs MOV3 Platform) */}
                  <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-white/[0.04] p-4 lg:col-span-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-14 w-20 shrink-0 items-center justify-center rounded-lg bg-white p-2">
                        <img
                          src={article.authorLogo}
                          alt="Logo RDM — Riccardo Di Maio"
                          className="h-full w-full object-contain"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono text-[9.5px] font-bold uppercase tracking-wider text-[#E6FF00]">
                          AUTORE ORIGINALE
                        </p>
                        <p className="mt-0.5 text-xs font-bold text-white">
                          Riccardo Di Maio (RDM, 2021)
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5 border-t border-white/10 pt-3">
                      <img
                        src="/images/logo-circle.svg"
                        alt="MOV3"
                        className="h-6 w-6 shrink-0 rounded-full object-cover"
                      />
                      <p className="text-[11px] leading-snug text-slate-300">
                        Pubblicato e ospitato su piattaforma{" "}
                        <strong className="text-white">MOV3</strong>
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        {/* FEATURED EDITORIAL ARTICLE WITH 3-IMAGE GALLERY (Photo + 2 Full Flyers, Zero Cropping!) */}
        {featuredArticle && featuredArticle.gallery && (
          <motion.article
            id={`news-${featuredArticle.id}`}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
            className={`mt-10 scroll-mt-40 overflow-hidden rounded-2xl border bg-white shadow-[0_6px_28px_rgba(15,23,42,0.06)] ${
              highlightedId === featuredArticle.id
                ? "border-[#185CFF] ring-2 ring-[#185CFF]/25"
                : "border-slate-200"
            }`}
          >
            {/* Top Editorial Meta Header */}
            <div className="border-b border-slate-200 bg-[#F8FAFC] px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px]">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#185CFF]/30 bg-[#185CFF]/10 px-3 py-0.5 font-semibold text-[#185CFF]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#185CFF]" />
                  {featuredArticle.categoryLabel ?? featuredArticle.tag}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600">
                  <Calendar className="h-3.5 w-3.5 text-[#185CFF]" />
                  {featuredArticle.date}
                </span>
                {featuredArticle.location && (
                  <span className="inline-flex items-center gap-1 text-slate-600">
                    <MapPin className="h-3.5 w-3.5 text-[#185CFF]" />
                    {featuredArticle.location}
                  </span>
                )}
              </div>

              <h2 className="mt-3 text-xl font-extrabold leading-snug tracking-tight text-slate-900 sm:text-2xl lg:text-[1.75rem]">
                {featuredArticle.title}
              </h2>
            </div>

            {/* 3-Image Visual Showcase: Main Event Photo + 2 Uncropped Flyers (object-contain) */}
            <div className="border-b border-slate-200 bg-[#0B1528] p-4 sm:p-6">
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Main Live Course Photo (Left 6 cols) */}
                <button
                  type="button"
                  onClick={() =>
                    setLightboxState({ item: featuredArticle, galleryIndex: 0 })
                  }
                  className="group relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-slate-900 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] lg:col-span-6 lg:aspect-auto lg:min-h-[380px]"
                >
                  <img
                    src={featuredArticle.gallery[0].src}
                    alt={featuredArticle.gallery[0].caption}
                    className="h-full w-full object-cover object-[center_58%] transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-md border border-white/20 bg-slate-950/80 px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider text-white backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E6FF00]" />
                    FOTO EVENTO · ROMA
                  </span>
                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-lg border border-white/25 bg-slate-950/80 px-2.5 py-1.5 font-mono text-[10px] font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-[#185CFF]">
                    <ZoomIn className="h-3.5 w-3.5" />
                    Ingrandisci
                  </span>
                </button>

                {/* 2 Official Flyers (Right 6 cols, 2 columns side-by-side, STRICT object-contain — ZERO text cropped!) */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
                  {featuredArticle.gallery.slice(1).map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() =>
                        setLightboxState({
                          item: featuredArticle,
                          galleryIndex: i + 1,
                        })
                      }
                      className="group relative flex aspect-[4/5] w-full flex-col items-center justify-center overflow-hidden rounded-xl border border-white/15 bg-black p-2 text-left transition-colors hover:border-[#38BDF8]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <img
                        src={img.src}
                        alt={img.caption}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.02]"
                      />
                      <span className="absolute right-2.5 bottom-2.5 inline-flex items-center gap-1 rounded-md border border-white/25 bg-slate-950/85 px-2 py-1 font-mono text-[9.5px] font-semibold text-white backdrop-blur-sm transition-colors group-hover:bg-[#185CFF]">
                        <ZoomIn className="h-3 w-3" />
                        {i === 0 ? "Locandina" : "Programma"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
              <p className="mt-3 text-center font-mono text-[10.5px] text-slate-400">
                Clicca sulla foto o sulle due locandine per aprirle a schermo
                intero e leggere il programma integrale.
              </p>
            </div>

            {/* Technical Narrative + Highlights + Upcoming 2027 Callout */}
            <div className="p-6 sm:p-8">
              <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                {/* Narrative Copy (Left 7 cols) */}
                <div className="space-y-4 text-sm leading-relaxed text-slate-700 sm:text-[15px] lg:col-span-7">
                  {featuredArticle.bodyParagraphs?.map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}

                  {featuredArticle.programHighlights && (
                    <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
                      <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#185CFF]">
                        Temi &amp; Moduli Trattati nella Giornata
                      </p>
                      <ul className="mt-3 space-y-2">
                        {featuredArticle.programHighlights.map((hl) => (
                          <li
                            key={hl}
                            className="flex items-start gap-2.5 text-xs font-medium text-slate-700 sm:text-sm"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#185CFF]" />
                            <span>{hl}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                {/* Highlighted Callout Box: Upcoming North & South Italy 2027 Editions (Right 5 cols) */}
                {featuredArticle.callout && (
                  <div className="lg:col-span-5">
                    <div className="flex h-full flex-col justify-between rounded-2xl border border-[#185CFF]/40 bg-[#0B1528] p-6 text-white shadow-[0_12px_32px_rgba(11,21,40,0.18)]">
                      <div>
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E6FF00] px-3 py-1 font-mono text-[10px] font-extrabold tracking-wider text-[#0B1528]">
                          <Sparkles className="h-3 w-3" />
                          {featuredArticle.callout.badge}
                        </span>

                        <h3 className="mt-4 text-lg font-bold leading-snug text-white sm:text-xl">
                          {featuredArticle.callout.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-slate-300">
                          {featuredArticle.callout.text}
                        </p>

                        <div className="mt-5 grid grid-cols-2 gap-2.5">
                          <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                            <p className="font-mono text-[10px] font-bold text-[#60A5FA]">
                              TAPPA NORD ITALIA
                            </p>
                            <p className="mt-1 text-xs text-slate-300">
                              Data e sede in arrivo
                            </p>
                          </div>
                          <div className="rounded-xl border border-white/15 bg-white/5 p-3">
                            <p className="font-mono text-[10px] font-bold text-[#60A5FA]">
                              TAPPA SUD ITALIA
                            </p>
                            <p className="mt-1 text-xs text-slate-300">
                              Data e sede in arrivo
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="mt-6">
                        <Link
                          href={featuredArticle.callout.ctaHref}
                          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#185CFF] px-5 py-3 text-sm font-semibold text-white shadow-[0_4px_14px_rgba(24,92,255,0.35)] transition-colors hover:bg-[#1045D1]"
                        >
                          {featuredArticle.callout.ctaLabel}
                          <ArrowRight className="h-4 w-4" />
                        </Link>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </motion.article>
        )}

        {/* Regular News & Media Grid */}
        {totalCount === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center">
            <p className="font-mono text-xs font-semibold text-slate-500">
              NESSUN ELEMENTO IN QUESTA CATEGORIA
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Nuovi aggiornamenti e contenuti multimediali saranno pubblicati a
              breve.
            </p>
          </div>
        ) : regularItems.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {regularItems.map((item, idx) => (
              <motion.article
                key={item.id}
                id={`news-${item.id}`}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className={`flex flex-col overflow-hidden rounded-xl border bg-[#F8FAFC] shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF] hover:bg-white ${
                  highlightedId === item.id
                    ? "border-[#185CFF] ring-2 ring-[#185CFF]/25"
                    : "border-slate-200"
                }`}
              >
                <NewsMediaSurface
                  item={item}
                  onExpand={(gIdx = 0) =>
                    setLightboxState({ item, galleryIndex: gIdx })
                  }
                />

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[10.5px] text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3 text-[#185CFF]" />
                        {item.date}
                      </span>
                      {item.location && (
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3 w-3 text-[#185CFF]" />
                          {item.location}
                        </span>
                      )}
                    </div>

                    <h2 className="mt-3 text-base font-bold leading-snug text-slate-900">
                      {item.title}
                    </h2>
                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                      {item.excerpt}
                    </p>
                  </div>

                  {item.linkUrl && (
                    <div className="mt-5 border-t border-slate-200/80 pt-4">
                      {item.isExternalLink ? (
                        <a
                          href={item.linkUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#185CFF] hover:text-[#1045D1]"
                        >
                          {item.linkLabel ?? "Apri Risorsa"}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : (
                        <Link
                          href={item.linkUrl}
                          className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[#185CFF] hover:text-[#1045D1]"
                        >
                          {item.linkLabel ?? "Approfondisci"}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        ) : null}
      </div>

      {/* Full-Screen Media & Gallery Lightbox Modal */}
      <AnimatePresence>
        {lightboxState && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 p-3 backdrop-blur-sm sm:p-5"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxState.item.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-[#0B1528] shadow-2xl"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-3.5 text-white">
                <div className="flex min-w-0 items-center gap-2">
                  {lightboxState.item.mediaType === "video" && (
                    <Play className="h-4 w-4 shrink-0 text-[#60A5FA]" />
                  )}
                  <span className="truncate text-sm font-semibold">
                    {lightboxState.item.gallery
                      ? lightboxState.item.gallery[lightboxState.galleryIndex]
                          ?.caption
                      : lightboxState.item.title}
                  </span>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {lightboxState.item.gallery &&
                    lightboxState.item.gallery.length > 1 && (
                      <span className="font-mono text-xs text-slate-400">
                        {lightboxState.galleryIndex + 1} /{" "}
                        {lightboxState.item.gallery.length}
                      </span>
                    )}
                  <button
                    type="button"
                    onClick={handleCloseLightbox}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:bg-white/10 hover:text-white"
                    aria-label="Chiudi anteprima media"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="relative flex flex-1 items-center justify-center overflow-auto p-4">
                {lightboxState.item.gallery &&
                lightboxState.item.gallery.length > 0 ? (
                  <>
                    <img
                      src={
                        lightboxState.item.gallery[lightboxState.galleryIndex]
                          .src
                      }
                      alt={
                        lightboxState.item.gallery[lightboxState.galleryIndex]
                          .caption
                      }
                      className="mx-auto max-h-[78vh] w-auto max-w-full rounded-lg object-contain"
                    />
                    {lightboxState.item.gallery.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() => stepGallery(-1)}
                          aria-label="Immagine precedente"
                          className="absolute left-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-[#185CFF]"
                        >
                          <ChevronLeft className="h-5 w-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => stepGallery(1)}
                          aria-label="Immagine successiva"
                          className="absolute right-3 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-slate-950/80 text-white backdrop-blur-sm transition-colors hover:bg-[#185CFF]"
                        >
                          <ChevronRight className="h-5 w-5" />
                        </button>
                      </>
                    )}
                  </>
                ) : lightboxState.item.mediaType === "image" ? (
                  <img
                    src={lightboxState.item.mediaSrc}
                    alt={lightboxState.item.title}
                    className="mx-auto max-h-[78vh] w-auto rounded-lg object-contain"
                  />
                ) : lightboxState.item.mediaType === "video" ? (
                  <div className="flex items-center justify-center">
                    <video
                      src={lightboxState.item.mediaSrc}
                      poster={lightboxState.item.poster}
                      controls
                      autoPlay
                      playsInline
                      className="mx-auto max-h-[78vh] w-auto max-w-full rounded-lg bg-black object-contain"
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full">
                    <iframe
                      src={lightboxState.item.mediaSrc}
                      title={lightboxState.item.title}
                      className="h-full w-full rounded-lg"
                      allowFullScreen
                    />
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

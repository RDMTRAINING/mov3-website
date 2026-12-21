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
} from "lucide-react";
import { newsItems, type NewsItem, type NewsTag } from "@/content/news";

const TAG_FILTERS: Array<"Tutti" | NewsTag> = [
  "Tutti",
  "Sul Campo",
  "Corsi & Formazione",
  "Tecnologia",
  "Eventi",
];

function NewsMediaSurface({
  item,
  onExpand,
}: {
  item: NewsItem;
  onExpand: () => void;
}) {
  if (item.mediaSrc && item.mediaType === "image") {
    return (
      <div className="group/media relative aspect-[16/10] w-full overflow-hidden border-b border-slate-200 bg-slate-100">
        <img
          src={item.mediaSrc}
          alt={item.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover/media:scale-[1.03]"
          loading="lazy"
        />
        <button
          type="button"
          onClick={onExpand}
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
          onClick={onExpand}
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

  // Clean MOV3 Technical Placeholder when no mediaSrc is uploaded yet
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
  const [activeTag, setActiveTag] = useState<"Tutti" | NewsTag>("Tutti");
  const [lightboxItem, setLightboxItem] = useState<NewsItem | null>(null);
  const [highlightedId, setHighlightedId] = useState<string | null>(null);

  useEffect(() => {
    const itemParam = searchParams.get("item") || searchParams.get("id");
    if (!itemParam) return;
    const match = newsItems.find((item) => item.id === itemParam);
    if (match) {
      setHighlightedId(match.id);
      if (match.mediaSrc) {
        setLightboxItem(match);
      } else {
        const el = document.getElementById(`news-${match.id}`);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      }
    }
  }, [searchParams]);

  function handleCloseLightbox() {
    setLightboxItem(null);
    if (searchParams.get("item") || searchParams.get("id")) {
      router.replace("/news", { scroll: false });
    }
  }

  const filtered =
    activeTag === "Tutti"
      ? newsItems
      : newsItems.filter((item) => item.tag === activeTag);

  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Tag Filter Bar */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-center">
          <div
            role="tablist"
            aria-label="Filtra news per categoria"
            className="inline-flex flex-wrap gap-2"
          >
            {TAG_FILTERS.map((tag) => {
              const active = activeTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveTag(tag)}
                  className={`rounded-lg border px-3.5 py-2 font-mono text-xs font-semibold transition-all ${
                    active
                      ? "border-[#185CFF] bg-[#185CFF] text-white shadow-sm"
                      : "border-slate-200 bg-slate-50 text-slate-700 hover:border-[#185CFF]/50 hover:bg-white hover:text-[#185CFF]"
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>

          <p className="font-mono text-xs text-slate-500">
            {filtered.length}{" "}
            {filtered.length === 1 ? "AGGIORNAMENTO" : "AGGIORNAMENTI"}
          </p>
        </div>

        {/* News & Media Grid */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-xl border border-slate-200 bg-[#F8FAFC] p-10 text-center">
            <p className="font-mono text-xs font-semibold text-slate-500">
              NESSUN ELEMENTO IN QUESTA CATEGORIA
            </p>
            <p className="mt-2 text-sm text-slate-600">
              Nuovi aggiornamenti e contenuti multimediali saranno pubblicati a
              breve.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((item, idx) => (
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
                  onExpand={() => setLightboxItem(item)}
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
        )}
      </div>

      {/* Media Lightbox Modal */}
      <AnimatePresence>
        {lightboxItem && lightboxItem.mediaSrc && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={handleCloseLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxItem.title}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B1528] shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-3.5 text-white">
                <div className="flex items-center gap-2">
                  {lightboxItem.mediaType === "video" && (
                    <Play className="h-4 w-4 text-[#60A5FA]" />
                  )}
                  <span className="text-sm font-semibold">
                    {lightboxItem.title}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleCloseLightbox}
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 text-slate-300 hover:bg-white/10 hover:text-white"
                  aria-label="Chiudi anteprima media"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="p-4">
                {lightboxItem.mediaType === "image" ? (
                  <img
                    src={lightboxItem.mediaSrc}
                    alt={lightboxItem.title}
                    className="mx-auto max-h-[75vh] w-auto rounded-lg object-contain"
                  />
                ) : lightboxItem.mediaType === "video" ? (
                  <div className="flex items-center justify-center">
                    <video
                      src={lightboxItem.mediaSrc}
                      poster={lightboxItem.poster}
                      controls
                      autoPlay
                      playsInline
                      className="mx-auto max-h-[78vh] w-auto max-w-full rounded-lg bg-black object-contain"
                    />
                  </div>
                ) : (
                  <div className="aspect-video w-full">
                    <iframe
                      src={lightboxItem.mediaSrc}
                      title={lightboxItem.title}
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

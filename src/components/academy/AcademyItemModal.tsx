"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Download, X } from "lucide-react";
import type { AcademyItem } from "@/content/academy";

interface AcademyItemModalProps {
  item: AcademyItem | null;
  onClose: () => void;
}

export function AcademyItemModal({ item, onClose }: AcademyItemModalProps) {
  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/65 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={item.title}
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[88vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-5">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-[#185CFF]/25 bg-[#185CFF]/10 px-2.5 py-0.5 font-mono text-[10.5px] font-semibold text-[#185CFF]">
                    {item.category} · {item.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {item.readTimeOrDuration}
                  </span>
                </div>
                <h3 className="mt-3 text-xl font-bold text-slate-900 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600">{item.subtitle}</p>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-900"
                aria-label="Chiudi dettaglio"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-6 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#185CFF]">
                Punti Chiave
              </p>
              <ul className="mt-3 space-y-2">
                {item.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#185CFF]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 space-y-5">
              {item.sections.map((sec) => (
                <div key={sec.heading}>
                  <h4 className="font-mono text-xs font-bold uppercase tracking-wider text-slate-900">
                    {sec.heading}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {sec.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-stretch justify-between gap-3 border-t border-slate-200 pt-5 sm:flex-row sm:items-center">
              {item.pdfUrl ? (
                <a
                  href={item.pdfUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#185CFF]"
                >
                  <Download className="h-4 w-4" />
                  {item.pdfLabel ?? "Scarica PDF"}
                </a>
              ) : (
                <span className="font-mono text-xs text-slate-500">
                  {item.dateOrStatus}
                </span>
              )}

              <Link
                href="/contatti"
                onClick={onClose}
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#185CFF] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#1045D1]"
              >
                Richiedi Informazioni / Workshop
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, CheckCircle2, Layers } from "lucide-react";
import { siteConfig } from "@/config/site";

export function HomeEcosystemPreview() {
  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0B1528] py-20 text-white sm:py-24">
      <div
        aria-hidden="true"
        className="bg-navy-grid pointer-events-none absolute inset-0"
      />
      <img
        src="/images/logo-circle.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-24 h-96 w-96 select-none opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
          {/* Left Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#60A5FA]">
              <img
                src="/images/logo-circle.svg"
                alt=""
                className="h-4 w-4 object-contain"
              />
              02 // ECOSISTEMA &amp; LABORATORIO MOBILE
            </div>

            <h2 className="mt-4 text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
              Piattaforme Proprietarie Interne &amp; Deliverable Certificati
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
              <strong className="text-white">MOV3 Assessment</strong> e{" "}
              <strong className="text-white">GyMov3</strong> sono piattaforme
              software proprietarie interne (sviluppate da Riccardo Di Maio e
              concesse in licenza a MOV3 Project S.r.l.) impiegate dal nostro
              staff — non app self-service in abbonamento. Il cliente riceve{" "}
              <strong className="text-white">
                Dossier Clinico-Funzionali PDF certificati
              </strong>{" "}
              (fino a 58 pagine validate <em>Human-in-the-Loop</em>) e{" "}
              <strong className="text-white">
                Programmi Individualizzati PDF
              </strong>
              , mentre{" "}
              <strong className="text-white">MOV3 Analytics</strong> è il
              Portale Web riservato ad Atleti, Staff e Club seguiti da MOV3.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/ecosistema"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#185CFF] px-6 py-3 text-sm font-semibold text-white shadow-[0_4px_16px_rgba(24,92,255,0.3)] transition-colors hover:bg-[#1045D1]"
              >
                Esplora Ecosistema &amp; Protocolli
                <ArrowRight className="h-4 w-4" />
              </Link>

              <a
                href={siteConfig.mov3AnalyticsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-5 py-3 font-mono text-xs font-semibold text-white transition-colors hover:border-[#185CFF] hover:bg-white/10"
              >
                M0V3 Analytics Live
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Right High-Contrast Technical Preview Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-[#185CFF]/60"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#60A5FA]">
                  PORTALE AREA CLIENTI
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[9.5px] font-semibold text-emerald-300">
                  <CheckCircle2 className="h-3 w-3" />
                  RISERVATO
                </span>
              </div>
              <h3 className="mt-3 text-base font-bold text-white">
                MOV3 Analytics
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Portale Web di telemetria e carico esterno riservato ad Atleti,
                Staff e Club seguiti da MOV3: LSI 0–100%, EWMA 28gg, Readiness,
                Clinica RTP e M0V3 Sentinel.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="rounded-xl border border-white/10 bg-white/[0.04] p-5 backdrop-blur-sm transition-colors hover:border-[#185CFF]/60"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] font-semibold tracking-wider text-[#60A5FA]">
                  SOFTWARE INTERNI → PDF
                </span>
                <Layers className="h-4 w-4 text-[#60A5FA]" />
              </div>
              <h3 className="mt-3 text-base font-bold text-white">
                MOV3 Assessment &amp; GyMov3
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Piattaforme interne di elaborazione biomeccanica e S&amp;C: il
                cliente riceve Dossier Clinico-Funzionali PDF fino a 58 pagine
                validate Human-in-the-Loop e Programmi Individualizzati PDF.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

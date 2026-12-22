import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { TeamSection } from "@/components/TeamSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Chi Siamo — Direzione Tecnica & Scientifica",
  description:
    "I Co-Founders di MOV3 PROJECT S.R.L.: Riccardo Di Maio (Direttore Scientifico), Fabio Coniglio (CEO) e Giulio Rubini (Technical Supervisor).",
  alternates: {
    canonical: "/chi-siamo",
  },
};

export default function ChiSiamoPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="04 // MOV3 PROJECT S.R.L."
          title="Chi Siamo"
          subtitle="La sinergia verticale tra scienza della prestazione, fisioterapia sportiva clinica e preparazione atletica nel professionismo internazionale."
          orbVariant="contatti"
        />
        <TeamSection />
        <section className="border-t border-slate-200 bg-[#F8FAFC] py-14">
          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center lg:px-8">
            <div>
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
                AVVIA UN CONFRONTO TECNICO
              </p>
              <h2 className="mt-1.5 text-2xl font-extrabold text-slate-900">
                Vuoi parlare direttamente con il nostro board?
              </h2>
            </div>
            <Link
              href="/contatti"
              className="inline-flex items-center gap-2 rounded-xl bg-[#185CFF] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#1045D1]"
            >
              Vai ai Contatti
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { AcademySubnav } from "@/components/academy/AcademySubnav";
import { AcademyResearchClient } from "@/components/academy/AcademyResearchClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ricerca & Metodo — MOV3 Academy",
  description:
    "Libreria scientifica di MOV3 Academy: studi originali sui modelli di prestazione, ricerca applicata e whitepaper metodologici con grafici interattivi.",
  alternates: {
    canonical: "/academy/ricerca",
  },
};

export default function AcademyRicercaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="02 // MOV3 ACADEMY — LIBRERIA SCIENTIFICA"
          title="Ricerca & Metodo"
          subtitle="Studi originali ospitati, analisi quantitative dei modelli di prestazione e whitepaper tecnici di biomeccanica e monitoraggio del carico."
          orbVariant="academy"
        />
        <AcademySubnav active="ricerca" />
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-xs text-slate-500 sm:px-6 lg:px-8">
              Caricamento Ricerca &amp; Metodo...
            </div>
          }
        >
          <AcademyResearchClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

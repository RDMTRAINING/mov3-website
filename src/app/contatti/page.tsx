import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { TeamSection } from "@/components/TeamSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Leadership & Contatti",
  description:
    "I Co-Founders di MOV3 PROJECT S.R.L. (Riccardo Di Maio, Giulio Rubini, Fabio Coniglio) e contatti per valutazioni, consulenza, workshop e partnership.",
  alternates: {
    canonical: "/contatti",
  },
};

export default function ContattiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="04 // MOV3 PROJECT S.R.L."
          title="Leadership & Contatti"
          subtitle="Scienza del movimento, fisioterapia sportiva e campo internazionale: scopri il board dei Co-Founders e avvia un confronto tecnico per atleti, club, federazioni o academy."
          orbVariant="contatti"
        />
        <TeamSection />
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-xs text-slate-500 sm:px-6 lg:px-8">
              Caricamento modulo di contatto...
            </div>
          }
        >
          <ContactSection />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

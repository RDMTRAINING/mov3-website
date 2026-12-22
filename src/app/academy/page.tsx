import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { AcademySubnav } from "@/components/academy/AcademySubnav";
import { AcademyClient } from "@/components/AcademyClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "MOV3 Academy",
  description:
    "Ricerca applicata, metodologia biomeccanica, whitepaper tecnici e corsi pratici di formazione per preparatori atletici, fisioterapisti e staff sportivi.",
  alternates: {
    canonical: "/academy",
  },
};

export default function AcademyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="02 // RESEARCH & EDUCATION"
          title="MOV3 Academy"
          subtitle="Approfondimenti metodologici, whitepaper tecnici e workshop pratici sull'impiego di pedane di forza, sensoristica IMU/GPS e traduzione del dato nelle decisioni quotidiane di campo."
          orbVariant="academy"
        />
        <AcademySubnav active="hub" />
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-xs text-slate-500 sm:px-6 lg:px-8">
              Caricamento MOV3 Academy...
            </div>
          }
        >
          <AcademyClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

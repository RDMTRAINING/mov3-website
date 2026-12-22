import { Suspense } from "react";
import type { Metadata } from "next";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { AcademySubnav } from "@/components/academy/AcademySubnav";
import { AcademyCoursesClient } from "@/components/academy/AcademyCoursesClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Corsi & Workshop — MOV3 Academy",
  description:
    "Corsi formativi, workshop pratici e percorsi su misura per preparatori atletici, fisioterapisti, club e federazioni.",
  alternates: {
    canonical: "/academy/corsi",
  },
};

export default function AcademyCorsiPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="02 // MOV3 ACADEMY — FORMAZIONE"
          title="Corsi & Workshop"
          subtitle="Percorsi operativi in aula e sul campo per preparatori atletici, fisioterapisti e staff tecnici sull'impiego delle tecnologie di valutazione e monitoraggio del carico."
          orbVariant="academy"
        />
        <AcademySubnav active="corsi" />
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-xs text-slate-500 sm:px-6 lg:px-8">
              Caricamento Corsi &amp; Workshop...
            </div>
          }
        >
          <AcademyCoursesClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

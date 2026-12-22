import type { Metadata } from "next";
import { ArrowUpRight, Download } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { EcosystemSection } from "@/components/EcosystemSection";
import { DeliverablesShowcase } from "@/components/DeliverablesShowcase";
import { HardwareStackSection } from "@/components/HardwareStackSection";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Ecosistema & M0V3 Analytics",
  description:
    "Piattaforma cloud M0V3 Analytics (7 macro-aree, IMU-First, M0V3 Sentinel) e Laboratorio Mobile M0V3 con protocolli verticali per sport di squadra e individuali.",
  alternates: {
    canonical: "/ecosistema",
  },
};

export default function EcosistemaPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="01 // PIATTAFORMA & PROTOCOLLI"
          title="Ecosistema & M0V3 Analytics"
          subtitle="Dalla piattaforma cloud proprietaria con approccio IMU-First ai protocolli strumentali verticali da 10 moduli: progettati per operare 365 giorni Outdoor e Indoor negli sport di squadra e individuali."
          orbVariant="ecosistema"
          extraAction={
            <div className="flex flex-wrap items-center gap-3">
              <a
                href={siteConfig.mov3AnalyticsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#185CFF] shadow-[0_6px_20px_rgba(11,21,40,0.18)] transition-colors hover:bg-blue-50"
              >
                Apri M0V3 Analytics Live
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.executiveDossierUrl}
                target="_blank"
                rel="noopener noreferrer"
                download="MOV3-Project-Executive-Dossier.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/10 px-4 py-3 font-mono text-xs font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/20"
              >
                <Download className="h-4 w-4" />
                Executive Dossier (PDF)
              </a>
            </div>
          }
        />

        <EcosystemSection />
        <DeliverablesShowcase />
        <HardwareStackSection />
      </main>
      <Footer />
    </div>
  );
}

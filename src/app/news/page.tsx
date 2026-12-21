import { Suspense } from "react";
import type { Metadata } from "next";
import { Instagram, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Navbar } from "@/components/Navbar";
import { StickyPageHeader } from "@/components/layout/StickyPageHeader";
import { NewsClient } from "@/components/NewsClient";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "News & Attività sul Campo",
  description:
    "Aggiornamenti dal campo, corsi di formazione applicata, novità tecnologiche M0V3 Analytics e galleria media di MOV3 PROJECT S.R.L.",
  alternates: {
    canonical: "/news",
  },
};

export default function NewsPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      <Navbar />
      <main className="flex-1">
        <StickyPageHeader
          badge="03 // FIELD DISPATCH & MEDIA"
          title="News & Attività sul Campo"
          subtitle="Aggiornamenti operativi dal campo, rilascio di nuove funzionalità M0V3 Analytics, corsi di formazione applicata e contenuti foto/video delle nostre attività."
          orbVariant="news"
          extraAction={
            <a
              href={siteConfig.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-white/15 px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:bg-white/25"
            >
              <Instagram className="h-4 w-4" />
              Segui {siteConfig.instagramHandle}
              <ArrowUpRight className="h-4 w-4 opacity-80" />
            </a>
          }
        />
        <Suspense
          fallback={
            <div className="mx-auto max-w-7xl px-4 py-16 font-mono text-xs text-slate-500 sm:px-6 lg:px-8">
              Caricamento News &amp; Media...
            </div>
          }
        >
          <NewsClient />
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

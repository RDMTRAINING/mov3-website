import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Cookie } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Cookie Policy",
  description: `Informativa sull'utilizzo dei cookie e dello storage locale tecnico — ${siteConfig.legalName}.`,
  alternates: {
    canonical: "/cookies",
  },
};

export default function CookiePolicyPage() {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-900">
      {/* Minimal Clinical Header */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-[#185CFF]/40 hover:bg-slate-50 hover:text-[#185CFF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Torna alla Home
          </Link>

          <Link href="/" aria-label="MOV3 Home">
            <img
              src="/images/wordmark-blue.png"
              alt="MOV3"
              className="h-6 w-auto object-contain"
            />
          </Link>
        </div>
      </header>

      {/* Main Legal Document */}
      <main className="flex-1 bg-[#F8FAFC] py-14 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-[0_2px_12px_rgba(15,23,42,0.03)] sm:p-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 font-mono text-[11px] font-semibold tracking-wider text-[#185CFF]">
              <Cookie className="h-3.5 w-3.5" />
              LEGAL // COOKIE POLICY
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Cookie Policy
            </h1>
            <p className="mt-2 font-mono text-xs text-slate-500">
              Informativa sull&apos;uso dei cookie e tecnologie di archiviazione locale — {siteConfig.legalName}
            </p>

            {/* Technical-Only Summary Banner */}
            <div className="mt-8 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-emerald-700">
                STATUS // ZERO TRACKING &amp; ZERO PROFILAZIONE
              </p>
              <p className="mt-2 text-sm leading-relaxed text-emerald-950">
                Il sito <span className="font-mono text-xs font-semibold">{siteConfig.siteUrl}</span> utilizza{" "}
                <strong>esclusivamente cookie e storage tecnici strettamente necessari</strong> al corretto funzionamento e alla sicurezza della navigazione. Non viene installato alcun cookie di profilazione, marketing o tracciamento pubblicitario di terze parti.
              </p>
            </div>

            {/* Structured Clauses */}
            <div className="mt-8 space-y-7 text-sm leading-relaxed text-slate-600">
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  01 // Cosa sono i cookie tecnici
                </h2>
                <p className="mt-2">
                  I cookie e gli strumenti di storage locale tecnici sono piccoli file di testo utilizzati esclusivamente per garantire la normale fruizione del sito web, la sicurezza della sessione e il corretto caricamento delle risorse applicative. Ai sensi della normativa vigente (Direttiva ePrivacy e Linee guida del Garante Privacy), per l&apos;utilizzo esclusivo di cookie tecnici non è richiesto il consenso preliminare dell&apos;utente.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  02 // Cookie di profilazione e terze parti
                </h2>
                <p className="mt-2">
                  Questo portale istituzionale <strong>non utilizza</strong>:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>Cookie di profilazione o retargeting pubblicitario (es. Meta Pixel, Google Ads).</li>
                  <li>Strumenti di tracciamento comportamentale di terze parti.</li>
                  <li>Widget social invasivi che rilasciano cookie di tracciamento durante la semplice visita delle pagine.</li>
                </ul>
                <p className="mt-2">
                  I collegamenti esterni presenti sul sito (come il profilo Instagram ufficiale o le piattaforme web dell&apos;ecosistema MOV3) aprono risorse distinte regolate dalle rispettive informative privacy e cookie.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  03 // Gestione tramite browser
                </h2>
                <p className="mt-2">
                  L&apos;utente può in ogni momento visualizzare, gestire o eliminare i cookie tecnici attraverso le impostazioni del proprio browser (Chrome, Safari, Firefox, Edge). La disabilitazione completa dello storage tecnico potrebbe tuttavia influire sul normale funzionamento di alcune funzionalità di rete.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  04 // Titolare e Contatti
                </h2>
                <p className="mt-2">
                  Titolare del trattamento: <strong>{siteConfig.legalName}</strong> — {siteConfig.location} — C.F./P.IVA {siteConfig.vatNumber}. Per qualsiasi chiarimento è possibile scrivere a{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-[#185CFF] hover:underline"
                  >
                    {siteConfig.email}
                  </a>{" "}
                  o consultare la nostra{" "}
                  <Link href="/privacy" className="font-medium text-[#185CFF] hover:underline">
                    Privacy Policy
                  </Link>
                  .
                </p>
              </section>
            </div>

            <div className="mt-10 border-t border-slate-200 pt-6">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#185CFF] hover:text-[#1045D1]"
              >
                <ArrowLeft className="h-4 w-4" />
                Torna alla Home
              </Link>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

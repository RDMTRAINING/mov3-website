import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Footer } from "@/components/Footer";

export const metadata: Metadata = {
  title: "Privacy & Cookie Policy",
  description: `Informativa sul trattamento dei dati personali ai sensi del Regolamento UE 2016/679 (GDPR) e Cookie Policy — ${siteConfig.legalName}.`,
  alternates: {
    canonical: "/privacy",
  },
};

export default function PrivacyPolicyPage() {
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
              <ShieldCheck className="h-3.5 w-3.5" />
              LEGAL // GDPR UE 2016/679
            </div>

            <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Privacy &amp; Cookie Policy
            </h1>
            <p className="mt-2 font-mono text-xs text-slate-500">
              Informativa sul trattamento dei dati personali ai sensi dell&apos;art. 13 del Regolamento (UE) 2016/679 (GDPR) e informativa sui cookie tecnici
            </p>

            {/* Data Controller Box */}
            <div className="mt-8 rounded-xl border border-slate-200 bg-[#F8FAFC] p-5">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[#185CFF]">
                01 // Titolare del Trattamento
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {siteConfig.legalName}
              </p>
              <p className="mt-1 text-sm text-slate-600">
                Sede Legale: {siteConfig.location}
              </p>
              <p className="text-sm text-slate-600">
                P.IVA e C.F.: {siteConfig.vatNumber}
              </p>
              <p className="text-sm text-slate-600">
                PEC:{" "}
                <a
                  href={`mailto:${siteConfig.pec}`}
                  className="font-medium text-[#185CFF] hover:underline"
                >
                  {siteConfig.pec}
                </a>
              </p>
              <p className="text-sm text-slate-600">
                Email:{" "}
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="font-medium text-[#185CFF] hover:underline"
                >
                  {siteConfig.email}
                </a>
              </p>
            </div>

            {/* Structured Clauses */}
            <div className="mt-8 space-y-7 text-sm leading-relaxed text-slate-600">
              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  02 // Tipologia di dati trattati
                </h2>
                <p className="mt-2">
                  Attraverso il sito web <span className="font-mono text-xs text-slate-800">{siteConfig.siteUrl}</span> vengono trattati esclusivamente i dati personali conferiti volontariamente dall&apos;utente tramite il modulo di contatto o l&apos;invio diretto di comunicazioni email (nome e cognome, indirizzo email, organizzazione o ruolo professionale, area di interesse e contenuto del messaggio), oltre ai dati tecnici di navigazione strettamente necessari al funzionamento del protocollo HTTP/HTTPS.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  03 // Finalità e base giuridica del trattamento
                </h2>
                <p className="mt-2">
                  I dati personali sono trattati esclusivamente per:
                </p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5">
                  <li>
                    Rispondere alle richieste di informazioni, consulenza tecnica, valutazione biomeccanica, partnership o iscrizione ai corsi MOV3 Academy inviate dall&apos;utente (<strong>base giuridica:</strong> esecuzione di misure precontrattuali adottate su richiesta dell&apos;interessato, art. 6, par. 1, lett. b, GDPR).
                  </li>
                  <li>
                    Adempiere ad eventuali obblighi di legge, regolamentari o amministrativi applicabili al Titolare (<strong>base giuridica:</strong> adempimento di un obbligo legale, art. 6, par. 1, lett. c, GDPR).
                  </li>
                </ul>
                <p className="mt-2">
                  I dati non sono ceduti a terzi per finalità commerciali né utilizzati per attività di profilazione automatizzata o marketing non richiesto.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  04 // Modalità di trattamento e periodo di conservazione
                </h2>
                <p className="mt-2">
                  Il trattamento avviene mediante strumenti informatici e telematici con misure di sicurezza tecniche e organizzative adeguate a impedire accessi non autorizzati, perdita o divulgazione indebita. I dati raccolti per rispondere a richieste di contatto sono conservati per il tempo strettamente necessario alla gestione della richiesta e, comunque, non oltre <strong>24 mesi</strong> dall&apos;ultimo contatto utile, salvo l&apos;instaurazione di un rapporto contrattuale o obblighi normativi di conservazione più estesi.
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  05 // Diritti dell&apos;interessato
                </h2>
                <p className="mt-2">
                  Ai sensi degli articoli 15–22 del Regolamento (UE) 2016/679, l&apos;interessato ha il diritto di ottenere dal Titolare l&apos;accesso ai propri dati personali, la rettifica, la cancellazione (&ldquo;diritto all&apos;oblio&rdquo;), la limitazione del trattamento, la portabilità dei dati e di opporsi al trattamento, nonché di proporre reclamo all&apos;Autorità Garante per la protezione dei dati personali.
                </p>
                <p className="mt-2">
                  Per esercitare i propri diritti è possibile scrivere in qualsiasi momento via PEC a{" "}
                  <a
                    href={`mailto:${siteConfig.pec}`}
                    className="font-medium text-[#185CFF] hover:underline"
                  >
                    {siteConfig.pec}
                  </a>{" "}
                  oppure via email a{" "}
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="font-medium text-[#185CFF] hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                  .
                </p>
              </section>

              <section>
                <h2 className="font-mono text-xs font-semibold uppercase tracking-wider text-slate-900">
                  06 // Cookie Policy (Esclusivamente Cookie Tecnici)
                </h2>
                <p className="mt-2">
                  Il presente sito utilizza <strong>esclusivamente cookie tecnici strettamente necessari</strong> al corretto funzionamento e alla sicurezza dell&apos;infrastruttura web (es. bilanciamento, caching edge e protezione anti-abuso).
                </p>
                <p className="mt-2">
                  Non vengono installati cookie di profilazione pubblicitaria, pixel di tracciamento marketing o cookie analitici invasivi di terze parti. Ai sensi delle Linee Guida del Garante Privacy, per i soli cookie tecnici strettamente necessari non è richiesto il consenso preliminare né alcun banner/cookie-wall invasivo.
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

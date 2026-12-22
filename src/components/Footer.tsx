import Link from "next/link";
import { ArrowUpRight, Instagram, Mail, FileText, MapPin } from "lucide-react";
import { siteConfig } from "@/config/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden border-t border-white/10 bg-[#0B1528] text-slate-300">
      {/* Subtle Dark Navy Grid & Asymmetric Logo Watermark */}
      <div
        aria-hidden="true"
        className="bg-navy-grid pointer-events-none absolute inset-0 opacity-70"
      />
      <img
        src="/images/logo-circle.svg"
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 select-none opacity-[0.07]"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-3">
              <img
                src="/images/logo-circle.svg"
                alt="MOV3 Emblem"
                className="h-10 w-10 object-contain"
              />
              <img
                src="/images/wordmark-black.png"
                alt="MOV3"
                className="h-6 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
              Performance &amp; Data Intelligence: integrazione di preparazione
              atletica, fisioterapia sportiva e biomeccanica per sport
              individuali e di squadra.
            </p>
            <div className="mt-4 space-y-1 font-mono text-[11px] text-slate-400">
              <p className="font-semibold text-slate-200">
                {siteConfig.legalName}
              </p>
              <p className="inline-flex items-center gap-1.5">
                <MapPin className="h-3 w-3 shrink-0 text-[#185CFF]" />
                <span>Sede Legale: {siteConfig.location}</span>
              </p>
              <p>P.IVA e C.F.: {siteConfig.vatNumber}</p>
              <p>
                PEC:{" "}
                <a
                  href={`mailto:${siteConfig.pec}`}
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  {siteConfig.pec}
                </a>
              </p>
            </div>
          </div>

          {/* Navigation Summary */}
          <div className="md:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Navigazione
            </h3>
            <ul className="mt-4 space-y-2.5">
              {siteConfig.navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-300 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform & Channels */}
          <div className="md:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-widest text-slate-400">
              Ecosistema &amp; Risorse
            </h3>
            <div className="mt-4 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={siteConfig.mov3AnalyticsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs font-semibold text-white transition-colors hover:border-[#185CFF] hover:bg-[#185CFF]/20"
                >
                  <span className="h-2 w-2 rounded-full bg-[#185CFF]" />
                  M0V3 Analytics
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href={siteConfig.executiveDossierUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  download="MOV3-Project-Executive-Dossier.pdf"
                  className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/5 px-3.5 py-2 font-mono text-xs font-semibold text-slate-200 transition-colors hover:border-[#185CFF] hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5 text-[#185CFF]" />
                  Executive Dossier (PDF) ↓
                </a>
              </div>

              <div className="flex flex-col gap-2 pt-2 text-sm text-slate-300">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Mail className="h-4 w-4 text-[#185CFF]" />
                  {siteConfig.email}
                </a>
                <a
                  href={siteConfig.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 transition-colors hover:text-white"
                >
                  <Instagram className="h-4 w-4 text-[#185CFF]" />
                  {siteConfig.instagramHandle}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 lg:flex-row lg:items-center">
          <p className="leading-relaxed">
            © {year} MOV3 Project S.r.l. — Tutti i diritti riservati. Tecnologie
            e protocolli valutativi proprietari concessi in licenza a MOV3
            Project S.r.l.
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <Link
              href={siteConfig.legalLinks.privacyPolicy}
              className="font-medium text-slate-300 transition-colors hover:text-white"
            >
              Privacy &amp; Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

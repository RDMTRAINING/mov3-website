import Link from "next/link";
import { ArrowRight } from "lucide-react";

const FOUNDERS = [
  {
    name: "Riccardo Di Maio",
    role: "Co-Founder & Direttore Scientifico",
    focus:
      "Performance Analysis, Modelli Prestativi GPS/IMU & S&C in ambito Nazionale Rugby e Tennis Professionistico ATP.",
    image: "/images/team/riccardo.webp",
  },
  {
    name: "Fabio Coniglio",
    role: "Co-Founder & Amministratore Delegato (CEO)",
    focus:
      "Fisioterapia Sportiva Clinica, Riabilitazione & Return-to-Play.",
    image: "/images/team/fabio.webp",
  },
  {
    name: "Giulio Rubini",
    role: "Co-Founder & Technical Supervisor",
    focus:
      "Fisioterapia Sportiva & Preparazione Atletica nel Circuito Professionistico Internazionale.",
    image: "/images/team/giulio.webp",
  },
];

export function HomeTechnicalDirection() {
  return (
    <section className="relative border-b border-slate-200 bg-[#F8FAFC] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              BOARD &amp; LEADERSHIP // MOV3 PROJECT S.R.L.
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              La Direzione Tecnica &amp; Scientifica
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              La sinergia verticale tra scienza del movimento, fisioterapia
              clinica e campo internazionale dei tre co-fondatori di MOV3
              Project S.r.l.
            </p>
          </div>

          <Link
            href="/chi-siamo"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-4 py-2.5 font-mono text-xs font-bold text-slate-800 transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
          >
            Scopri il Team Completo
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FOUNDERS.map((founder) => (
            <div
              key={founder.name}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_2px_10px_rgba(15,23,42,0.03)] transition-all hover:border-[#185CFF]/50"
            >
              <div className="flex items-center gap-4">
                <img
                  src={founder.image}
                  alt={founder.name}
                  className="h-16 w-16 shrink-0 rounded-xl border border-slate-200 object-cover object-top"
                />
                <div className="min-w-0">
                  <h3 className="text-base font-extrabold text-slate-900">
                    {founder.name}
                  </h3>
                  <p className="mt-0.5 font-mono text-[10.5px] font-semibold text-[#185CFF]">
                    {founder.role}
                  </p>
                </div>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3.5 text-xs leading-relaxed text-slate-600 sm:text-sm">
                {founder.focus}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

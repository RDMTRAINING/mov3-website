import Link from "next/link";
import { ArrowRight, Compass, GraduationCap } from "lucide-react";

export function ResearchConsultingBridge() {
  return (
    <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6 sm:p-7">
      <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
        <div className="max-w-2xl">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
            DAL METODO ALLA PRATICA // MOV3 PROJECT
          </p>
          <p className="mt-1.5 text-base font-bold leading-snug text-slate-900 sm:text-lg">
            Vuoi applicare questo metodo di analisi del carico esterno nel tuo
            Club o formarti dal vivo con il nostro staff?
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/academy/corsi"
            className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-bold text-slate-900 transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
          >
            <GraduationCap className="h-4 w-4 text-[#185CFF]" />
            Scopri i Corsi MOV3 Academy
          </Link>
          <Link
            href="/contatti?tema=consulenza-analisi"
            className="inline-flex items-center gap-2 rounded-xl bg-[#185CFF] px-4 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1045D1]"
          >
            <Compass className="h-4 w-4" />
            Richiedi una Consulenza Tecnica
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}

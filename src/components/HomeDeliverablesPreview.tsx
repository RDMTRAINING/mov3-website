import Link from "next/link";
import { ArrowRight, BarChart3, Dumbbell, FileText } from "lucide-react";

const OUTPUTS = [
  {
    code: "OUTPUT 01 // MOV3 ASSESSMENT",
    title: "Dossier Clinico-Funzionale PDF (58 p.)",
    description:
      "Performance Radar 5 assi, Mappa Asimmetrie L/R (ForceDecks, NordBord, DynaMo, Synapse), indici campo EDI/TPS/GRS/PCI e Roadmap clinica validata Human-in-the-Loop.",
    badge: "PDF Certificato",
    icon: FileText,
  },
  {
    code: "OUTPUT 02 // AREA CLIENTI",
    title: "Portale Web MOV3 Analytics",
    description:
      "Profilo esagonale ACWR & Before Tomorrow (7gg vs 28gg), Batteria LSI 0–100% con Scudo Cronico 28gg e Lente Clinica Multi-Corsia con Gym 70/30.",
    badge: "Web App Riservata",
    icon: BarChart3,
  },
  {
    code: "OUTPUT 03 // GYMOV3 ENGINE",
    title: "Programmazione S&C & VBT PDF",
    description:
      "Schede individualizzate a Superset con target VBT (m/s), prescrizione eccentrica/pliometrica, matrice biomeccanica completa e transfer specifico di campo.",
    badge: "Scheda Tecnica PDF",
    icon: Dumbbell,
  },
];

export function HomeDeliverablesPreview() {
  return (
    <section className="relative border-b border-slate-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              I DELIVERABLE MOV3 // COSA RICEVI CONCRETAMENTE
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
              Dal Dato Grezzo alla Decisione Operativa
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Esplora le anteprime interattive dei report PDF certificati, del
              portale Area Clienti MOV3 Analytics e delle schede S&amp;C VBT.
            </p>
          </div>

          <Link
            href="/ecosistema#deliverable"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#185CFF] px-5 py-2.5 text-xs font-bold text-white transition-colors hover:bg-[#1045D1]"
          >
            Esplora le Anteprime Interattive
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OUTPUTS.map((item) => {
            const Icon = item.icon;
            return (
              <Link
                key={item.code}
                href="/ecosistema#deliverable"
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 transition-all hover:border-[#185CFF] hover:bg-white hover:shadow-[0_10px_28px_rgba(24,92,255,0.08)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#185CFF]">
                      {item.code}
                    </span>
                    <span className="rounded-full border border-slate-200 bg-white px-2.5 py-0.5 font-mono text-[9.5px] font-semibold text-slate-600">
                      {item.badge}
                    </span>
                  </div>
                  <div className="mt-4 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#0B1528] text-[#E6FF00]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-extrabold leading-snug text-slate-900 group-hover:text-[#185CFF]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                    {item.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-end border-t border-slate-200/80 pt-3">
                  <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#185CFF]">
                    Vedi Anteprima
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

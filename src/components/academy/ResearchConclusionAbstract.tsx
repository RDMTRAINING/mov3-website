import { CheckCircle2, FileCheck2, Sparkles } from "lucide-react";
import { Mov3Logo } from "@/components/ui/Mov3Logo";

export interface ResearchConclusionFullProps {
  variant?: "full";
  brand?: "MOV3" | "RDM";
  title?: string;
  context: string;
  findings: { lead: string; detail: string }[];
  takeHome: string;
  signature?: string;
}

export interface ResearchConclusionCompactProps {
  variant: "compact";
  brand?: "MOV3" | "RDM";
  title?: string;
  summary: string;
  takeHome?: string;
  signature?: string;
}

export type ResearchConclusionAbstractProps =
  | ResearchConclusionFullProps
  | ResearchConclusionCompactProps;

export function ResearchConclusionAbstract(
  props: ResearchConclusionAbstractProps
) {
  const brand = props.brand ?? "RDM";
  const isMov3 = brand === "MOV3";
  const signature =
    props.signature ?? (isMov3 ? "MOV3 Project S.r.l." : "RDM Research");

  if (props.variant === "compact") {
    return (
      <section
        aria-label="Sintesi del capitolo"
        className="mt-10 overflow-hidden rounded-2xl border border-slate-200 border-l-4 border-l-[#185CFF] bg-[#F8FAFC] p-5 shadow-[0_4px_18px_rgba(15,23,42,0.04)] sm:p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
            <FileCheck2 className="h-3.5 w-3.5" />
            {props.title ?? "SINTESI DEL CAPITOLO // EVIDENZA CHIAVE"}
          </span>
          <span className="rounded-md bg-[#0B1528] px-2 py-0.5 font-mono text-[10px] font-bold text-[#E6FF00]">
            {signature}
          </span>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-800">
          {props.summary}
        </p>

        {props.takeHome && (
          <p className="mt-2.5 border-t border-slate-200 pt-2.5 text-xs font-semibold text-slate-700">
            <span className="font-mono text-[10.5px] uppercase text-[#185CFF]">
              Take-Home:
            </span>{" "}
            {props.takeHome}
          </p>
        )}
      </section>
    );
  }

  return (
    <section
      aria-label="Abstract Conclusivo"
      className="mt-12 overflow-hidden rounded-2xl border border-slate-200 border-t-4 border-t-[#185CFF] bg-white shadow-[0_8px_28px_rgba(15,23,42,0.06)]"
    >
      {/* Header Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 bg-[#F8FAFC] px-5 py-4 sm:px-6">
        <div>
          <p className="inline-flex items-center gap-1.5 font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
            <Sparkles className="h-3.5 w-3.5" />
            ABSTRACT CONCLUSIVO // SINTESI DELLE EVIDENZE
          </p>
          <h3 className="mt-1 text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
            {props.title ?? "Abstract Conclusivo — Cosa Dimostra Questa Ricerca"}
          </h3>
        </div>
        <div className="flex items-center gap-2">
          {isMov3 && <Mov3Logo alt="MOV3" compactHat className="h-7 w-7 shrink-0" />}
          <span className="rounded-md bg-[#0B1528] px-2.5 py-1 font-mono text-[10.5px] font-bold tracking-wider text-[#E6FF00]">
            {signature}
          </span>
        </div>
      </div>

      {/* 3 Structured Blocks */}
      <div className="space-y-5 p-5 sm:p-6">
        {/* 1. Contesto & Dataset */}
        <div className="rounded-xl border border-slate-200/90 bg-[#F8FAFC] p-4">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-slate-500">
            01 // CONTESTO &amp; DATASET
          </p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-800">
            {props.context}
          </p>
        </div>

        {/* 2. Cosa Dimostra lo Studio */}
        <div>
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
            02 // COSA DIMOSTRA LO STUDIO
          </p>
          <ul className="mt-3 space-y-3">
            {props.findings.map((f, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#185CFF]" />
                <span>
                  <strong className="text-slate-900">{f.lead}</strong>{" "}
                  {f.detail}
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* 3. Implicazione Pratica per lo Staff (Take-Home Message) */}
        <div className="rounded-xl border border-[#185CFF]/30 bg-[#0B1528] p-4 text-white sm:p-5">
          <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E6FF00]">
            03 // IMPLICAZIONE PRATICA PER LO STAFF (TAKE-HOME MESSAGE)
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-100">
            {props.takeHome}
          </p>
        </div>
      </div>
    </section>
  );
}

export const RUGBY_7S_GENERAL_ABSTRACT: Omit<
  ResearchConclusionFullProps,
  "variant"
> = {
  title: "Abstract Conclusivo — Sintesi Generale della Monografia (RDM, 2021)",
  context:
    "Indagine longitudinale su 6 stagioni internazionali europee (2014–2020), oltre 100 match ufficiali e circa 1.200 sequenze di gioco effettivo nel Rugby Sevens.",
  findings: [
    {
      lead: "La prestazione è governata dalla densità delle sequenze e dal costo accelerativo/metabolico, non dai soli metri totali:",
      detail:
        "la partita si articola in fasi effettive prevalentemente sotto i 45–60 s in cui la Potenza Metabolica, le accelerazioni rapportate alla velocità d'ingresso, le frenate e i cambi di direzione impongono sollecitazioni neuromuscolari molto superiori a quanto stimato dalle sole soglie di velocità lineare.",
    },
    {
      lead: "Capacità di reiterazione in recupero incompleto e specificità rispetto al Rugby a 15:",
      detail:
        "la qualità discriminante d'élite risiede nella capacità di ripetere cluster di azioni ad alta potenza (>20 e >35 W/kg) separati da micro-recuperi brevi (<20–30 s), rendendo il modello energetico, meccanico e tattico del Sevens strutturalmente distinto da quello del Rugby Union a 15 giocatori.",
    },
  ],
  takeHome:
    "Costruire l'allenamento sulle medie al minuto dell'intera gara sottostima sistematicamente i picchi reali; la programmazione deve ancorarsi alle sequenze critiche di gioco (Worst-Case Scenarios), alla densità di reiterazione e al rapporto specifico azione/recupero.",
  signature: "RDM Research · 2021",
};

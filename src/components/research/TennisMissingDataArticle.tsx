import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { StandaloneResearchArticle } from "@/data/researchArticles";
import { Mov3Logo } from "@/components/ui/Mov3Logo";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import {
  ResearchBibliography,
  type BibliographyEntry,
} from "./ResearchBibliography";
import { ResearchConsultingBridge } from "./ResearchConsultingBridge";
import {
  Chart1TelemetryCoverage,
  Chart2ZeroFillingDisaster,
  Chart3LooBenchmark,
  Chart4DataGovernanceSchema,
} from "./TennisMissingDataCharts";

interface TennisMissingDataArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "55,5% Giorni",
    label: "Errata classificazione ACWR con zero-filling (101 falsi rossi + 126 falsi underload su 564 gg)",
  },
  {
    value: "−45,4%",
    label: "Sottostima media della Base Cronica 28gg (6.328 AU grezzi vs 11.468 AU continui)",
  },
  {
    value: "r = 0,952 / 0,943",
    label: "Accuratezza Leave-One-Out (n = 245) del modello stratificato MOV3 su TL e DecHI",
  },
  {
    value: "+0,1 vs −55,1",
    label: "Azzeramento del bias sulle frenate di gara rispetto alla stima su durata generica",
  },
];

const MISSING_DATA_REFERENCES: BibliographyEntry[] = [
  {
    authors:
      "Windt, J., Ardern, C. L., Gabbett, T. J., Khan, K. M., Cook, C. E., Sporer, B. C., & Zumbo, B. D. (2018).",
    title:
      "Getting the most out of intensive longitudinal data: A methodological review of workload–injury studies.",
    journal: "BMJ Open, 8(10), e022626.",
  },
  {
    authors:
      "Myers, N. L., Aguilar, K. V., Mexicano, G., Farnsworth, J. L., Knudson, D., & Kibler, W. B. (2019).",
    title:
      "The acute:chronic workload ratio is associated with injury in junior tennis players.",
    journal: "Medicine & Science in Sports & Exercise, 52(5), 1196–1200.",
  },
  {
    authors:
      "Impellizzeri, F. M., Tenan, M. S., Kempton, T., Novak, A., & Coutts, A. J. (2020).",
    title:
      "Acute:chronic workload ratio: Conceptual issues and fundamental pitfalls.",
    journal:
      "International Journal of Sports Physiology and Performance, 15(6), 907–913.",
  },
  {
    authors: "Griffin, A., Kenny, I. C., Comyns, T. M., & Lyons, M. (2021).",
    title:
      "The association between the acute:chronic workload ratio and injury and its application in team sports: A systematic review / Missing data handling in training load monitoring.",
    journal: "Sports Medicine.",
  },
  {
    authors:
      "Benson, L. C., Stilling, C., Owoeye, O. B. A., & Emery, C. A. (2021).",
    title:
      "Evaluating methods for imputing missing data from longitudinal monitoring of athlete workload.",
    journal: "Journal of Sports Science and Medicine, 20(2), 187–195.",
  },
  {
    authors:
      "Harper, D. J., McBurnie, A. J., Santos, T. D., Eriksrud, O., Evans, M., Cohen, D. D., Rhodes, D., Carling, C., & Kiely, J. (2022).",
    title:
      "Biomechanical and neuromuscular performance requirements of horizontal deceleration: A review with implications for random intermittent multi-directional sports.",
    journal: "Sports Medicine, 52(10), 2321–2354.",
  },
];

export function TennisMissingDataArticle({
  paper,
}: TennisMissingDataArticleProps) {
  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      {/* KPI Bar */}
      <div className="mb-10 grid grid-cols-2 gap-3 sm:grid-cols-4">
        {KPI_BAR.map((item) => (
          <div
            key={item.label}
            className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4"
          >
            <p className="font-mono text-lg font-extrabold text-[#185CFF] sm:text-xl">
              {item.value}
            </p>
            <p className="mt-1 text-[11px] leading-snug text-slate-600">
              {item.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Section Index */}
      <nav
        aria-label="Indice articolo"
        className="mb-10 rounded-xl border border-slate-200 bg-white p-4"
      >
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
          STRUTTURA DELLO STUDIO MOV3
        </p>
        <ol className="grid grid-cols-1 gap-1.5 text-xs font-medium text-slate-700 sm:grid-cols-2">
          <li>
            <a href="#sezione-1" className="hover:text-[#185CFF]">
              1. Il mito del 100% di indossabilità nel circuito ATP
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Il disastro matematico dello zero-filling (564 gg)
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. Architettura del modello stratificato MOV3
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Validazione Leave-One-Out su 245 sessioni reali
            </a>
          </li>
          <li>
            <a href="#sezione-5" className="hover:text-[#185CFF]">
              5. Governance del dato: le Due Leggi di Separazione
            </a>
          </li>
          <li>
            <a href="#riferimenti" className="hover:text-[#185CFF]">
              Abstract conclusivo &amp; Riferimenti bibliografici
            </a>
          </li>
        </ol>
      </nav>

      {/* SECTION 1 */}
      <section id="sezione-1" className="scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 01 // REALTA OPERATIVA DEL CIRCUITO MONDIALE
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Perché nel Tennis Professionistico il &ldquo;100% di Indossabilità del
          Sensore&rdquo; è un Mito Operativo
        </h2>
        <p className="leading-relaxed text-slate-700">
          A differenza dei campionati nazionali di squadra — dove lo staff
          controlla quotidianamente lo spogliatoio e distribuisce i sensori — nel
          circuito ATP l&apos;atleta viaggia su quattro continenti, disputa
          tornei Slam, incontri di doppio e allenamenti congiunti in cui il
          corpetto GPS/IMU può non essere indossato per comfort agonistico,
          vincoli logistici o cambi rapidi di programma (<em>Windt et al., 2018</em>
          ; <em>Griffin et al., 2021</em>; <em>Benson et al., 2021</em>).
        </p>
        <p className="leading-relaxed text-slate-700">
          La mappatura di <strong>20 mesi reali (N = 440 sessioni)</strong>{" "}
          mostra una distribuzione non casuale dei buchi di telemetria: il{" "}
          <strong>58,4% (n = 257)</strong> è acquisito direttamente dal sensore
          (con punte del <code>72,8%</code> negli allenamenti on-site di torneo e{" "}
          <code>62,4%</code> nei practice match), mentre il{" "}
          <strong>41,6% (n = 183)</strong> si concentra esattamente negli eventi
          agonistici più onerosi — <strong>50,4%</strong> dei singolari ufficiali
          (<code>60/119</code>, con picco negli Slam 3 su 5) e{" "}
          <strong>81,2%</strong> dei doppi (<code>26/32</code>) — che dispongono
          tuttavia di una <strong>durata ufficiale certificata al minuto</strong>{" "}
          dal cronometraggio ATP.
        </p>

        <Chart1TelemetryCoverage />
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // CONTAMINAZIONE AUTOREGRESSIVA (564 GIORNI)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Disastro Matematico dello &ldquo;Zero-Filling&rdquo;: Cosa Succede
          all&apos;ACWR se Ignori una Sessione Mancante
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nelle metriche rolling a finestra mobile (<code>7 giorni</code> su{" "}
          <code>28 giorni</code>), un singolo match Slam da 3h30&apos; non
          registrato e lasciato implicitamente a <code>0 AU</code> contamina
          l&apos;intero sistema per <strong>28 giorni consecutivi</strong>{" "}
          producendo due errori opposti e ugualmente pericolosi (
          <em>Impellizzeri et al., 2020</em>; <em>Myers et al., 2019</em>):
        </p>
        <ul className="space-y-2.5 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            <strong>Giorni 1–7 (Effetto Falso Scarico):</strong> azzera il
            numeratore acuto, mascherando i picchi reali (in finale Slam{" "}
            <code>C3</code> da <code>20.638 AU</code>, il tracciato solo-sensore
            legge <code>1.882 AU</code> e restituisce un assurdo{" "}
            <strong>ACWR = 0,42</strong>).
          </li>
          <li className="leading-relaxed">
            <strong>Giorni 8–28 (Effetto Bomba sul Denominatore):</strong> quando
            l&apos;atleta torna a indossare regolarmente il sensore (es. torneo
            ATP 500 <code>C1</code>, <code>5/5</code> match misurati), il
            denominatore cronico mutilato (<code>9.906</code> vs{" "}
            <code>15.852 AU</code>) genera un{" "}
            <strong>falso allarme rosso (ACWR = 1,84 vs 1,10 reale)</strong>.
          </li>
        </ul>

        <Chart2ZeroFillingDisaster />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // S. FORECAST ENGINE STRATIFICATO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Architettura del Modello Predittivo Stratificato MOV3
        </h2>
        <p className="leading-relaxed text-slate-700">
          Moltiplicare i minuti mancanti per una media unica globale non basta.
          Sulle <strong>245 sessioni principali misurate (&gt;10 min)</strong>,
          il <code>TL/min</code> globale varia poco tra allenamento e partita (
          <code>24,24 – 25,84 AU/min</code>, tranne il Doppio a{" "}
          <code>21,71</code>), ma i tassi al minuto delle componenti ad alto
          impatto neuromuscolare scalano fino a{" "}
          <strong>2,5× – 5,3×</strong> nel Singolare Ufficiale rispetto al
          Tennis Base (<code>TL High</code>: <code>6,31</code> vs{" "}
          <code>2,41 AU/min</code>; <code>DecHI</code>: <code>1,47</code> vs{" "}
          <code>0,58/min</code>; <code>AccHI</code>: <code>1,22</code> vs{" "}
          <code>0,23/min</code>; <code>HML</code>: <code>4,00</code> vs{" "}
          <code>1,59 m/min</code>; <em>Harper et al., 2022</em>).
        </p>

        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
            EQUAZIONE DI IMPUTAZIONE INDIVIDUALIZZATA STRATIFICATA
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-900 sm:text-base">
            L̂<sub>m,i</sub>(T, c) = T · r̄<sub>m,i</sub>
            <sup>(c)</sup> &nbsp;&nbsp;con&nbsp;&nbsp; r̄<sub>m,i</sub>
            <sup>(c)</sup> = [ Σ<sub>s ∈ S(i,c)</sub> L<sub>m,s</sub> ] / [ Σ
            <sub>s ∈ S(i,c)</sub> T<sub>s</sub> ]
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Dove <code>T</code> è la durata certificata della sessione mancante,{" "}
            <code>c ∈ &#123;Base, Torneo, Set, Doppio, Match&#125;</code> è la
            classe contestuale e <code>r̄</code> è la densità storica individuale
            dell&apos;atleta <code>i</code> per la metrica <code>m</code> in
            quella specifica classe.
          </p>
        </div>
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // VALIDAZIONE CIECA LEAVE-ONE-OUT (N = 245)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Validazione Incrociata Leave-One-Out su 245 Sessioni Misurate:
          Confronto tra 4 Metodi
        </h2>
        <p className="leading-relaxed text-slate-700">
          Rimuovendo a rotazione ciascuna delle <strong>245 sessioni reali</strong>{" "}
          e ricostruendola alla cieca con 4 approcci alternativi, la
          stratificazione contestuale MOV3 abbatte l&apos;errore assoluto e
          azzera completamente la sottostima sistematica sui match ufficiali
          (seleziona le metriche o la tabella <em>Tassi / min</em> nel pannello
          interattivo):
        </p>

        <Chart3LooBenchmark />
      </section>

      {/* SECTION 5 */}
      <section id="sezione-5" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 05 // GOVERNANCE DEL DATO IN MOV3 ANALYTICS
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Protocollo di Governance del Dato MOV3: Quando USARE e Quando
          ESCLUDERE i Dati Ricostruiti
        </h2>
        <p className="leading-relaxed text-slate-700">
          Un sistema professionale di Data Science applicata allo sport non
          mescola mai indistintamente dati misurati e dati imputati: in{" "}
          <strong>MOV3 Analytics</strong> ogni riga ricostruita porta un flag
          certificato (<code>Imputed = Y</code>) governato da due binari
          rigorosamente separati.
        </p>

        <Chart4DataGovernanceSchema />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        brand="MOV3"
        context="Audit metodologico e validazione incrociata Leave-One-Out (n = 245 sessioni misurate) su un archivio longitudinale di 440 sessioni e 564 giorni consecutivi nel circuito ATP (MOV3 Project S.r.l., 2026)."
        findings={[
          {
            lead: "Omettere le sessioni senza sensore rende l'ACWR inaffidabile nel 55,5% della stagione:",
            detail:
              "con un tasso fisiologico del 41,6% di eventi non indossati (concentrati in gare Slam e doppi), lasciare i dati mancanti a zero sottostima la Base Cronica a 28 giorni del −45,4% (6.328 vs 11.468 AU) e genera 101 giorni di falsi allarmi rossi e 126 giorni di falso de-allenamento.",
          },
          {
            lead: "La stratificazione per contesto dimezza l'errore sulle metriche eccentriche:",
            detail:
              "mentre una stima basata sulla sola durata generica sottostima ogni match di −55,1 decelerazioni intense e −255,2 AU di TL High, il modello MOV3 stratificato per tipologia di sessione raggiunge r = 0,952 sul Training Load e r = 0,943 sulle Decelerazioni Intense (MAE = 15,0 eventi, bias sui match +0,1).",
          },
        ]}
        takeHome="Un database professionale nel tennis d'élite deve marcare con un flag esplicito le sessioni ricostruite per escluderle dalle analisi biomeccaniche comparative, ma includerle sistematicamente tramite coefficienti individuali stratificati in tutti i calcoli di carico cronico e ACWR."
        signature="MOV3 Research // Data Science & Performance Lab, 2026"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={MISSING_DATA_REFERENCES} />
      </div>

      {/* CONSULTING BRIDGE */}
      <ResearchConsultingBridge />

      {/* Official MOV3 Attribution Footer */}
      <aside className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:col-span-8">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center">
              <Mov3Logo
                alt="MOV3 Project S.r.l."
                compactHat
                className="h-14 w-14"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
                RICERCA UFFICIALE MOV3 PROJECT S.R.L.
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                Ricerca Originale MOV3 Project S.r.l. — Direzione Scientifica
                &amp; Data Science Lab ({paper.originalYear})
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {paper.datasetSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                PUBBLICAZIONE UFFICIALE
              </p>
              <div className="mt-2.5 flex items-center gap-2.5">
                <Mov3Logo alt="MOV3" compactHat className="h-8 w-8" />
                <p className="text-xs font-semibold leading-snug text-slate-800">
                  {paper.publishedOnPlatformLabel}
                </p>
              </div>
              <p className="mt-1.5 text-[11px] text-slate-500">
                {paper.authorRoleInMov3}
              </p>
            </div>
            <div className="mt-4 border-t border-slate-100 pt-3">
              <Link
                href="/academy/ricerca"
                className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-[#185CFF] hover:text-[#1045D1]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Torna a Ricerca &amp; Metodo
              </Link>
            </div>
          </div>
        </div>
      </aside>
    </article>
  );
}

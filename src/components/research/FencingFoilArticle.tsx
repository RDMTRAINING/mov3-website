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
  Chart1BoutEmgAndCalibration,
  Chart2LungeComparison,
  Chart3RetreatInversion,
  Chart4TimingAndGuidelines,
} from "./FencingFoilCharts";

interface FencingFoilArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "5,00 ± 2,16 s",
    label: "Durata media 41 azioni d'assalto (ratio Lavoro:Recupero 1:1,83 su 10 min)",
  },
  {
    value: "R² = 0,9938",
    label: "Linearità calibrazione individuale GPS–sEMG su 30 m (e R² = 0,9776)",
  },
  {
    value: "51,3% → 63,9%",
    label: "Spostamento carico sull'Arto Posteriore nell'Affondo da assalto a secco",
  },
  {
    value: "52,3% → 57,4%",
    label: "Inversione arto dominante nell'Arretramento (Post. in gara → Ant. a secco)",
  },
];

const FENCING_REFERENCES: BibliographyEntry[] = [
  {
    authors: "Roi, G. S., & Bianchedi, D. (2008).",
    title:
      "The science of fencing: Implications for performance and injury prevention.",
    journal: "Sports Medicine, 38(6), 465–481.",
  },
  {
    authors:
      "Bottoms, L., Sinclair, J., Gabrysz, T., Szmatlan-Gabrysz, U., & Price, M. (2011).",
    title:
      "Physiological responses and energy expenditure to simulated epee fencing in elite female fencers.",
    journal: "Serbian Journal of Sports Sciences, 5(1), 17–20.",
  },
  {
    authors: "Gutiérrez-Dávila, M., Rojas, F. J., Antonio, R., & Navarro, E. (2013).",
    title:
      "Response timing in the lunge and target change in elite versus medium-level fencers.",
    journal: "European Journal of Sport Science, 13(4), 364–371.",
  },
  {
    authors: "Guilhem, G., Giroux, C., Couturier, A., Chollet, D., & Rabita, G. (2014).",
    title:
      "Mechanical and muscular coordination patterns during a high-level fencing lunge.",
    journal: "Medicine & Science in Sports & Exercise, 46(2), 341–350.",
  },
  {
    authors:
      "Turner, A., James, N., Dimitriou, L., Greenhalgh, A., Moody, J., Fulcher, D., Mias, E., & Kilduff, L. (2014).",
    title:
      "Determinants of olympic fencing performance and implications for strength and conditioning training.",
    journal: "Journal of Strength and Conditioning Research, 28(10), 3001–3011.",
  },
  {
    authors:
      "Chen, T. L. W., Wong, D. W. C., Wang, Y., Ren, S., Yan, F., & Zhang, M. (2017).",
    title: "Biomechanics of fencing sport: A scoping review.",
    journal: "PLOS ONE, 12(2), e0171578.",
  },
];

export function FencingFoilArticle({ paper }: FencingFoilArticleProps) {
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

      {/* Anatomical Reference Note */}
      <div className="mb-8 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 text-sm leading-relaxed text-slate-700">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
          NOTA ANATOMICO-FUNZIONALE // GUARDIA MANCINA &amp; sEMG 6 CANALI
        </p>
        <p className="mt-2">
          Il soggetto monitorato è una{" "}
          <strong>Fiorettista d&apos;Élite Nazionale in guardia mancina</strong>:
          l&apos;<strong>Arto Posteriore Propulsivo</strong> corrisponde
          all&apos;arto <strong>Destro (Dx)</strong> e l&apos;
          <strong>Arto Anteriore Direzionale/Frenante</strong> all&apos;arto{" "}
          <strong>Sinistro (Sx)</strong>. I 3 gruppi muscolari monitorati
          bilateralmente tramite elettromiografia di superficie indossabile a 6
          canali (<code>sEMG</code>) sono: <strong>Quadricipiti (Q)</strong>,{" "}
          <strong>Ischiocrurali (H)</strong> e <strong>Glutei (G)</strong>.
          Studio condotto in collaborazione con{" "}
          <strong>Frascati Scherma (2019)</strong>.
        </p>
      </div>

      {/* Quick Section Index */}
      <nav
        aria-label="Indice articolo"
        className="mb-10 rounded-xl border border-slate-200 bg-white p-4"
      >
        <p className="mb-2 font-mono text-[10px] font-bold uppercase tracking-widest text-slate-400">
          STRUTTURA DELLO STUDIO SPERIMENTALE
        </p>
        <ol className="grid grid-cols-1 gap-1.5 text-xs font-medium text-slate-700 sm:grid-cols-2">
          <li>
            <a href="#sezione-1" className="hover:text-[#185CFF]">
              1. Modello del fioretto &amp; calibrazione Potenza–sEMG
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Affondo: assalto reale vs a secco vs elastico
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. Arretramento: l&apos;inversione coordinativa (+27% ML)
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Affondo tecnico vs CMJ verticale e orizzontale
            </a>
          </li>
        </ol>
      </nav>

      {/* SECTION 1 */}
      <section id="sezione-1" className="scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 01 // MODELLO INTERMITTENTE &amp; CALIBRAZIONE GPS–sEMG
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Modello Prestativo Intermittente del Fioretto e Calibrazione
          Individuale Potenza–sEMG
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nella scherma olimpica gli spostamenti rapidissimi su spazi ultra-brevi
          in ambiente indoor rendono insufficiente il solo tracciamento GPS (
          <em>Roi &amp; Bianchedi, 2008</em>; <em>Bottoms et al., 2011</em>;{" "}
          <em>Turner et al., 2014</em>). Per superare questo limite metrologico,
          il protocollo ha costruito una{" "}
          <strong>curva di taratura individuale pre-sessione</strong> sui{" "}
          <code>30 metri</code> a 4 velocità crescenti con GPS + sEMG a 6 canali
          (<code>Muscle Load</code>), ottenendo una linearità quasi perfetta (
          <strong>y = 0,0695x − 1,2318, R² = 0,9938</strong> e{" "}
          <strong>y = 0,0396x + 1,8176, R² = 0,9776</strong>) capace di tradurre
          ogni azione in pedana in{" "}
          <strong>Potenza Muscolare Equivalente (W/kg)</strong>.
        </p>
        <p className="leading-relaxed text-slate-700">
          Nell&apos;assalto completo di <code>10 minuti</code> (
          <strong>41 azioni</strong>), il lavoro effettivo è risultato pari a{" "}
          <strong>205 s (3&apos;25&quot;)</strong> contro{" "}
          <strong>375 s (6&apos;15&quot;)</strong> di pausa (ratio{" "}
          <code>1 : 1,83</code>, durata media <code>5,00 ± 2,16 s</code>). La
          ripartizione mioelettrica globale (<code>399 AU</code>) vede prevalere
          l&apos;<strong>Arto Posteriore (54,1%, 216 AU)</strong> sull&apos;
          <strong>Arto Anteriore (45,9%, 183 AU)</strong>, con netta dominanza
          speculare dei <strong>Quadricipiti (53,2% dietro; 56,3% davanti)</strong>{" "}
          ma funzioni biomeccaniche alternate tra spinta concentrica e frenata
          eccentrica (<em>Guilhem et al., 2014</em>).
        </p>

        <Chart1BoutEmgAndCalibration />
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // IL RUOLO NASCOSTO DEL FATTORE COGNITIVO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          L&apos;Affondo (Assalto vs A Secco vs Con Elastico): Come l&apos;Assenza
          dell&apos;Avversario Cambia il Programma Motorio
        </h2>
        <p className="leading-relaxed text-slate-700">
          Confrontando le 3 modalità esecutive dell&apos;affondo (
          <em>Gutiérrez-Dávila et al., 2013</em>; <em>Guilhem et al., 2014</em>;{" "}
          <em>Chen et al., 2017</em>), emerge chiaramente come la sola geometria
          esteriore non garantisca la specificità neuromuscolare: in gara
          l&apos;arto anteriore rimane pre-attivato al <strong>48,7%</strong> per
          poter rimbalzare all&apos;indietro contro una risposta avversaria,
          mentre a secco crolla al <strong>36,1%</strong> e con elastico in
          trazione anteriore la velocità sale del <strong>+19,9%</strong> con
          appena <strong>+2,4%</strong> di lavoro muscolare reale (scaricando il
          quadricipite propulsivo al <code>38,8%</code>).
        </p>

        <Chart2LungeComparison />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // INVERSIONE COORDINATIVA NELL&apos;ARRETRAMENTO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          L&apos;Arretramento: Quando Più Carico Muscolare (+27%) Allena la
          Coordinazione Sbagliata
        </h2>
        <p className="leading-relaxed text-slate-700">
          In pedana reale l&apos;arretramento si sviluppa con passi brevissimi ad
          altissima frequenza controllati dalla frenata eccentrica dell&apos;
          <strong>Arto Posteriore (52,3%)</strong>. Fuori dal contesto tattico
          l&apos;atleta allunga la falcata generando più carico grezzo (
          <code>+19,2%</code> a secco, <code>+27,0%</code> con elastico), ma{" "}
          <strong>ribaltando la dominanza sull&apos;Arto Anteriore (57,4%)</strong>{" "}
          e riducendo la velocità nell&apos;elastico (<code>1,26</code> vs{" "}
          <code>1,39 m/s</code>).
        </p>

        <Chart3RetreatInversion />
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // AFFONDO TECNICO VS SALTI ESPLOSIVI CLASSICI
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Affondo Schermistico vs CMJ Verticale e Orizzontale Monopodalico su
          Pedana di Forza
        </h2>
        <p className="leading-relaxed text-slate-700">
          A causa della posizione di guardia con il{" "}
          <strong>piede posteriore extraruotato a ~90°</strong>, nell&apos;affondo
          del fioretto il <strong>Quadricipite Posteriore</strong> è il motore
          primario fin dal primo istante di spinta e il Gluteo interviene in
          chiusura; nel <strong>CMJ Orizzontale Monopodalico</strong> la sequenza
          è invertita (partenza <em>Hip-Dominant</em> di Ischiocrurali e Gluteo,
          seguita dal Quadricipite in fase 2). I salti esplosivi restano quindi
          mezzi eccellenti di costruzione generale e monitoraggio su pedana, ma
          non sostituiscono la coordinazione specifica dell&apos;affondo.
        </p>

        <Chart4TimingAndGuidelines />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        context="Studio biomeccanico multi-sensore (elettromiografia di superficie indossabile a 6 canali sEMG, pedana di forza e calibrazione lineare GPS–EMG R² = 0,994) condotto in collaborazione con Frascati Scherma (2019) da Di Maio R., Colli R., Lucarini L., Giella S., Polino P., Rubini G., Di Costanzo V. su una fiorettista d'élite nazionale lungo 41 assalti e batterie comparative a secco, con elastico e salti esplosivi."
        findings={[
          {
            lead: "Il fattore cognitivo modula direttamente la coordinazione muscolare:",
            detail:
              "nell'assalto reale (azioni medie 5,00 ± 2,16 s, ratio 1:1,83, dominanza quadricipiti 53–56%), l'affondo bilancia arto posteriore (51,3%) e anteriore (48,7%) per la pre-attivazione reattiva al ritorno in guardia. A secco senza avversario l'arto anteriore crolla al 36,1% (63,9% dietro), mentre nell'arretramento a secco il passo lungo ribalta l'arto dominante dalla frenata posteriore di gara (52,3% Post.) alla spinta anteriore (57,4% Ant.) pur esprimendo +19% / +27% di Muscle Load.",
          },
          {
            lead: "Limiti di elastici e salti classici:",
            detail:
              "l'elastico in trazione anteriore aumenta la velocità (+19,9%) senza incrementare il lavoro muscolare reale (+2,4%) e scaricando il quadricipite propulsivo (38,8%); CMJ e salti orizzontali presentano una sequenza Gluteo/Flessori → Quadricipite opposta alla spinta Quadricipite-dominante dettata dal piede posteriore a 90° nell'affondo.",
          },
        ]}
        takeHome="Nella scherma e negli sport di situazione, replicare a secco la sola forma geometrica del gesto senza incertezza percettivo-decisionale (scelta tra arresto, affondo o rimbalzo difensivo) addestra un programma neuromuscolare diverso da quello richiesto in gara."
        signature="Di Maio, Colli, Lucarini, Giella, Polino, Rubini, Di Costanzo · 2019"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={FENCING_REFERENCES} />
      </div>

      {/* CONSULTING BRIDGE */}
      <ResearchConsultingBridge />

      {/* Multi-Author & Hosting Attribution Footer */}
      <aside className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:col-span-8">
            <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5">
              <img
                src={paper.authorLogo}
                alt="Logo RDM"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
                AUTORI ORIGINALI DELLA RICERCA (2019)
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                {paper.authorName}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                Studio condotto in collaborazione con{" "}
                <strong>Frascati Scherma (2019)</strong>. {paper.datasetSummary}
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-between bg-white p-6 md:col-span-4">
            <div>
              <p className="font-mono text-[10px] font-semibold uppercase tracking-widest text-slate-500">
                CANALE DI DIVULGAZIONE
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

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
  Chart1SixTournamentWindows,
  Chart2AcwrMultiParamDivergence,
  Chart3ChronicShieldWave,
  Chart4Mov3AcwrDecisionMatrix,
} from "./TennisAcwrCharts";

interface TennisAcwrArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "11.953 ± 4.494",
    label: "Carico meccanico settimanale medio AU (81 sett. attive; picco 7gg 22.009 AU)",
  },
  {
    value: "≥ 13.500 AU",
    label: 'Soglia di "Scudo Cronico" (28gg) per assorbire titoli ATP 500 e finali Slam',
  },
  {
    value: "ACWR 1,80–1,94",
    label: "Spike critico sulle Decelerazioni Intense (DecHI) con base cronica <10.500 AU",
  },
  {
    value: "60% – 68%",
    label: "Finestra ottimale di scarico attivo post-picco (8.000–10.100 AU/sett)",
  },
];

const ACWR_REFERENCES: BibliographyEntry[] = [
  {
    authors: "Kovacs, M. S. (2007).",
    title: "Tennis physiology: Training the competitive athlete.",
    journal: "Sports Medicine, 37(3), 189–198.",
  },
  {
    authors: "Gabbett, T. J. (2016).",
    title:
      "The training—injury prevention paradox: Should athletes be training smarter and harder?",
    journal: "British Journal of Sports Medicine, 50(5), 273–280.",
  },
  {
    authors:
      "Hulin, B. T., Gabbett, T. J., Lawson, D. W., Caputi, P., & Sampson, J. A. (2016).",
    title:
      "The acute:chronic workload ratio predicts injury: High chronic workload may decrease injury risk in elite rugby league players.",
    journal: "British Journal of Sports Medicine, 50(4), 231–236.",
  },
  {
    authors:
      "Vanrenterghem, J., Nedergaard, N. J., Robinson, M. A., & Drust, B. (2017).",
    title:
      "Training load monitoring in team sports: A novel framework separating physiological and biomechanical load-adaptation pathways.",
    journal: "Sports Medicine, 47(11), 2135–2142.",
  },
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

export function TennisAcwrArticle({ paper }: TennisAcwrArticleProps) {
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
              1. Paradosso del calendario a eliminazione diretta
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Le 6 finestre torneo (C1–C6): 22.000 vs 15.200 AU
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. L&apos;amplificatore nascosto: ACWR Decelerazioni (DecHI)
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Post-Peak Landing: scarico attivo vs stop totale
            </a>
          </li>
          <li>
            <a href="#sezione-5" className="hover:text-[#185CFF]">
              5. Quadrante operativo MOV3 tra un torneo e l&apos;altro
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
          SEZIONE 01 // ANOMALIA DEL CALENDARIO ATP &amp; METODOLOGIA MOV3
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          L&apos;Anomalia del Calendario ATP rispetto agli Sport di Squadra: Il
          Paradosso dell&apos;Eliminazione Diretta
        </h2>
        <p className="leading-relaxed text-slate-700">
          Negli sport di squadra a calendario fisso (una gara ogni 7 giorni), il
          rapporto tra carico acuto a 7 giorni e carico cronico a 28 giorni (
          <strong>ACWR</strong>, <em>Acute:Chronic Workload Ratio</em>) oscilla
          fisiologicamente all&apos;interno di una banda prevedibile (
          <code>0,80 – 1,30</code>; <em>Gabbett, 2016</em>;{" "}
          <em>Hulin et al., 2016</em>). Nel tennis professionistico, invece, il
          volume competitivo settimanale non è programmabile a priori ma dipende
          interamente dalla sopravvivenza nel tabellone (<em>Kovacs, 2007</em>;{" "}
          <em>Myers et al., 2019</em>):
        </p>
        <ul className="space-y-2 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            un&apos;uscita al primo turno seguita da giorni di trasferimento può
            comprimere la settimana a <strong>5.500 – 7.500 AU</strong>,
            erodendo silenziosamente la base cronica;
          </li>
          <li className="leading-relaxed">
            al contrario, vincere un titolo o raggiungere l&apos;atto conclusivo
            di uno Slam impone <strong>5–7 match ad altissima densità</strong> in
            7–14 giorni, proiettando il carico mobile a 7 giorni oltre{" "}
            <strong>19.000 – 22.000 AU</strong> e oltre{" "}
            <strong>950 – 1.090 decelerazioni intense</strong>.
          </li>
        </ul>

        <div className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5">
          <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
            EQUAZIONE MULTI-PARAMETRICA MOV3 ANALYTICS
          </p>
          <p className="mt-2 font-mono text-sm font-bold text-slate-900 sm:text-base">
            ACWR<sub>m</sub>(t) = [ Σ<sub>k=0..6</sub> L<sub>m</sub>(t − k) ] /
            [ ¼ · Σ<sub>k=0..27</sub> L<sub>m</sub>(t − k) ]
          </p>
          <p className="mt-2 text-xs leading-relaxed text-slate-600">
            Dove <code>m</code> identifica selettivamente il{" "}
            <strong>Training Load 3D (AU)</strong>, la fascia esplosiva{" "}
            <strong>TL High (&gt;1,5 g)</strong> e le{" "}
            <strong>Decelerazioni ad Alta Intensità (DecHI)</strong>. In linea
            con il dibattito biostatistico sul <em>coupled vs uncoupled ACWR</em>{" "}
            (<em>Impellizzeri et al., 2020</em>), in MOV3 l&apos;ACWR non viene
            mai interpretato come un &ldquo;numero magico isolato&rdquo;, ma
            sempre letto in accoppiata al valore assoluto in <code>AU</code>{" "}
            della <strong>Base Cronica a 28 giorni</strong>.
          </p>
        </div>

        {/* Highlighted Methodological Box: MOV3 Continuity Engine */}
        <div className="rounded-2xl border border-blue-200 bg-blue-50/50 p-5 space-y-3.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
              BOX METODOLOGICO // MOV3 CONTINUITY ENGINE (ARCHITETTURA IBRIDA)
            </p>
            <span className="rounded-full border border-blue-200 bg-white px-2.5 py-0.5 font-mono text-[10px] font-bold text-slate-700">
              257 Sensore (58,4%) + 183 Ricostruite (41,6%)
            </span>
          </div>

          <p className="text-sm leading-relaxed text-slate-700">
            Sulle <strong>440 sessioni</strong> delle 85 settimane,{" "}
            <strong>257 sessioni (58,4%)</strong> provengono da acquisizione
            diretta del sensore IMU 3D e <strong>183 sessioni (41,6%)</strong> —
            concentrate nei tornei Slam o nei doppi disputati senza corpetto in
            gara — sono ricostruite tramite il{" "}
            <strong>motore di continuità MOV3</strong> basato sulla durata
            ufficiale moltiplicata per i coefficienti individuali stratificati
            per tipologia di sessione (<em>Windt et al., 2018</em>;{" "}
            <em>Benson et al., 2021</em>).
          </p>

          {/* Mini-Table: Zero-Filling Distortion vs MOV3 Continuity */}
          <div className="overflow-x-auto rounded-xl border border-blue-200/80 bg-white">
            <table className="w-full min-w-[440px] text-left text-xs">
              <thead className="border-b border-slate-200 bg-slate-50 font-mono text-[10px] uppercase text-slate-500">
                <tr>
                  <th className="px-3.5 py-2.5">Finestra</th>
                  <th className="px-3.5 py-2.5">Database Zero-Filling (Distorto)</th>
                  <th className="px-3.5 py-2.5">MOV3 Continuity Engine (Reale)</th>
                  <th className="px-3.5 py-2.5">Errore Evitato</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                <tr>
                  <td className="px-3.5 py-2.5 font-mono font-bold text-slate-900">
                    C1 (ATP 500)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-rose-700">
                    ACWR <strong>1,84</strong> (base 9.906 AU)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-emerald-700">
                    ACWR <strong>1,10</strong> (base 15.852 AU)
                  </td>
                  <td className="px-3.5 py-2.5 text-[11px]">
                    Falso allarme rosso per sottostima della base cronica
                  </td>
                </tr>
                <tr>
                  <td className="px-3.5 py-2.5 font-mono font-bold text-slate-900">
                    C3 (Finale Slam)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-amber-700">
                    ACWR <strong>0,42</strong> (senza match)
                  </td>
                  <td className="px-3.5 py-2.5 font-mono text-[#185CFF]">
                    ACWR <strong>1,42</strong> (17,5 h di gara)
                  </td>
                  <td className="px-3.5 py-2.5 text-[11px]">
                    Falso stato di de-allenamento in piena finale Slam
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <p className="text-xs leading-relaxed text-slate-600">
            <strong>Onestà metrologica:</strong> la divergenza sproporzionata tra{" "}
            <code>ACWR DecHI</code> e <code>ACWR TL</code> è verificata{" "}
            <strong>direttamente sui dati accelerometrici misurati</strong>{" "}
            nelle finestre ad alta copertura sensore (<strong>C1</strong> [5/5
            match reali], <strong>C2</strong> [6/8 match reali],{" "}
            <strong>C5</strong> [3/5 match reali] e <strong>C6</strong> [3/5
            match reali, dove è imputato tra i match chiave il breve ritiro da
            40 min]), mentre nelle finestre Slam <strong>C3 e C4</strong> la
            stima riflette fedelmente l&apos;accumulo volumetrico orario (
            <code>17,5 h</code> e <code>12,2 h</code> di gara) scalato sui
            profili individuali.
          </p>
        </div>
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // ANALISI COMPARATA DELLE 6 FINESTRE COMPETITIVE (C1–C6)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Le 6 Finestre Competitive a Confronto: Quando 22.000 AU Reggono e
          15.200 AU Rompono l&apos;Equilibrio
        </h2>
        <p className="leading-relaxed text-slate-700">
          L&apos;analisi delle <strong>85 settimane consecutive</strong> (
          <strong>440 sessioni IMU 3D</strong>, media{" "}
          <code>11.953 ± 4.494 AU/sett</code>, mediana <code>11.994 AU</code>)
          consente di confrontare 6 finestre archetipiche del calendario ATP:
          dalla tenuta impeccabile su base cronica massimale (
          <strong>C1</strong> e <strong>C2</strong>, fino a{" "}
          <strong>22.009 AU</strong> in 7 giorni) fino alla vulnerabilità
          autunnale (<strong>C5</strong> e <strong>C6</strong>), dove la base
          erosa sotto <code>10.500 AU/sett</code> trasforma un carico del{" "}
          <strong>−31% inferiore (15.278 AU)</strong> in uno spike critico su
          cemento indoor culminato nel ritiro al 40° minuto.
        </p>

        <Chart1SixTournamentWindows />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // BIOMECCANICA DELLE FRENATE VS VOLUME GLOBALE
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          L&apos;Amplificatore Nascosto: Perché l&apos;ACWR delle Frenate (DecHI)
          Anticipa il Rischio Rispetto al Volume Totale
        </h2>
        <p className="leading-relaxed text-slate-700">
          In tutte le fasi di picco agonistico analizzate, l&apos;ACWR delle{" "}
          <strong>Decelerazioni Intense (DecHI)</strong> e del{" "}
          <strong>TL High (&gt;1,5 g)</strong> supera sistematicamente di{" "}
          <strong>+0,15 .. +0,51 punti</strong> l&apos;ACWR del Training Load
          globale (<code>C1: 1,10 → 1,43</code>; <code>C2: 1,35 → 1,61</code> e{" "}
          <code>TL High 1,86</code>; <code>C5: 1,56 → 1,94</code>;{" "}
          <code>C6: 1,49 → 1,80</code>).
        </p>
        <p className="leading-relaxed text-slate-700">
          La spiegazione fisiologica e meccanica è netta (
          <em>Vanrenterghem et al., 2017</em>; <em>Harper et al., 2022</em>): le
          settimane di allenamento ordinario producono solo{" "}
          <code>34–76</code> frenate intense a seduta contro le{" "}
          <strong>182,8 medie di un match ufficiale ATP</strong>. Appena il
          giocatore disputa meno incontri, la base cronica specifica delle
          frenate si scarica molto più rapidamente rispetto al volume generale:
          al rientro in un tabellone profondo — specie su cemento — i tessuti
          muscolo-tendinei subiscono uno shock eccentrico relativo molto più
          violento di quello visibile dai soli minuti giocati.
        </p>

        <Chart2AcwrMultiParamDivergence />
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // GESTIONE DEL MICRO-TAPERING POST-PICCO
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          L&apos;Arte del &ldquo;Post-Peak Landing&rdquo;: Come Evitare il
          Collasso dello Scudo Cronico Dopo una Vittoria o un Ritiro
        </h2>
        <p className="leading-relaxed text-slate-700">
          Osservare i 14 giorni successivi a ogni picco competitivo distingue
          nettamente la gestione sostenibile dall&apos;erosione autunnale:
        </p>
        <ul className="space-y-2.5 pl-5 text-slate-700 list-disc">
          <li className="leading-relaxed">
            <strong>Atterraggio Controllato (C1, C2, C3):</strong> dopo
            settimane da <code>16.200 – 22.000 AU</code>, il carico non viene
            azzerato ma modulato a <strong>8.086 – 10.040 AU/sett</strong> (~
            <code>50%–62%</code> del picco acuto, <code>68%–84%</code> della
            media annua). Questo <strong>scarico attivo</strong> consente
            supercompensazione neuromuscolare mantenendo lo scudo cronico sopra{" "}
            <strong>12.632 – 13.374 AU/sett</strong>.
          </li>
          <li className="leading-relaxed">
            <strong>La Trappola dello &ldquo;Stop Totale&rdquo; (0 AU):</strong>{" "}
            una settimana di inattività assoluta o due uscite consecutive al 1°
            turno non compensate da blocchi sostitutivi (<em>top-up</em> ad alta
            intensità) abbattono la base cronica da <code>&gt;14.000 AU</code> a{" "}
            <code>&lt;9.500 AU</code> in meno di 21 giorni. Il giocatore si sente
            soggettivamente &ldquo;riposato&rdquo;, ma dispone di una tolleranza
            meccanica ridotta del <strong>35%</strong>, dove il primo torneo
            indoor profondo innesca il sovraccarico e fa precipitare la base a{" "}
            <code>7.206 AU</code>.
          </li>
        </ul>

        <Chart3ChronicShieldWave />
      </section>

      {/* SECTION 5 */}
      <section id="sezione-5" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 05 // PROTOCOLLO OPERATIVO MOV3 NEL CIRCUITO ATP
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Protocollo Operativo MOV3 per il Circuito ATP: 4 Regole di Gestione tra
          un Torneo e l&apos;Altro
        </h2>
        <p className="leading-relaxed text-slate-700">
          Incrociare in tempo reale il valore assoluto della{" "}
          <strong>Base Cronica 28gg (AU)</strong> con l&apos;
          <strong>ACWR delle Decelerazioni Intense (DecHI)</strong> permette di
          governare con precisione sia le settimane di successo sia le uscite
          precoci dal tabellone.
        </p>

        <Chart4Mov3AcwrDecisionMatrix />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        brand="MOV3"
        context="Monitoraggio longitudinale continuo MOV3 Project S.r.l. lungo 85 settimane consecutive (440 sessioni: 257 da sensore IMU 3D [58,4%] + 183 ricostruzioni stratificate via MOV3 Continuity Engine [41,6%]; media 11.953 ± 4.494 AU/sett) su un giocatore professionista del circuito ATP, con analisi comparata di 6 finestre competitive di picco (C1–C6)."
        findings={[
          {
            lead: 'Non è il carico assoluto a determinare il sovraccarico, ma lo "Scudo Cronico" che lo precede:',
            detail:
              "supportato da una base cronica a 28 giorni di 13.476 – 15.852 AU/sett, l'atleta ha assorbito senza criticità picchi estremi fino a 22.009 AU in 7 giorni e 1.064 decelerazioni intense (ACWR TL 1,10 – 1,42) conquistando titoli ATP 500 e raggiungendo finali Slam. Al contrario, quando pause o eliminazioni precoci hanno eroso la base cronica sotto 10.500 AU/sett, un carico settimanale inferiore del 31% (15.278 AU su cemento indoor) ha spinto l'ACWR delle decelerazioni intense a 1,80, esitando nel ritiro competitivo e in un dimezzamento della capacità cronica (7.206 AU).",
          },
          {
            lead: "Le decelerazioni intense anticipano l'allerta rispetto al volume:",
            detail:
              "nei picchi di torneo l'ACWR DecHI supera sistematicamente di +0,26 .. +0,38 punti l'ACWR del Training Load totale, rivelando stress eccentrici invisibili al solo minutaggio.",
          },
        ]}
        takeHome="Nel tennis professionistico le eliminazioni al primo turno vanno compensate subito con micro-blocchi eccentrici per non far crollare il denominatore cronico delle frenate, mentre i tornei vinti o finalizzati richiedono una settimana di scarico attivo al 60%–65% anziché lo stop totale."
        signature="MOV3 Research // Performance Lab, 2026"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={ACWR_REFERENCES} />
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
                &amp; Performance Lab ({paper.originalYear})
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

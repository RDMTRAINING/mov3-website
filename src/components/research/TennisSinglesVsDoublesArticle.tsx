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
  Chart1GpsSinglesVsDoubles,
  Chart2ImuZonesAndWcs,
  Chart3OnCourtSpectrum,
  Chart4DualEntryProtocol,
} from "./TennisSinglesVsDoublesCharts";

interface TennisSinglesVsDoublesArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "−50,1% TL High",
    label: "Dimezzamento quota esplosiva >1,5 g in Doppio (12,2% vs 24,5%, p = 0,0003)",
  },
  {
    value: "−64,2% · −83,4%",
    label: "Crollo distanza HML (175 vs 490 m, p = 0,0129) e sprint >20 km/h (p = 0,0144)",
  },
  {
    value: "−56,3% DecHI",
    label: "Frenate intense 77 vs 176 (p = 0,0007) e −69,1% sforzi >5 s (p = 0,0004)",
  },
  {
    value: "−12,2% Imb.",
    label: "Specificità laterale (p = 0,84) e salti verticali preservati a metà costo spalla",
  },
];

const DOUBLES_REFERENCES: BibliographyEntry[] = [
  {
    authors: "Crespo, M., & Miley, D. (1998).",
    title:
      "ITF Advanced Coaches Manual (Tactical & positional demands of singles and doubles play).",
    journal: "London: International Tennis Federation.",
  },
  {
    authors: "Kovacs, M. S. (2007).",
    title: "Tennis physiology: Training the competitive athlete.",
    journal: "Sports Medicine, 37(3), 189–198.",
  },
  {
    authors: "Fernandez-Fernandez, J., Sanz-Rivas, D., & Mendez-Villanueva, A. (2009).",
    title:
      "A review of the activity profile and physiological demands of tennis match play.",
    journal: "Strength and Conditioning Journal, 31(4), 15–26.",
  },
  {
    authors: "Carboch, J., & Kocib, T. (2015).",
    title:
      "A comparison of service efficiency between players of male and female doubles at professional tennis tournaments.",
    journal: "International Journal of Performance Analysis in Sport, 15(3), 1007–1015.",
  },
  {
    authors: "Murphy, A. P., Duffield, R., Kellett, A., & Reid, M. (2016).",
    title:
      "A comparison of the perceptual and technical demands of tennis training, simulated match play, and competitive tournaments.",
    journal:
      "International Journal of Sports Physiology and Performance, 11(1), 40–47.",
  },
  {
    authors:
      "Martínez-Gallego, R., Crespo, M., Ramón-Llin, J., Micó, S., & Guzmán, J. F. (2019).",
    title:
      "Men's doubles professional tennis on hard courts: Game structure and point ending characteristics.",
    journal: "Journal of Human Sport and Exercise, 15(3), 633–642.",
  },
  {
    authors:
      "Martínez-Gallego, R., Vives, F., Guzmán, J. F., Ramón-Llin, J., & Crespo, M. (2021).",
    title:
      "Time structure in men's professional doubles tennis: Does team experience allow finishing the points faster?",
    journal: "International Journal of Performance Analysis in Sport, 21(2), 215–225.",
  },
  {
    authors:
      "Borderias, M., Fernández-Fernández, J., Martínez-Gallego, R., & Baiget, E. (2021).",
    title:
      "Comparison of the activity profile during Grand Slam women's doubles tennis.",
    journal: "International Journal of Performance Analysis in Sport, 21(5), 734–746.",
  },
  {
    authors:
      "Pluim, B. M., Jansen, M. G. T., Williamson, S., Reid, M., et al. (2023).",
    title:
      "Physical demands of tennis across the different court surfaces, performance levels and sexes: A systematic review with meta-analysis.",
    journal: "Sports Medicine, 53(4), 807–836.",
  },
];

export function TennisSinglesVsDoublesArticle({
  paper,
}: TennisSinglesVsDoublesArticleProps) {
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

      {/* Zero Imputed Data Transparency Box */}
      <div className="mb-8 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 text-sm leading-relaxed text-slate-700">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
          GOVERNANCE DEL DATO // ZERO DATI IMPUTATI (100% SENSORE DIRETTO)
        </p>
        <p className="mt-2">
          In conformità con il protocollo MOV3 per evitare qualsiasi circolarità
          statistica, il confronto biomeccanico GPS/IMU è condotto{" "}
          <strong>
            esclusivamente sulle acquisizioni dirette col sensore al 100% prive
            di imputazione
          </strong>
          : <strong>59 Match Ufficiali di Singolare</strong> confrontati tramite
          test esatto non-parametrico di <strong>Mann-Whitney U</strong> con il
          sotto-campione esplorativo di{" "}
          <strong>5 Match Ufficiali di Doppio</strong> (su cemento, terra ed
          erba) in cui lo stesso <strong>giocatore Top-10 ATP</strong> ha
          indossato integralmente l&apos;unità GPS/IMU 3D, affiancati dal quadro
          cronometrico biennale completo di <code>129</code> singolari e{" "}
          <code>31</code> doppi ufficiali.
        </p>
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
              1. Vuoto in letteratura &amp; disegno within-subject
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Paradosso locomotore GPS (m/min vs HML &amp; HSR)
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. Ripartizione IMU 3D: −50% High &amp; +20% Medium
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Equivalenza con il Practice Set &amp; specificità neurale
            </a>
          </li>
          <li>
            <a href="#sezione-5" className="hover:text-[#185CFF]">
              5. Linee guida strategiche Dual-Entry nel circuito ATP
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
          SEZIONE 01 // STATO DELL&apos;ARTE &amp; DISEGNO WITHIN-SUBJECT
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Vuoto in Letteratura e il Disegno Intra-Soggetto (Within-Subject)
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nel circuito ATP moderno un numero crescente di singolaristi
          d&apos;élite disputa i tabelloni di doppio per accelerare
          l&apos;adattamento a una nuova superficie, affinare risposta e gioco
          di volo o preparare competizioni a squadre internazionali (
          <em>Crespo &amp; Miley, 1998</em>;{" "}
          <em>Martínez-Gallego et al., 2021</em>). La letteratura sul doppio
          professionistico ha documentato soprattutto la struttura temporale via
          video-analisi — scambi brevissimi di <strong>2,8–3,5 secondi</strong>,
          circa l&apos;<code>80%</code> dei punti chiusi entro 4 colpi, alta
          frequenza di tiro (<code>1,06 colpi/s</code>) e durata compressa dal
          formato <em>No-Ad</em> e dal <em>Match Tie-Break</em> a 10 punti (
          <em>Martínez-Gallego et al., 2019, 2021</em>;{" "}
          <em>Borderias et al., 2021</em>; <em>Pluim et al., 2023</em>).
        </p>
        <p className="leading-relaxed text-slate-700">
          Mancano però quantificazioni dirette tramite{" "}
          <strong>GPS e IMU triassiale 3D sullo stesso giocatore Top-10</strong>{" "}
          impegnato in entrambe le discipline: il disegno intra-soggetto elimina
          completamente la varianza antropometrica e stilistica tra specialisti
          diversi, isolando l&apos;effetto puro del formato di gioco.
        </p>
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // PROFILO SATELLITARE GPS
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Paradosso Locomotore: Stessi Metri al Minuto (~42 m/min), ma Crollo
          Verticale di Potenza Metabolica e Sprint
        </h2>
        <p className="leading-relaxed text-slate-700">
          In Doppio la durata media scende del <strong>−31,3%</strong> (
          <code>83,1 ± 18,9</code> vs <code>121,1 ± 41,4 min</code>,{" "}
          <code>p = 0,0211</code>) e la distanza totale passa da{" "}
          <code>4.889 ± 2.353 m</code> a <code>3.524 ± 920 m</code> (
          <code>−27,9%</code>). Eppure la distanza relativa al minuto appare
          sovrapponibile (<code>42,0 ± 2,1</code> vs <code>39,9 ± 13,8 m/min</code>
          , <code>p = 0,1215</code>), così come il tempo sotto{" "}
          <code>5 W/kg</code> (<code>77,6%</code> vs <code>75,0%</code>).
        </p>
        <p className="leading-relaxed text-slate-700">
          La condivisione geometrica del campo (<code>10,97 m</code> coperti in
          due) e l&apos;intercettazione a rete svuotano però le fasce ad alta
          intensità: crollano la corsa <code>&gt;20 km/h</code> (
          <strong>−83,4%</strong>, <code>6,4</code> vs <code>38,6 m</code>,{" "}
          <code>p = 0,0144</code>), la distanza <code>HML &gt;25,5 W/kg</code> (
          <strong>−64,2%</strong>, <code>175,4</code> vs <code>490,4 m</code>,{" "}
          <code>p = 0,0129</code>), la fascia esplosiva <code>VHML &gt;50 W/kg</code>{" "}
          (<strong>−68,8%</strong>, <code>p = 0,0120</code>) e le azioni
          metaboliche intense (<strong>−65,4%</strong>, <code>p = 0,0089</code>).
          I <code>42 m/min</code> del doppio sono costituiti prevalentemente da
          cammino rapido di riposizionamento tattico e cambi campo frequenti del
          formato <em>No-Ad</em>.
        </p>

        <Chart1GpsSinglesVsDoubles />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // ACCELEROMETRIA TRIASSIALE IMU 3D
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          La Ripartizione Meccanica IMU 3D: Dimezzamento dell&apos;Urto &gt;1,5 g
          e Shift Posturale a Rete (TL% Medium +20%)
        </h2>
        <p className="leading-relaxed text-slate-700">
          Il <code>Training Load 3D</code> per partita scende del{" "}
          <strong>−41,2%</strong> (<code>1.824 ± 459</code> vs{" "}
          <code>3.100 ± 998 AU</code>, <code>p = 0,0027</code>;{" "}
          <code>Player Load</code> <code>265,6</code> vs <code>425,0 AU</code>,{" "}
          <code>−37,5%</code>) e il workrate al minuto cala del{" "}
          <strong>−15,8%</strong> (<code>22,0</code> vs <code>26,1 AU/min</code>,{" "}
          <code>p = 0,0093</code>). Il dato più marcato riguarda la ripartizione
          interna delle accelerazioni: <strong>TL% High (&gt;1,5 g) si dimezza</strong>{" "}
          dal <code>24,5%</code> al <strong>12,2%</strong> (
          <strong>−50,1%, p = 0,0003</strong>; tempo sopra <code>1,5 g</code> dal{" "}
          <code>5,9%</code> al <code>2,6%</code>), mentre la fascia{" "}
          <strong>TL% Medium (0,75–1,5 g) cresce al 41,0% (+19,8%, p = 0,0038)</strong>{" "}
          catturando <em>split-step</em> continui, micro-aggiustamenti reattivi
          e prontezza isometrica a rete. Crollano parallelamente accelerazioni
          intense (<code>−59,6%</code>), decelerazioni intense (
          <code>−56,3%</code>), sforzi continui <code>&gt;5 s</code> (
          <strong>−69,1%</strong>) e l&apos;intera curva <code>WCS</code> da{" "}
          <code>5 s</code> a <code>5 min</code> (<code>−15% .. −23%</code>).
        </p>

        <Chart2ImuZonesAndWcs />
      </section>

      {/* SECTION 4 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 // EQUIVALENZA ON-COURT &amp; SPECIFICITÀ NEURALE
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Cosa NON Cala in Doppio: Un &ldquo;Practice Match&rdquo; col Vestito da
          Gara
        </h2>
        <p className="leading-relaxed text-slate-700">
          Confrontato con le sedute on-court dello stesso atleta (
          <em>Murphy et al., 2016</em>), un match ufficiale di Doppio genera{" "}
          <strong>
            esattamente lo stesso carico totale (1.824 vs 1.827 AU) e lo stesso
            numero di frenate intense (77,0 vs 75,6 DecHI) di un Set
            d&apos;Allenamento (73 min)
          </strong>
          , con un costo metabolico <code>HML</code> ancora inferiore (
          <code>175</code> vs <code>200 m</code>) e{" "}
          <strong>dimezzando i game di servizio individuali</strong> (1 turno
          ogni 4 game anziché 1 ogni 2, proteggendo la spalla;{" "}
          <em>Carboch &amp; Kocib, 2015</em>).
        </p>
        <p className="leading-relaxed text-slate-700">
          A differenza dei drills tecnici simmetrici, il Doppio{" "}
          <strong>
            preserva integralmente l&apos;asimmetria specifica di
            spinta/atterraggio (Imbalance −12,2% vs −11,2%, p = 0,8453) e la
            reattività verticale di salto (mediana 8,0 vs 9,0, picco 35 salti su
            Erba, p = 0,6117)
          </strong>
          , aggiungendo pressione decisionale reale sul punto secco{" "}
          <em>No-Ad</em>.
        </p>

        <Chart3OnCourtSpectrum />
      </section>

      {/* SECTION 5 */}
      <section id="sezione-5" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 05 // GESTIONE DEL DUAL-ENTRY NEL CIRCUITO ATP
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Linee Guida Strategiche MOV3: Quando Iscriversi al Doppio e Quando
          Evitarlo
        </h2>
        <p className="leading-relaxed text-slate-700">
          Lungo le 85 settimane monitorate, un match di doppio pesa circa il{" "}
          <strong>56%–59% del Training Load</strong> e il{" "}
          <strong>44% delle frenate intense</strong> di un singolare: una risorsa
          preziosa se inserita nei momenti giusti del calendario, ma un fattore
          di sommazione critica nelle fasi finali di un torneo.
        </p>

        <Chart4DualEntryProtocol />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        brand="MOV3"
        context="Confronto intra-individuale (within-subject) su un giocatore professionista Top-10 del circuito ATP basato esclusivamente su acquisizioni dirette tramite sensore GPS + IMU triassiale 3D in gara ufficiale di Singolare (n = 59) e di Doppio (n = 5, sotto-campione esplorativo validato con test non-parametrico di Mann-Whitney U) e inquadrato nella letteratura internazionale (MOV3 Project S.r.l., 2026)."
        findings={[
          {
            lead: "Abbattimento selettivo dei picchi metabolici ed eccentrici:",
            detail:
              "a parità di distanza relativa al minuto (42,0 vs 39,9 m/min, sostenuta in doppio dai riposizionamenti tattici), il Doppio riduce del −64,2% la distanza ad alta potenza metabolica HML (p = 0,0129), dell'−83,4% la corsa >20 km/h (p = 0,0144), del −56,3% le decelerazioni intense (77,0 vs 176,3, p = 0,0007) e dimezza la frazione di carico esplosivo TL% High >1,5 g (12,2% vs 24,5%, p = 0,0003), spostando il lavoro nella fascia posturale/reattiva intermedia TL% Medium (41,0% vs 34,2%, +19,8%, p = 0,0038) e tagliando del −69,1% gli sforzi continui oltre i 5 secondi (p = 0,0004).",
          },
          {
            lead: "Equivalenza con un Set d'Allenamento ad alta specificità neurale:",
            detail:
              "un match di doppio presenta lo stesso costo meccanico ed eccentrico di un Practice Match d'allenamento (~1.824 AU, ~77 DecHI), ma preserva integralmente l'asimmetria specifica d'appoggio (−12,2%, p = 0,84), l'esplosività verticale di salto e la pressione percettivo-cognitiva della competizione reale con metà carico di battute sulla spalla.",
          },
        ]}
        takeHome="Per il singolarista ATP, il Doppio rappresenta un mezzo ideale ed economico di attivazione agonistica nelle settimane di cambio superficie o dopo un'uscita precoce, ma va attentamente contingentato (tagliando ogni volume accessorio) quando si sovrappone alle fasi finali di un torneo di singolare su base cronica ridotta."
        signature="MOV3 Research // Performance Lab, 2026"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={DOUBLES_REFERENCES} />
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

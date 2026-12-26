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
  Chart1BlindSpot2dVs3d,
  Chart2ImpulseMorphology,
  Chart3ForceVelocityEntryBands,
  Chart4TrainingGapAndRules,
} from "./TennisBrakingMorphologyCharts";

interface TennisBrakingMorphologyArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "66,0% – 67,8%",
    label: '"Punto Cieco" GPS 2D rispetto ai 327,9 impulsi esplosivi IMU 3D / match',
  },
  {
    value: "1,75 : 1",
    label: "Dominanza Decelerazioni Estreme (<−3,5 m/s²: 67,1 vs 38,4; 1 ogni 81,3 m)",
  },
  {
    value: "1,12 s vs 2,34 s",
    label: "Frenata acuta in 2,14 m contro spinta concentrica progressiva in 5,39 m",
  },
  {
    value: "92,75% <16 km/h",
    label: "Quota tempo accelerativo >50% Amax sviluppata da basse velocità (0,15% >24)",
  },
];

const BRAKING_REFERENCES: BibliographyEntry[] = [
  {
    authors: "Kovacs, M. S. (2007).",
    title: "Tennis physiology: Training the competitive athlete.",
    journal: "Sports Medicine, 37(3), 189–198.",
  },
  {
    authors: "Sonderegger, K., Tschopp, M., & Taube, W. (2016).",
    title:
      "The challenge of evaluating the intensity of short actions in soccer: A new methodological approach using percentage acceleration.",
    journal: "PLOS ONE, 11(11), e0166534.",
  },
  {
    authors: "Morin, J. B., & Samozino, P. (2016).",
    title:
      "Interpreting power-force-velocity profiles for individualized and specific training.",
    journal:
      "International Journal of Sports Physiology and Performance, 11(2), 267–272.",
  },
  {
    authors:
      "Vanrenterghem, J., Nedergaard, N. J., Robinson, M. A., & Drust, B. (2017).",
    title:
      "Training load monitoring in team sports: A novel framework separating physiological and biomechanical load-adaptation pathways.",
    journal: "Sports Medicine, 47(11), 2135–2142.",
  },
  {
    authors: "Harper, D. J., Carling, C., & Kiely, J. (2019).",
    title:
      "High-intensity acceleration and deceleration demands in elite team sports competitive match play: A systematic review and meta-analysis of observational studies.",
    journal: "Sports Medicine, 49(12), 1923–1947.",
  },
  {
    authors: "Giles, B., Kovalchik, S., & Reid, M. (2020).",
    title:
      "A machine learning approach for automatic detection and classification of changes of direction from player tracking data in professional tennis.",
    journal: "Journal of Sports Sciences, 38(1), 106–113.",
  },
  {
    authors: "McBurnie, A. J., Harper, D. J., Jones, P. A., & Dos'Santos, T. (2022).",
    title:
      "Deceleration training in team sports: Another potential 'vaccine' for sports-related injury?",
    journal: "Sports Medicine, 52(1), 1–12.",
  },
  {
    authors:
      "Harper, D. J., McBurnie, A. J., Santos, T. D., Eriksrud, O., Evans, M., Cohen, D. D., Rhodes, D., Carling, C., & Kiely, J. (2022).",
    title:
      "Biomechanical and neuromuscular performance requirements of horizontal deceleration: A review with implications for random intermittent multi-directional sports.",
    journal: "Sports Medicine, 52(10), 2321–2354.",
  },
];

export function TennisBrakingMorphologyArticle({
  paper,
}: TennisBrakingMorphologyArticleProps) {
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

      {/* Pure Sensor Anti-Circularity Box */}
      <div className="mb-8 rounded-2xl border border-blue-200/80 bg-blue-50/40 p-5 text-sm leading-relaxed text-slate-700">
        <p className="font-mono text-[10.5px] font-bold uppercase tracking-widest text-[#185CFF]">
          FILTRO ANTI-CIRCOLARITÀ // 100% SESSIONI SENSORE REALI
        </p>
        <p className="mt-2">
          Tutti i valori provengono esclusivamente da sessioni acquisite
          integralmente col sensore indossato su un{" "}
          <strong>Giocatore Top-10 Circuito ATP (Stagioni 2025–2026)</strong>,
          escludendo ogni riga stimata/imputata:{" "}
          <strong>57 Match Ufficiali di Singolare</strong> per la telemetria{" "}
          <strong>IMU 3D</strong> (durata <code>121,1 ± 41,4 min</code>, mediana{" "}
          <code>116,3 min</code>) e{" "}
          <strong>50 Match Ufficiali Outdoor</strong> con copertura{" "}
          <strong>GPS</strong> completa (durata <code>123,3 ± 41,4 min</code>,{" "}
          <code>5.451 ± 1.784 m</code>), confrontati con{" "}
          <code>40</code> Drills Base, <code>74</code> Practice On-Site Torneo,{" "}
          <code>52</code> Practice Match/Set e <code>5</code> Doppi. Soglie:
          lineare estrema <code>|a| &gt; 3,5 m/s²</code>, alta{" "}
          <code>|a| &gt; 2,0 m/s²</code> e impulsi IMU 3D{" "}
          <code>|Δa| &gt; 0,85 g</code> per <code>≥ 0,5 s</code>.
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
              1. Il &ldquo;Punto Cieco&rdquo; del GPS 2D (66–67,8%)
            </a>
          </li>
          <li>
            <a href="#sezione-2" className="hover:text-[#185CFF]">
              2. Morfologia impulsi: 5,39 m spinta vs 2,14 m frenata
            </a>
          </li>
          <li>
            <a href="#sezione-3" className="hover:text-[#185CFF]">
              3. Vincolo Forza-Velocità: 92,75% sotto i 16 km/h
            </a>
          </li>
          <li>
            <a href="#sezione-4" className="hover:text-[#185CFF]">
              4. Deficit eccentrico dell&apos;allenamento &amp; 4 regole MOV3
            </a>
          </li>
        </ol>
      </nav>

      {/* SECTION 1 */}
      <section id="sezione-1" className="scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 01 // TELEMETRIA 2D VS 3D IN SPAZI CONFINATI
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il &ldquo;Punto Cieco&rdquo; del GPS Lineare nel Tennis: Perché Due
          Terzi del Lavoro Neuromuscolare Sono Invisibili in 2D
        </h2>
        <p className="leading-relaxed text-slate-700">
          Su un campo da singolare (<code>23,77 × 8,23 m</code>), la maggioranza
          delle azioni decisive non genera una traslazione rettilinea prolungata
          derivabile dal Doppler satellitare (<code>a_GPS = dv/dt</code>), ma si
          esprime in micro-esplosioni multi-planari entro <code>1–2 metri</code>:
          <em>split-step</em> reattivi, rotazioni del tronco, spinte in{" "}
          <em>open-stance</em> e passi di arresto/recupero (<em>Kovacs, 2007</em>
          ; <em>Vanrenterghem et al., 2017</em>; <em>Giles et al., 2020</em>;{" "}
          <em>Harper et al., 2022</em>).
        </p>
        <p className="leading-relaxed text-slate-700">
          Sulle <strong>57 partite</strong> monitorate con IMU 3D emergono in
          media <strong>322,5 ± 95,9 impulsi HI per match</strong> (ritmo{" "}
          <code>2,72/min</code>, <strong>1 ogni 16,6 m</strong>: <code>176,3</code>{" "}
          decelerazioni HI + <code>146,1</code> accelerazioni HI, ratio{" "}
          <code>1,21 : 1</code>). Sulle medesime <code>50</code> partite outdoor
          (<code>327,9</code> impulsi IMU), il canale GPS intercetta solo{" "}
          <code>111,5</code> eventi sopra <code>|a| &gt; 2,0 m/s²</code> e{" "}
          <code>105,5</code> sopra <code>|a| &gt; 3,5 m/s²</code>: il GPS 2D
          perde quindi tra il <strong>66,0% e il 67,8%</strong> del lavoro
          esplosivo reale (e il <code>100%</code> nei tornei indoor).
        </p>

        <Chart1BlindSpot2dVs3d />
      </section>

      {/* SECTION 2 */}
      <section id="sezione-2" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 02 // ASIMMETRIA SPAZIO-TEMPORALE (|a| &gt; 3,5 m/s²)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Paradosso Morfologico: Quasi il Doppio di Frenate, ma Più Tempo
          Passato ad Accelerare
        </h2>
        <p className="leading-relaxed text-slate-700">
          Nella fascia lineare estrema (<strong>|a| &gt; 3,5 m/s²</strong>,{" "}
          <code>n = 50</code> match outdoor), le frenate dominano numericamente (
          <strong>67,1 ± 28,4</strong> vs <strong>38,4 ± 18,9</strong>, ratio{" "}
          <strong>1,75 : 1</strong>), ma il tempo e lo spazio cumulati sono
          maggiori in accelerazione (<code>81,3 s / 188,7 m</code> vs{" "}
          <code>73,7 s / 141,4 m</code>). Dividendo per il numero di eventi,
          emerge la vera firma meccanica del tennis: una{" "}
          <strong>singola accelerazione dura 2,34 s su 5,39 m</strong>, mentre
          una <strong>singola frenata si schianta in 1,12 s entro 2,14 m</strong>
          . Per il teorema dell&apos;impulso (<code>F · Δt = m · Δv</code>),
          dissipare la quantità di moto in meno di metà tempo moltiplica la forza
          di picco eccentrica e il <em>Braking RFD</em> sui tessuti
          muscolo-tendinei (<em>Harper et al., 2019, 2022</em>;{" "}
          <em>McBurnie et al., 2022</em>).
        </p>

        <Chart2ImpulseMorphology />
      </section>

      {/* SECTION 3 */}
      <section id="sezione-3" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 03 // PROFILO FORZA-VELOCITÀ INDIVIDUALIZZATO (&gt;50% Amax)
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Vincolo Forza-Velocità: Perché Oltre il 92% del Tennis Vive Sotto i
          16 km/h
        </h2>
        <p className="leading-relaxed text-slate-700">
          Applicando soglie accelerative relativizzate alla velocità d&apos;ingresso
          (<em>Sonderegger et al., 2016</em>; <em>Morin &amp; Samozino, 2016</em>
          ), il tempo trascorso oltre il <strong>50% della capacità accelerativa massima individuale</strong>{" "}
          si concentra per il <strong>92,75% (84,0 ± 34,8 s/match)</strong> tra{" "}
          <code>0 e 16 km/h</code>, scende al <strong>7,09% (6,4 s)</strong> tra{" "}
          <code>16 e 24 km/h</code> e scompare oltre i <code>24 km/h</code> (
          <strong>0,15%, 0,14 s</strong>). La prestazione dipende quindi
          dall&apos;estremo <strong>F₀</strong> (primi 2–3 appoggi entro 5 metri),
          non dagli sprint lanciati ad alta velocità.
        </p>

        <Chart3ForceVelocityEntryBands />
      </section>

      {/* SECTION 4 & 5 */}
      <section id="sezione-4" className="mt-14 scroll-mt-24 space-y-4">
        <p className="font-mono text-[11px] font-bold uppercase tracking-widest text-[#185CFF]">
          SEZIONE 04 &amp; 05 // GAP DELL&apos;ALLENAMENTO &amp; LINEE GUIDA MOV3
        </p>
        <h2 className="text-2xl font-extrabold tracking-tight text-slate-900">
          Il Deficit Eccentrico On-Court &amp; Linee Guida MOV3 per S&amp;C,
          Protezione Muscolo-Tendinea e Conditioning
        </h2>
        <p className="leading-relaxed text-slate-700">
          Confrontando tutte le tipologie di seduta misurate col sensore, emerge
          un gap strutturale netto: nei <em>Drills Base</em> la densità di
          frenate estreme è quasi <code>4×</code> inferiore alla gara (
          <code>0,14</code> vs <code>0,55/min</code>), nel <em>Doppio</em> emerge
          l&apos;unica simmetria perfetta (<code>14,8</code> vs{" "}
          <code>14,6</code>, ratio <code>1,01 : 1</code>), e persino nei{" "}
          <strong>Practice Set competitivi</strong> si raggiunge esattamente la{" "}
          <strong>metà della densità della partita reale (0,28 vs 0,55/min)</strong>
          . Da qui derivano le 4 regole operative MOV3 per S&amp;C e
          condizionamento sul campo.
        </p>

        <Chart4TrainingGapAndRules />
      </section>

      {/* CONCLUSION ABSTRACT */}
      <ResearchConclusionAbstract
        brand="MOV3"
        context="Analisi biomeccanica su 57 match ufficiali ATP di singolare monitorati direttamente tramite IMU triassiale 3D (50 match outdoor completi per le bande cinematiche lineari GPS) e confrontati con 171 sessioni reali d'allenamento e doppio sullo stesso giocatore Top-10 (MOV3 Project S.r.l., 2026)."
        findings={[
          {
            lead: "Punto cieco del GPS 2D e asimmetria morfologica dell'impulso:",
            detail:
              "le soglie accelerative lineari GPS perdono il 66,0%–67,8% degli sforzi esplosivi multi-planari rilevati dall'IMU 3D (322,5 impulsi HI/match, 2,72/min). Nella fascia estrema lineare (|a| > 3,5 m/s²), le frenate superano le accelerazioni di 1,75 volte (67,1 vs 38,4 eventi/match, 1 ogni 81,3 m), ma con morfologia opposta: spinta concentrica progressiva di 2,34 s su 5,39 m contro urto eccentrico acuto di appena 1,12 s compresso in 2,14 m.",
          },
          {
            lead: "Vincolo sotto i 16 km/h e gap dell'allenamento:",
            detail:
              "il 92,75% del lavoro accelerativo intenso relativo al profilo Forza-Velocità individuale (>50% Amax) avviene sotto i 16 km/h (0,15% oltre 24 km/h), e persino i set d'allenamento raggiungono solo la metà della densità di frenate estreme della partita (0,28 vs 0,55/min).",
          },
        ]}
        takeHome="La preparazione atletica nel tennis d'élite deve abbandonare gli sprint lanciati oltre i 20 km/h e le decelerazioni diluite, concentrandosi sulla produzione di forza orizzontale nei primi 5 metri (F0 < 16 km/h), sull'assorbimento eccentrico rapido entro 2,1 metri (Braking RFD) e sul monitoraggio inerziale 3D."
        signature="MOV3 Research // Biomechanics & Performance Lab, 2026"
      />

      {/* BIBLIOGRAPHY */}
      <div id="riferimenti" className="scroll-mt-24">
        <ResearchBibliography references={BRAKING_REFERENCES} />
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

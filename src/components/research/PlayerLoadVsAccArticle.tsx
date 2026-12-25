import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import type { StandaloneResearchArticle } from "@/data/researchArticles";
import { Mov3Logo } from "@/components/ui/Mov3Logo";
import { ResearchConsultingBridge } from "./ResearchConsultingBridge";
import { ResearchBibliography } from "./ResearchBibliography";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import {
  Chart1MatchArchetypesDivergence,
  Chart2TrainingVsMatchIndividual,
  Chart3CoherenceAndDispersion,
  Chart4DiagnosticQuadrants,
} from "./PlayerLoadVsAccCharts";

interface PlayerLoadVsAccArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "2.151 AU",
    label: "Media Gara Volume Accelerativo (scostamento archetipi: -9% .. +14%)",
  },
  {
    value: "526 AU",
    label: "Media Gara Player Load (polarizzazione archetipi: -20% .. +30%, SD 17%)",
  },
  {
    value: "98% vs 83%",
    label: "Rapporto Allenamento Tipo 1 / Match (Player Load vs Volume Accelerativo)",
  },
  {
    value: "81% vs 67%",
    label: "Rapporto Allenamento Tipo 2 / Match (Player Load vs Volume Accelerativo)",
  },
];

const ARCHETYPES = [
  {
    code: "P1",
    title: "Interno / Spazio Stretto",
    desc: "Alta densità in spazi brevi, fasi statiche/isometriche e ridotta corsa lanciata.",
  },
  {
    code: "P2",
    title: "Centrale / Transizione Corta",
    desc: "Raggio d'azione medio-corto e continuità di riallineamento tattico.",
  },
  {
    code: "P3",
    title: "Box-to-Box / Misto",
    desc: "Raccordo dinamico tra fasi ad alta densità e transizioni aperte.",
  },
  {
    code: "P4",
    title: "Regista Dinamico / Alta Frequenza",
    desc: "Massima frequenza di spostamenti brevi-medi e rilanci continui.",
  },
  {
    code: "P5",
    title: "Creatore / Spazio Intermedio",
    desc: "Accelerazioni selettive e conduzione in corridoi medio-ampi.",
  },
  {
    code: "P6",
    title: "Esterno / Campo Aperto & Sprint",
    desc: "Ampi corridoi di corsa ad alta velocità e picchi lineari elevati.",
  },
];

const REFERENCES = [
  {
    authors: "Boyd, L. J., Ball, K., & Aughey, R. J. (2011).",
    title:
      "The reliability of MinimaxX accelerometers for measuring physical activity in Australian football.",
    journal:
      "International Journal of Sports Physiology and Performance, 6(3), 311–321.",
  },
  {
    authors: "Barrett, S., Midgley, A., & Lovell, R. (2014).",
    title:
      "PlayerLoad™: Reliability, convergent validity, and influence of unit position during treadmill running.",
    journal:
      "International Journal of Sports Physiology and Performance, 9(6), 945–952.",
  },
  {
    authors:
      "Scott, B. R., Lockie, R. G., Knight, T. J., Clark, A. C., & Janse de Jonge, X. A. (2013).",
    title:
      "A comparison of methods to quantify the in-season training load of professional soccer players.",
    journal:
      "International Journal of Sports Physiology and Performance, 8(2), 195–202.",
  },
  {
    authors: "Cummins, C., Orr, R., O'Connor, H., & West, C. (2013).",
    title:
      "Global positioning systems (GPS) and microtechnology sensors in team sports: A systematic review.",
    journal: "Sports Medicine, 43(10), 1025–1042.",
  },
  {
    authors:
      "Gaudino, P., Iaia, F. M., Strudwick, A. J., Hawkins, R. D., Alberti, G., Atkinson, G., & Gregson, W. (2015).",
    title:
      "Factors influencing perception of effort (session rating of perceived exertion) during elite soccer training.",
    journal:
      "International Journal of Sports Physiology and Performance, 10(7), 860–864.",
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
      "Gómez-Carmona, C. D., Bastida-Castillo, A., Ibáñez, S. J., & Pino-Ortega, J. (2020).",
    title:
      "Accelerometry as a method for external workload monitoring in invasion team sports. A systematic review.",
    journal: "PLOS ONE, 15(8), e0236643.",
  },
  {
    authors: "Hollville, E., Couturier, A., Guilhem, G., & Rabita, G. (2021).",
    title:
      "A novel accelerometry-based metric to improve estimation of whole-body mechanical load.",
    journal: "Sensors, 21(10), 3398.",
  },
];

export function PlayerLoadVsAccArticle({ paper }: PlayerLoadVsAccArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      {/* KPI Bar */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {KPI_BAR.map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-slate-200 bg-[#0B1528] p-4 text-white"
          >
            <p className="font-mono text-2xl font-extrabold text-[#E6FF00]">
              {kpi.value}
            </p>
            <p className="mt-1 font-mono text-[10.5px] leading-snug text-slate-300">
              {kpi.label}
            </p>
          </div>
        ))}
      </div>

      {/* Quick Section Index */}
      <nav
        aria-label="Indice delle sezioni"
        className="mt-6 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
      >
        <span className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-500">
          INDICE:
        </span>
        {[
          ["#fondamenti", "01. Jerk vs Accelerazione Integrata"],
          ["#modello-gara", "02. Gara Ufficiale (P1–P6)"],
          ["#tipo1-tipo2", "03. Allenamento Tipo 1 & Tipo 2"],
          ["#divergenza", "04. Gap 15–18 pt & Compressione SD"],
          ["#matrice-operativa", "05. Matrice 4 Quadranti & Bibliografia"],
        ].map(([href, label]) => (
          <a
            key={href}
            href={href}
            className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-700 transition-colors hover:border-[#185CFF] hover:text-[#185CFF]"
          >
            {label}
          </a>
        ))}
      </nav>

      <div className="mt-10 space-y-14 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE 1 */}
        <section id="fondamenti" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 01 // FONDAMENTI FISICI &amp; LETTERATURA SCIENTIFICA
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Derivata del Jerk Triassiale vs Accelerazione Dinamica Integrata
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nell&apos;analisi del carico esterno tramite unità inerziali
              indossabili (IMU triassiali posizionate a livello interscapolare
              T2–T4; <em>Cummins et al., 2013</em>;{" "}
              <em>Gómez-Carmona et al., 2020</em>), molti staff tecnici trattano
              gli indici sintetici espressi in Arbitrary Units (<strong>AU</strong>)
              come misure intercambiabili del &ldquo;lavoro meccanico
              globale&rdquo;. In letteratura biomeccanica questi parametri
              appartengono invece a{" "}
              <strong>due famiglie matematiche profondamente diverse</strong> (
              <em>Vanrenterghem et al., 2017</em>;{" "}
              <em>Hollville et al., 2021</em>).
            </p>
          </div>

          {/* Formal Equations Grid */}
          <div className="my-6 grid grid-cols-1 gap-4 lg:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-[#0B1528] p-5 text-white">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E6FF00]">
                1. INDICE DERIVATIVO — JERK TRIASSIALE (BOYD ET AL., 2011)
              </p>
              <p className="mt-3 overflow-x-auto rounded-lg border border-white/10 bg-white/5 px-3.5 py-3 font-mono text-xs text-white sm:text-[13px]">
                Player Load = Σ √[(a<sub>y,t</sub> − a<sub>y,t−1</sub>)² + (a
                <sub>x,t</sub> − a<sub>x,t−1</sub>)² + (a<sub>z,t</sub> − a
                <sub>z,t−1</sub>)²] / 100
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-300">
                Misura il tasso di variazione dell&apos;accelerazione nel tempo (
                <strong>Jerk</strong>, derivata terza della posizione). Come
                dimostrato da <em>Barrett, Midgley &amp; Lovell (2014)</em> e{" "}
                <em>Scott et al. (2013)</em>, oltre il <strong>50–60%</strong>{" "}
                del segnale è dominato dagli impatti verticali piede-suolo
                sull&apos;asse Z durante la falcata, generando altissima
                collinearità (<strong>r &gt; 0,90</strong>) con la distanza
                totale di corsa e sensibilità alle rotazioni del tronco (
                <em>Hollville et al., 2021</em>).
              </p>
            </div>

            <div className="rounded-2xl border border-[#185CFF]/30 bg-[#F4F7FF] p-5 text-slate-900">
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
                2. INDICE INTEGRATIVO — VOLUME ACCELERATIVO (GAUDINO ET AL., 2015)
              </p>
              <p className="mt-3 overflow-x-auto rounded-lg border border-[#185CFF]/20 bg-white px-3.5 py-3 font-mono text-xs font-bold text-slate-900 sm:text-[13px]">
                Volume Accelerativo = ∫<sub>0</sub>
                <sup>T</sup> w(‖a<sub>dyn</sub>(t)‖) · ‖a<sub>dyn</sub>(t)‖ dt
              </p>
              <p className="mt-3 text-xs leading-relaxed text-slate-700">
                Deriva dall&apos;integrazione temporale dell&apos;accelerazione
                dinamica risultante (depurata dalla gravità statica 1g tramite
                filtraggio passa-banda/passa-alto e ponderata per fasce
                d&apos;intensità meccanica; <em>Cunniffe et al., 2009</em>;{" "}
                <em>Gaudino et al., 2015</em>). Intercetta con maggiore fedeltà
                spinte prolungate, frenate in spazi brevi, cambi di inerzia e
                impegni muscolari ad alta tensione anche a basse velocità.
              </p>
            </div>
          </div>
        </section>

        {/* SEZIONE 2 */}
        <section id="modello-gara" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 02 // GARA UFFICIALE (MATCH REFERENCE)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Omogeneità Sistemica vs Polarizzazione Locomotoria sui 6 Archetipi (P1–P6)
          </h2>

          <div className="mt-4 grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
            {ARCHETYPES.map((a) => (
              <div
                key={a.code}
                className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5"
              >
                <p className="font-mono text-xs font-extrabold text-[#185CFF]">
                  {a.code} — <span className="text-slate-900">{a.title}</span>
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {a.desc}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-5 space-y-4">
            <p>
              In <strong>Gara Ufficiale (Match Reference)</strong>, i due indici
              restituiscono due fotografie strutturalmente diverse della stessa
              squadra: il <strong>Volume Accelerativo</strong> (media{" "}
              <strong>2.151 AU</strong>) mostra una distribuzione equilibrata tra
              i profili funzionali, compresa tra <strong>P2 (-9%, ~1.957 AU)</strong>{" "}
              e <strong>P4 (+14%, ~2.452 AU)</strong>. Al contrario, il{" "}
              <strong>Player Load</strong> (media <strong>526 AU</strong>,{" "}
              <strong>SD inter-individuale 17%</strong>) polarizza nettamente la
              rosa lungo il gradiente di corsa in spazio aperto:{" "}
              <strong>P6 (+30%, ~684 AU)</strong>,{" "}
              <strong>P5 (+15%, ~605 AU)</strong> e{" "}
              <strong>P3 (+10%, ~579 AU)</strong> staccano la media, mentre{" "}
              <strong>P1 scende a -20% (~421 AU)</strong> pur sostenendo in gara
              un elevatissimo dispendio meccanico a bassa velocità di
              traslazione.
            </p>
          </div>

          <Chart1MatchArchetypesDivergence />
        </section>

        {/* SEZIONE 3 */}
        <section id="tipo1-tipo2" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 03 // ALLENAMENTO TIPO 1 &amp; ALLENAMENTO TIPO 2
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            La Trappola della Media di Squadra: Inversione sugli Archetipi Estremi
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nell&apos;<strong>Allenamento Tipo 1</strong>, la media di squadra
              del <strong>Volume Accelerativo</strong> si attesta all&apos;
              <strong>83% della Gara</strong>, mentre il{" "}
              <strong>Player Load</strong> raggiunge il{" "}
              <strong>98% della Gara</strong> (101% come media delle percentuali
              di ruolo), con una dispersione inter-individuale compressa dal{" "}
              <strong>17%</strong> della gara al <strong>9%–11%</strong>.
              Dietro quell&apos;apparente &ldquo;~100% medio&rdquo; si nasconde
              però un&apos;inversione critica: proprio gli archetipi con il
              Player Load più alto in partita (<strong>P6, P5, P3</strong>) si
              fermano al <strong>77%–88%</strong> del proprio riferimento gara
              (sotto-esposizione specifica), mentre gli archetipi di spazio
              stretto (<strong>P1, P2</strong>) superano il{" "}
              <strong>100%</strong> (108%–118%, sovra-esposizione locomotoria
              non specifica).
            </p>
            <p>
              Nell&apos;<strong>Allenamento Tipo 2</strong>, il{" "}
              <strong>Volume Accelerativo</strong> medio scende al{" "}
              <strong>67% della Gara</strong> e il <strong>Player Load</strong>{" "}
              all&apos;<strong>81%–82% della Gara</strong> (SD sempre compressa
              tra 9% e 11%). Anche in questa seduta si conferma la medesima
              legge: un solo archetipo (<strong>P4 — Regista Dinamico</strong>)
              supera il 100% del proprio riferimento gara in Player Load, mentre
              i profili esterni restano molto distanti dalla propria richiesta
              competitiva.
            </p>
          </div>

          <Chart2TrainingVsMatchIndividual />
        </section>

        {/* SEZIONE 4 */}
        <section id="divergenza" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 04 // COERENZA INTERNA VS DIVERGENZA DALLA GARA
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché Tipo 2 / Tipo 1 coincide (81%–82%) ma rispetto alla Gara c&apos;è un Gap di 15–18 pt
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Confrontando l&apos;<strong>Allenamento Tipo 2</strong> rispetto
              all&apos;<strong>Allenamento Tipo 1</strong>, i due algoritmi
              restituiscono una proporzione quasi sovrapponibile:{" "}
              <strong>81%</strong> per il Volume Accelerativo e{" "}
              <strong>82%</strong> per il Player Load. Rapportandoli invece alla{" "}
              <strong>Gara Ufficiale (100%)</strong>, compare uno{" "}
              <strong>scarto sistematico di 15–18 punti percentuali</strong>{" "}
              (83% vs 98% nell&apos;Allenamento Tipo 1; 67% vs 81%–82%
              nell&apos;Allenamento Tipo 2).
            </p>
            <p>
              La spiegazione è strutturale: negli allenamenti collettivi
              standardizzati gli spazi di corsa sono più uniformi tra i ruoli
              (dimezzando la SD dal 17% al 9%–11%), facendo scalare i due indici
              in parallelo. È la <strong>Gara Ufficiale</strong> ad avere una
              densità accelerativa profonda che alza il denominatore del Volume
              Accelerativo su tutta la squadra e, contemporaneamente, divarica
              il Player Load tra chi corre in campo aperto e chi opera nello
              stretto.
            </p>
          </div>

          <Chart3CoherenceAndDispersion />
        </section>

        {/* SEZIONE 5 */}
        <section id="matrice-operativa" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 05 // MATRICE OPERATIVA &amp; RIFERIMENTI BIBLIOGRAFICI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Diagnostica Incrociata a 4 Quadranti per le Decisioni dello Staff
          </h2>

          <Chart4DiagnosticQuadrants />

          {/* Executive Conclusion Abstract */}
          <ResearchConclusionAbstract
            context="Confronto fisico-matematico ed empirico su 6 archetipi funzionali (P1..P6) tra Gara Ufficiale, Allenamento Tipo 1 e Allenamento Tipo 2 negli sport di squadra (RDM, 2024)."
            findings={[
              {
                lead: "Due algoritmi inerziali non sono intercambiabili:",
                detail:
                  "mentre il Volume Accelerativo (accelerazione dinamica integrata, media gara 2.151 AU) restituisce un impegno sistemico omogeneo tra tutti gli archetipi (-9% .. +14%), il Player Load (derivata del Jerk triassiale, media gara 526 AU, SD 17%) è fortemente polarizzato dagli impatti verticali della corsa in campo aperto (+30% sugli esterni veloci P6 contro -20% sui profili di spazio stretto P1).",
              },
              {
                lead: 'Il falso positivo del "100% Match" in allenamento:',
                detail:
                  "nell'Allenamento Tipo 1 la media squadra del Player Load tocca il 98%–101% della gara (contro l'83% del Volume Accelerativo; 81% vs 67% nell'Allenamento Tipo 2), nascondendo però un'inversione rischiosa: gli archetipi veloci ad alto PL competitivo si fermano al 77%–88% del proprio match, mentre i profili interni superano il 100% accumulando corsa generica non specifica.",
              },
            ]}
            takeHome="Valutare l'allenamento sulla media collettiva di un singolo parametro IMU espone al rischio simultaneo di sotto-allenare i profili veloci e sovraccaricare i profili di spazio stretto; la lettura corretta richiede il confronto congiunto dei due indici rapportati al 100% Match individuale di ruolo."
            signature="RDM Research · 2024"
          />

          {/* Academic References */}
          <ResearchBibliography references={REFERENCES} />
        </section>
      </div>

      {/* Research -> Courses / Consulting Bridge */}
      <ResearchConsultingBridge />

      {/* Standalone Author & Hosting Attribution Footer */}
      <aside className="mt-10 overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC]">
        <div className="grid grid-cols-1 divide-y divide-slate-200 md:grid-cols-12 md:divide-x md:divide-y-0">
          <div className="flex flex-col gap-4 p-6 sm:flex-row sm:items-center md:col-span-8">
            <div className="flex h-16 w-24 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white p-2.5">
              <img
                src={paper.authorLogo}
                alt="Logo RDM — Riccardo Di Maio"
                className="h-full w-full object-contain"
              />
            </div>
            <div>
              <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#185CFF]">
                AUTORE &amp; TITOLARE ESCLUSIVO DELLA RICERCA
              </p>
              <p className="mt-1 text-sm font-bold text-slate-900 sm:text-base">
                Ricerca e Studio originale di {paper.authorName} (
                {paper.authorBrand}, {paper.originalYear})
              </p>
              <p className="mt-1 text-xs leading-relaxed text-slate-600">
                {paper.datasetSummary}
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

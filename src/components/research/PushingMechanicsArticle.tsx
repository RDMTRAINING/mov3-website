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
  Chart1ImuComparison,
  Chart2BaropodometryKinetics,
  Chart3SemgProfile,
  Chart4DecisionMatrix,
} from "./PushingMechanicsCharts";

interface PushingMechanicsArticleProps {
  paper: StandaloneResearchArticle;
}

const KPI_BAR = [
  {
    value: "+25,4%",
    label: "Forza Plantare Cumulata a parità di finestra (9 s: 1.903.885 vs 1.517.825)",
  },
  {
    value: "+44,7%",
    label: "Attivazione sEMG Vasto Mediale con Corde (0,55 mV vs 0,38 mV)",
  },
  {
    value: "2× / 3×",
    label: "Reclutamento sEMG Stabilizzatori Caviglia (GL 2× · GM 3×)",
  },
  {
    value: "0 Collisioni",
    label: "Alto stimolo neuromuscolare e propriocettivo senza trauma da impatto",
  },
];

const PUSHING_REFERENCES: BibliographyEntry[] = [
  {
    authors: "De Luca, C. J. (1997).",
    title: "The use of surface electromyography in biomechanics.",
    journal: "Journal of Applied Biomechanics, 13(2), 135–163.",
  },
  {
    authors: "Konrad, P. (2005).",
    title:
      "The ABC of EMG: A Practical Introduction to Kinesiological Electromyography.",
    journal: "Scottsdale, AZ: Noraxon INC. USA.",
  },
  {
    authors: "Anderson, K., & Behm, D. G. (2005).",
    title: "Trunk muscle activity increases with unstable squat movements.",
    journal: "Canadian Journal of Applied Physiology, 30(1), 33–45.",
  },
  {
    authors: "Nigg, B. M. (2010).",
    title:
      "Biomechanics of Sport Shoes (Plantar pressure & in-shoe baropodometry).",
    journal: "Calgary: Toots.",
  },
  {
    authors:
      "Behm, D. G., Drinkwater, E. J., Willardson, J. M., & Cowley, P. M. (2010).",
    title:
      "Canadian Society for Exercise Physiology position stand: The use of instability to train the core in athletic and nonathletic conditioning.",
    journal: "Applied Physiology, Nutrition, and Metabolism, 35(1), 109–112.",
  },
  {
    authors:
      "Behm, D. G., Muehlbauer, T., Kibele, A., & Granacher, U. (2015).",
    title:
      "Effects of strength training using unstable surfaces on strength, power and balance performance across the lifespan: A systematic review and meta-analysis.",
    journal: "Sports Medicine, 45(12), 1645–1669.",
  },
];

export function PushingMechanicsArticle({
  paper,
}: PushingMechanicsArticleProps) {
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
          ["#protocollo", "01. Protocollo Multi-Sensore"],
          ["#imu", "02. Paradosso IMU 3D"],
          ["#baropodometria", "03. Baropodometria (PEDAR)"],
          ["#semg", "04. Reclutamento sEMG"],
          ["#matrice", "05. Matrice Decisionale"],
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
        <section id="protocollo" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 01 // PROTOCOLLO MULTI-SENSORE SINCRONIZZATO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché un Solo Strumento Non Basta per Confrontare Due Mezzi di Spinta
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Negli <strong>sport di squadra e di contatto</strong> (<em>Team &amp; Contact Sports</em>),
              riprodurre in allenamento le richieste neuromuscolari delle fasi di
              spinta e lotta riducendo il costo traumatico delle collisioni
              ripetute è una sfida centrale della preparazione fisica e del{" "}
              <em>Return-to-Play</em> (<em>Behm et al., 2010</em>;{" "}
              <em>Behm et al., 2015</em>). Valutare un esercizio sostitutivo
              osservando solo la cinematica esterna porta spesso a conclusioni
              errate: solo l&apos;acquisizione sincronizzata di{" "}
              <strong>accelerometria inerziale triassiale (IMU)</strong>,{" "}
              <strong>baropodometria dinamica in-shoe (PEDAR)</strong> (
              <em>Nigg, 2010</em>) ed{" "}
              <strong>elettromiografia di superficie (sEMG)</strong> (
              <em>Konrad, 2005</em>) su <strong>Vasto Mediale (VM)</strong>,{" "}
              <strong>Retto Femorale (RF)</strong>,{" "}
              <strong>Gastrocnemio Laterale (GL)</strong> e{" "}
              <strong>Gastrocnemio Mediale (GM)</strong> consente di scomporre
              simultaneamente perturbazioni del centro di massa, cinetica di
              scarico a terra e drive neurale periferico.
            </p>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-slate-200 bg-[#F8FAFC] p-4">
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-slate-900">
                  Condizione A — Spinta Dinamica in Contrasto Reale
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                  Azione di spinta orizzontale contro opposizione umana diretta{" "}
                  <strong>1 vs 2</strong> (durata effettiva ~<strong>4 s</strong>).
                </p>
              </div>
              <div className="rounded-xl border border-[#185CFF]/25 bg-[#F4F7FF] p-4">
                <p className="font-mono text-[10.5px] font-bold uppercase tracking-wider text-[#185CFF]">
                  Condizione B — Instabilità Vincolata (Corde)
                </p>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-700">
                  Spinta isometrico-dinamica massimale contro resistenza
                  vincolata a cavi/corde in sospensione instabile (~
                  <strong>15 s</strong>, con confronto normalizzato su finestra
                  omogenea di <strong>9 s</strong>).
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SEZIONE 2 */}
        <section id="imu" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 02 // ACCELEROMETRIA TRIASSIALE (IMU 3D)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Il Paradosso Accelerometrico: Picco d&apos;Impatto vs Micro-Correzioni Posturali
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nella <strong>Condizione A (Contrasto Reale, ~4 s)</strong>,
              l&apos;accelerometro registra un{" "}
              <strong>singolo picco impulsivo più elevato</strong> nella fase
              d&apos;ingaggio iniziale, necessario a vincere l&apos;inerzia
              dell&apos;opposizione (con marcato vettore verticale dal basso
              verso l&apos;alto).
            </p>
            <p>
              Nella <strong>Condizione B (Instabilità Vincolata con Corde, ~15 s)</strong>,
              pur in assenza quasi totale di spostamento spaziale dell&apos;atleta,
              il segnale accelerometrico mostra un{" "}
              <strong>
                volume cumulato e una densità di oscillazioni ad alta frequenza
                sui tre assi (in particolare medio-laterale e verticale)
                nettamente superiori
              </strong>
              , generati dai continui micro-aggiustamenti posturali per
              stabilizzare il corpo contro i vincoli non rigidi. Sul piano
              metodologico ciò conferma che un elevato accumulo inerziale su un
              sensore IMU non equivale necessariamente a lavoro locomotore di
              traslazione, ma può riflettere un intenso lavoro
              isometrico-stabilizzatorio in regime instabile.
            </p>
          </div>

          <Chart1ImuComparison />
        </section>

        {/* SEZIONE 3 */}
        <section id="baropodometria" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 03 // CINETICA DEGLI APPOGGI (BAROPODOMETRIA PEDAR)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Dall&apos;Alternanza Sinusoidale alla Co-Contrazione Continua (+25,4%)
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              L&apos;analisi delle pressioni plantari in-shoe (<strong>PEDAR</strong>)
              svela tre differenze cinetiche strutturali:
            </p>
            <ul className="space-y-2.5 pl-4 text-sm sm:text-base">
              <li>
                <strong>1. Pattern di coordinazione inter-arto:</strong> nel{" "}
                <strong>Contrasto Reale</strong> i due arti inferiori esprimono
                una <strong>curva sinusoidale alternata regolare</strong> (ciclo
                passo-spinta con fasi distinte di carico e alleggerimento tra
                piede sinistro e destro). Nella <strong>Spinta con Corde</strong>{" "}
                l&apos;alternanza scompare: entrambi i piedi restano in{" "}
                <strong>carico simultaneo continuo senza fase di scarico</strong>.
              </li>
              <li>
                <strong>2. Forza Plantare Cumulata Campionata (finestra 9 s):</strong>{" "}
                normalizzando il confronto su una finestra temporale identica di
                9 s, l&apos;integrale discreto della forza sui frame di
                acquisizione (<strong>ΣF</strong>) risulta superiore del{" "}
                <strong>+25,4%</strong> nelle Corde (
                <strong>1.903.885 N·frame</strong> vs{" "}
                <strong>1.517.825 N·frame</strong> nel Contrasto Reale).
              </li>
              <li>
                <strong>3. Inversione temporale del Picco Massimo:</strong> nel{" "}
                <strong>Contrasto Reale</strong> il picco di forza si registra{" "}
                <strong>nei primi istanti</strong> (superamento dell&apos;inerzia
                statica); con le <strong>Corde</strong> trasla{" "}
                <strong>nella fase finale dell&apos;esercizio</strong>, quando
                l&apos;affaticamento degli stabilizzatori del tronco costringe
                gli arti inferiori a incrementare la spinta compensatoria.
              </li>
            </ul>
          </div>

          <Chart2BaropodometryKinetics />
        </section>

        {/* SEZIONE 4 */}
        <section id="semg" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 04 // RECLUTAMENTO NEUROMUSCOLARE (sEMG)
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Quadricipite (+44,7% VM) e Triplicazione del Lavoro Stabilizzatorio Distale
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              In coerenza con la letteratura neurofisiologica sul reclutamento
              in condizioni instabili (<em>De Luca, 1997</em>;{" "}
              <em>Anderson &amp; Behm, 2005</em>; <em>Behm et al., 2010</em>),
              l&apos;assenza di una resistenza rigida nella condizione con{" "}
              <strong>Corde</strong> innesca un aumento marcato della{" "}
              <strong>
                co-attivazione neuromuscolare, del rate coding e della
                stabilizzazione propriocettiva riflessa
              </strong>{" "}
              su tutta la catena estensoria: il{" "}
              <strong>Vasto Mediale (VM)</strong> sale a{" "}
              <strong>0,55 mV</strong> contro <strong>0,38 mV</strong> nel
              Contrasto Reale (<strong>+44,7%</strong>), il{" "}
              <strong>Retto Femorale (RF)</strong> aumenta sensibilmente la
              propria attivazione biarticolare, mentre il{" "}
              <strong>Gastrocnemio Laterale (GL)</strong> raddoppia (
              <strong>2×</strong>) e il{" "}
              <strong>Gastrocnemio Mediale (GM)</strong> triplica (
              <strong>3×</strong>). Con i piedi vincolati a terra e i cavi
              anteriori oscillanti, l&apos;articolazione tibio-tarsica diventa
              il fulcro primario di regolazione posturale e trasmissione delle
              forze.
            </p>
          </div>

          <Chart3SemgProfile />
        </section>

        {/* SEZIONE 5 */}
        <section id="matrice" className="scroll-mt-28">
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE 05 // MATRICE DECISIONALE PER LO STAFF
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Specificità Cinetica vs Sovraccarico Neuromuscolare Contact-Free
          </h2>

          <Chart4DecisionMatrix />
        </section>
      </div>

      {/* Executive Conclusion Abstract */}
      <ResearchConclusionAbstract
        context="Acquisizione biomeccanica sincronizzata con baropodometria dinamica (PEDAR), elettromiografia di superficie (sEMG su 4 muscoli: VM, RF, GL, GM) e accelerometria triassiale (IMU) nel confronto tra spinta dinamica contro opposizione reale e spinta in instabilità vincolata su corde (RDM, 2018 — Progetto di Ricerca Scuola dello Sport)."
        findings={[
          {
            lead: "Più attivazione muscolare e forza cumulata, ma cinetica profondamente diversa:",
            detail:
              "la spinta su corde instabili genera un volume di forza plantare cumulata superiore del +25,4% (su finestra omogenea di 9 s: 1.903.885 vs 1.517.825 N·frame) e un reclutamento sEMG nettamente più elevato su Vasto Mediale (+44,7%, 0,55 vs 0,38 mV), Gastrocnemio Laterale (2×) e Gastrocnemio Mediale (3×), ma sostituisce l'alternanza sinusoidale dei passi con una co-contrazione bipodalica continua e sposta il picco di forza dall'inizio alla fine dello sforzo.",
          },
          {
            lead: "Segnale IMU senza traslazione:",
            detail:
              "le elevate accelerazioni triassiali registrate sulle corde non derivano da spostamento locomotore ma da micro-correzioni posturali ad alta frequenza per governare l'instabilità.",
          },
        ]}
        takeHome="La spinta in instabilità vincolata non sostituisce sul piano coordinativo l'alternanza degli appoggi del contrasto reale, ma rappresenta un mezzo ad altissima efficacia e zero trauma da impatto per sovraccaricare il drive neuromuscolare degli estensori, la stiffness di caviglia e la tenuta isometrica sotto fatica, ideale per protezione muscolo-tendinea, Return-to-Play e microcicli ad alto stress da collisione."
        signature="RDM Research · 2018"
      />

      {/* Academic Bibliography */}
      <ResearchBibliography references={PUSHING_REFERENCES} />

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
                {paper.authorBrand}, {paper.originalYear} — Progetto di Ricerca
                Scuola dello Sport)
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

import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart21TotalDistance,
  Chart22DistancePerMinTotal,
  Chart23DistancePerMinEffective,
  Chart24RolesDistance,
  Chart25TournamentsDistance,
  Chart26DistanceVsTimeScatter,
  Chart27Half1VsHalf2Scatter,
  Chart28IndividualDeviation,
  Chart29TeamsDistanceVsSequences,
  Chart210VolumeVsHighIntensity,
} from "./Rugby7sPart2Charts";

interface Rugby7sPart2ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart2Article({ article }: Rugby7sPart2ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // IL VOLUME GENERALE DI GARA
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            La distanza come &ldquo;contenitore&rdquo; del modello di prestazione
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nel monitoraggio GPS degli sport di squadra, la{" "}
              <strong>distanza percorsa</strong> rappresenta il primo indicatore
              del volume generale di lavoro: una sorta di{" "}
              <em>contenitore</em> dentro cui si collocano spostamenti di natura
              e intensità molto diverse tra loro. Proprio perché aggrega cammino,
              corsa lenta, sprint e spostamenti nelle pause, la distanza da sola
              non esaurisce la lettura della fatica, ma costituisce il
              riferimento strutturale indispensabile per inquadrare il carico
              complessivo di un match di Rugby Sevens.
            </p>
            <p>
              Nel dataset internazionale 2014–2020, la distanza media percorsa
              in una partita completa si attesta a{" "}
              <strong>1673 m (dev.st. 236 m)</strong>, con una distribuzione
              quasi perfettamente bilanciata tra{" "}
              <strong>1° Tempo (845 m ± 98 m)</strong> e{" "}
              <strong>2° Tempo (828 m ± 180 m)</strong>. Come già emerso
              nell&apos;analisi dei tempi di gara del Capitolo 1, la seconda
              frazione mostra una deviazione standard quasi doppia rispetto alla
              prima, riflettendo la maggiore variabilità tattica ed emotiva dei
              minuti conclusivi.
            </p>
          </div>

          <Chart21TotalDistance />
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // RITMO RELATIVO: TEMPO TOTALE VS TEMPO EFFETTIVO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Metri al minuto: quanto cambia la lettura a palla in gioco
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Rapportare la distanza al tempo consente di stimare il ritmo medio
              di spostamento (<strong>m/min</strong>). Tuttavia, la scelta del
              denominatore modifica radicalmente l&apos;interpretazione
              fisiologica: calcolata sul <strong>Tempo Totale</strong> (incluse
              le interruzioni tra una sequenza e l&apos;altra), l&apos;intensità
              media è di <strong>106 m/min (± 7)</strong>, con un lieve calo dal{" "}
              <strong>1° Tempo (109 ± 8 m/min)</strong> al{" "}
              <strong>2° Tempo (103 ± 10 m/min)</strong>.
            </p>
          </div>

          <Chart22DistancePerMinTotal />

          <div className="space-y-4">
            <p>
              Quando invece si isola esclusivamente il{" "}
              <strong>Tempo Effettivo</strong> a palla in gioco, la densità
              locomotoria sale bruscamente a{" "}
              <strong>177 m/min (± 23)</strong> sull&apos;intero match,
              passando da <strong>183 ± 25 m/min</strong> nel 1° Half a{" "}
              <strong>172 ± 27 m/min</strong> nel 2° Half. Questo scarto (+67%
              rispetto al tempo totale) dimostra perché progettare le
              esercitazioni di campo tarandosi solo sui ~106 m/min del tempo
              totale porti a sottostimare in modo critico il ritmo reale delle
              sequenze di gara.
            </p>
          </div>

          <Chart23DistancePerMinEffective />
        </section>

        {/* SEZIONE C */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // RUOLI E CONTESTO DI TORNEO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Forwards vs Backs e Tornei Ufficiali vs Non Ufficiali
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              A differenza del rugby a 15, dove le distanze e le velocità tra
              avanti e trequarti divergono sensibilmente, nel Rugby Sevens i
              reparti presentano richieste locomotorie molto vicine: i{" "}
              <strong>Forwards</strong> percorrono in media{" "}
              <strong>1620 m</strong> a <strong>176 m/min effettivi</strong>,
              mentre i <strong>Backs</strong> raggiungono{" "}
              <strong>1686 m</strong> a <strong>180 m/min effettivi</strong>.
              Anche il confronto tra{" "}
              <strong>Tornei Ufficiali (1645 m)</strong> e{" "}
              <strong>Tornei Non Ufficiali (1673 m)</strong> conferma la
              stabilità del volume complessivo al variare della cornice
              competitiva.
            </p>
          </div>

          <Chart24RolesDistance />
          <Chart25TournamentsDistance />
        </section>

        {/* SEZIONE D */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE D // CORRELAZIONI TEMPORALI E VARIABILITÀ INDIVIDUALE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Durata della gara, continuità tra i tempi e impronta dell&apos;atleta
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Incrociando la distanza percorsa con i tempi di frazione emerge un
              dato metodologico rilevante: la distanza mostra una correlazione
              più forte con il <strong>Tempo Totale (R = 0,67)</strong> che con
              il <strong>Tempo Effettivo (R = 0,46)</strong>. Il motivo è
              concreto: durante le pause di gioco i giocatori continuano a
              muoversi per riposizionarsi in campo (cammino e jogging di
              rientro), accumulando metri che gonfiano il volume totale senza
              rappresentare fasi attive di gioco.
            </p>
          </div>

          <Chart26DistanceVsTimeScatter />

          <div className="space-y-4">
            <p>
              L&apos;analisi del ritmo tra primo e secondo tempo restituisce una
              correlazione positiva (<strong>R = 0,56</strong>): contrariamente
              all&apos;idea che un primo tempo molto veloce produca
              automaticamente un crollo nella ripresa, le gare ad alto ritmo
              tendono a rimanere veloci in entrambe le frazioni per effetto
              dell&apos;interazione tattica tra le due squadre.
            </p>
          </div>

          <Chart27Half1VsHalf2Scatter />

          <div className="space-y-4">
            <p>
              Ancora più interessante sul piano della programmazione è il
              monitoraggio longitudinale di tre singoli atleti lungo{" "}
              <strong>24 partite internazionali</strong>: calcolando lo
              scostamento percentuale del loro ritmo (m/min) rispetto alla media
              di squadra (linea 0%), si osserva come ciascun giocatore mantenga
              una propria &ldquo;firma&rdquo; stabile nel tempo — con{" "}
              <strong>Player 2</strong> e <strong>Player 3</strong> stabilmente
              sopra la media di squadra e <strong>Player 1</strong> oscillante
              attorno o leggermente sotto lo zero. La valutazione del singolo va
              quindi sempre normalizzata sul profilo individuale, non soltanto
              sulla media collettiva.
            </p>
          </div>

          <Chart28IndividualDeviation />
        </section>

        {/* SEZIONE E */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE E // LIMITI DELLA DISTANZA COME INDICE DI INTENSITÀ
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Sequenze per nazione e dissociazione tra volume e alta intensità
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Confrontando <strong>8 nazionali europee</strong> (Spagna,
              Georgia, Irlanda, Galles, Inghilterra, Germania, Francia e
              Portogallo), la distanza media per gara mostra correlazioni
              debolissime sia con la quota di sequenze lunghe{" "}
              <strong>&gt;60 s (R = 0,10)</strong> sia con quella delle sequenze
              brevi <strong>&lt;20 s (R = -0,20)</strong>.
            </p>
          </div>

          <Chart29TeamsDistanceVsSequences />

          <div className="space-y-4">
            <p>
              Il limite strutturale della distanza emerge però con chiarezza
              definitiva quando si mette in relazione il ritmo sul tempo
              effettivo (m/min) con indicatori reali di alta intensità: la
              correlazione con i <strong>secondi sopra i 20 W</strong> è debole
              (<strong>R = 0,29</strong>), mentre quella con i{" "}
              <strong>secondi sopra i 16 km/h</strong> è sostanzialmente nulla (
              <strong>R = -0,09</strong>). Un match con molti m/min può quindi
              essere sostenuto prevalentemente da corsa continua a media
              intensità, senza garantire un alto carico neuromuscolare o
              metabolico di picco. Da qui la necessità di passare al parametro
              del Capitolo 3: la <strong>Potenza Metabolica</strong>.
            </p>
          </div>

          <Chart210VolumeVsHighIntensity />

          {/* Takeaway Box */}
          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 2 (DISTANZA)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Volume di riferimento:</strong> ~1673 m/match (845 m
                nel 1° tempo, 828 m nel 2° tempo), con scarto minimo tra
                Forwards (1620 m) e Backs (1686 m).
              </li>
              <li>
                • <strong>Parametro da allenare:</strong> tarare le esercitazioni
                sul ritmo di gioco effettivo (~177 m/min, punte 183 m/min nel 1°
                tempo), non sui 106 m/min del tempo totale.
              </li>
              <li>
                • <strong>Volume ≠ Alta Intensità:</strong> la correlazione
                debole/nulla con i secondi &gt;20 W (R = 0,29) e &gt;16 km/h (R
                = -0,09) impone di affiancare sempre metriche di potenza
                metabolica e accelerazioni.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 2 // EVIDENZA CHIAVE"
        summary="In un match si percorrono mediamente 1673 m (106 m/min sul tempo totale, 177 m/min sul tempo effettivo) con differenze minime tra Forwards e Backs; tuttavia il ritmo di corsa (m/min) mostra correlazione debole o nulla con l'alta intensità (>20 W: R = 0,29; >16 km/h: R = -0,09)."
        takeHome="Usare la distanza come contenitore generale di volume, affiancando sempre metriche metaboliche e accelerative per misurare l'intensità reale."
        signature="RDM Research · Parte 2"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}

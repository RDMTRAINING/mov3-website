import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart61IntenseActionsOverview,
  Chart62ActionCountDistribution,
  Chart63DurationAndShareGt3,
  Chart64PowerZonesBreakdown,
  Chart65SpeedDependentActions,
  Chart66TwelvePlayersMultiparametric,
  Chart67ReiterationsAnalysis,
  Chart68JouleEnergyModel,
} from "./Rugby7sPart6Charts";

interface Rugby7sPart6ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart6Article({ article }: Rugby7sPart6ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // DEFINIZIONE, VOLUME E DENSITÀ DELLE AZIONI INTENSE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Soglie &gt;20 W e &gt;35 W: il cuore energetico della prestazione
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Si definiscono <strong>Azioni Intense</strong> tutti gli eventi di
              corsa in cui la Potenza Metabolica supera la soglia di{" "}
              <strong>20 W</strong> (con una seconda fascia di altissima
              intensità fissata oltre i <strong>35 W</strong>), integrando così
              in un unico evento sia gli spunti accelerativi sia le fasi di alta
              velocità.
            </p>
            <p>
              Un giocatore impiegato sull&apos;intera gara compie mediamente{" "}
              <strong>44 azioni intense</strong> (<strong>23</strong> nel 1°
              tempo e <strong>21</strong> nel 2° tempo, circa -10% nella
              ripresa), corrispondenti a una densità media di circa{" "}
              <strong>6 azioni intense al minuto</strong> di gioco effettivo (
              <strong>6,2/min</strong> nel 1°H e <strong>5,8/min</strong> nel
              2°H), con durata media di <strong>3,7 s</strong> nella prima
              frazione e <strong>3,3 s</strong> nella seconda.
            </p>
          </div>

          <Chart61IntenseActionsOverview />

          <div className="space-y-4">
            <p>
              Nel secondo tempo si osserva uno spostamento verso frazioni con
              minor numero di azioni (la fascia <strong>10–20 azioni</strong>{" "}
              passa dal <strong>33%</strong> del 1°H al <strong>56%</strong> del
              2°H) e verso durate più contenute sotto i 3 secondi (dal{" "}
              <strong>28%</strong> al <strong>41%</strong>). Sull&apos;intera
              partita le azioni superiori ai <strong>3 secondi</strong>{" "}
              rappresentano il <strong>69%</strong> del volume complessivo (con
              una media individuale per giocatore del <strong>63%</strong>).
            </p>
          </div>

          <Chart62ActionCountDistribution />
          <Chart63DurationAndShareGt3 />
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // ZONE 20–35 W VS &gt;35 W E PESO DELL&apos;ALTA VELOCITÀ
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché oltre i 35 W le azioni durano di più nel Rugby Sevens
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              L&apos;<strong>82%</strong> delle azioni intense si colloca nella
              fascia <strong>20–35 W</strong> (durata media <strong>3,0 s</strong>),
              mentre il restante <strong>18%</strong> supera i{" "}
              <strong>35 W</strong>. Un dato distintivo rispetto al rugby a 15 è
              che, una volta superati i 35 W, la durata media non diminuisce ma
              sale a <strong>4,4 s</strong>: negli ampi spazi del Sevens e nei
              duelli 1 contro 1, le potenze estreme vengono infatti sostenute più
              a lungo attraverso l&apos;alta velocità.
            </p>
            <p>
              Complessivamente il <strong>51%</strong> delle azioni intense
              dipende da velocità elevate (<strong>Forwards 53%</strong> vs{" "}
              <strong>Backs 50%</strong>, con marcata variabilità individuale
              tra 48% e 58% e dev.st. 8%–13%), mentre la ripartizione 20–35 W vs
              &gt;35 W resta molto stabile tra reparti e tra i due tempi.
            </p>
          </div>

          <Chart64PowerZonesBreakdown />
          <Chart65SpeedDependentActions />
        </section>

        {/* SEZIONE C */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // PROFILAZIONE MULTIPARAMETRICA PER RUOLO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            12 giocatori su 15 gare: fenotipi prestativi e compiti tattici
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Incrociando simultaneamente 4 parametri (<strong>% &gt;35 W</strong>,{" "}
              <strong>numero di azioni</strong>, <strong>durata media</strong> e{" "}
              <strong>secondi totali &gt;20 W</strong>) su 12 giocatori emerge
              come i volumi complessivi possano nascere da strategie motorie
              opposte: il <strong>Player 6 (Apertura)</strong> compie il maggior
              numero di azioni (<strong>26</strong>) ma brevi (<strong>3,7 s</strong>,{" "}
              98 s totali, 19% &gt;35 W); il <strong>Player 12 (Ala)</strong>{" "}
              esegue meno azioni di tutti (<strong>16</strong>) ma con la quota
              più alta oltre 35 W (<strong>35%</strong>) e durata media{" "}
              <strong>5,2 s</strong> (85 s totali); il{" "}
              <strong>Player 8 (Pilone)</strong> mantiene volumi e picchi più
              contenuti (<strong>20</strong> azioni, 15% &gt;35 W, 4,1 s, 83 s).
            </p>
          </div>

          <Chart66TwelvePlayersMultiparametric />
        </section>

        {/* SEZIONE D */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE D // REITERAZIONI SENZA RECUPERO E BILANCIO IN JOULE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            La chiave fisiologica del Sevens: micro-pause &lt;5&quot; e carico glicolitico
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Il dato forse più illuminante dell&apos;intero studio — in piena
              coerenza con gli studi sulle fluttuazioni di picco e sui{" "}
              <em>Worst-Case Scenarios</em> del Sevens internazionale (
              <em>Higham et al., 2012</em>; <em>Ross, Gill &amp; Cronin, 2014</em>;{" "}
              <em>Furlan et al., 2015</em>) — riguarda la distribuzione
              temporale delle azioni intense. Quasi metà degli eventi (
              <strong>49%</strong>, <em>Single</em>) è seguita da un recupero{" "}
              <strong>&gt;5&quot;</strong> in cui la{" "}
              <strong>Potenza Metabolica</strong> scende a{" "}
              <strong>7,0 W</strong>, permettendo un reale ristoro energetico.
              L&apos;altro <strong>51%</strong> avviene invece in{" "}
              <strong>reiterazione</strong> (Double 25%, Triple 13%, Quadruple
              7%, &gt;4 ripetizioni 6%) con micro-pause <strong>&lt;5&quot;</strong>{" "}
              durante le quali la Potenza Metabolica rimane elevatissima (
              <strong>13,3–14,2 W</strong>), fondendo più sforzi in un unico
              blocco metabolico prolungato senza che i picchi delle singole
              azioni (<strong>28,8–29,3 W</strong>) decadano.
            </p>
          </div>

          <Chart67ReiterationsAnalysis />

          <div className="space-y-4">
            <p>
              Ricostruendo il <strong>bilancio energetico in Joule</strong> di
              un giocatore tipo (49 azioni intense aggregate in{" "}
              <strong>25 blocchi/eventi metabolici</strong> per gara), si
              apprezza l&apos;impatto reale delle reiterazioni: se un&apos;azione
              singola dura <strong>3,5 s</strong> a <strong>28,8 W</strong> (101
              J), una reiterazione tripla dura <strong>16 s</strong> a{" "}
              <strong>22 W</strong> medi, una quadrupla <strong>22 s</strong>{" "}
              e un blocco &gt;4 azioni arriva a <strong>32 s continui</strong> a{" "}
              <strong>22 W</strong> medi (719 J complessivi per singolo evento).
            </p>
          </div>

          <Chart68JouleEnergyModel />

          {/* Fundamental Physiological Callout */}
          <div className="mt-8 rounded-2xl border border-[#185CFF]/30 bg-[#0B1528] p-6 text-white shadow-lg">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#E6FF00]">
              <Zap className="h-4 w-4" />
              CHIAVE FISIOLOGICA — GLICOLISI ANAEROBICA E TOLLERANZA AL CARICO
            </div>
            <p className="mt-3 text-sm leading-relaxed text-slate-200">
              Il <strong>28%</strong> dei 25 eventi metabolici per gara (
              <strong>7 blocchi</strong>: Triple, Quadruple e &gt;4 azioni)
              supera i <strong>15 secondi continui fino a 32 secondi</strong> a
              ~22 W medi: in queste finestre il sistema anaerobico alattacido
              non basta più ed entra pesantemente in gioco la{" "}
              <strong>glicolisi anaerobica</strong>, supportata poi dal sistema
              aerobico nelle pause tra le sequenze. Gli atleti con migliore
              tolleranza a questo carico acuto mantengono percentuali più alte
              del proprio picco rispetto agli avversari affaticati — ricordando
              tuttavia che il <strong>72%</strong> degli eventi dura{" "}
              <strong>≤9 s</strong> (e il <strong>48%</strong> è costituito da
              azioni singole da 3,5 s), imponendo di non snaturare mai
              l&apos;esplosività specifica.
            </p>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 6 // EVIDENZA CHIAVE"
        summary="In una partita si eseguono ~44 azioni intense >20 W (~6/min effettivi; 18% >35 W con durata media 4,4 s); il 51% avviene in reiterazione con micro-pause <5″ ad alta potenza (13,3–14,2 W), creando nel 28% dei blocchi sforzi continui da 16 a 32 s a ~22 W medi."
        takeHome="Condizionare la tolleranza glicolitica sui cluster reiterati (16–32 s) senza perdere la qualità esplosiva del 72% di azioni brevi (≤9 s)."
        signature="RDM Research · Parte 6"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}

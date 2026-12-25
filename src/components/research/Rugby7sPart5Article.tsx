import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart51SpeedZonesMatch,
  Chart52HalvesSpeedComparison,
  Chart53EffectiveMinDensity,
  Chart54ThresholdCorrelations,
  Chart55Histogram634,
  Chart56PlayersSpeedScatter,
  Chart57PlayersSpeedBars,
  Chart58TotalDistVsSpeedThresholds,
  Chart59SpeedPercentRoles,
  Chart510SpeedDispersion,
  Chart511IntensityMatrix,
  Chart512PeakSpeedDistribution,
  Chart513ExtremeSpeedExposure,
} from "./Rugby7sPart5Charts";

interface Rugby7sPart5ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart5Article({ article }: Rugby7sPart5ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // TEMPO E DISTANZA NELLE 6 ZONE DI VELOCITÀ
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Come cambia la lettura tra secondi trascorsi e metri percorsi
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Analizzare la <strong>velocità di corsa</strong> nel Rugby Sevens
              richiede anzitutto di distinguere tra <em>tempo trascorso</em> e{" "}
              <em>distanza coperta</em> in ciascuna fascia. Poiché a velocità più
              alte si percorrono molti più metri nella stessa unità di tempo, le
              zone ad alta intensità pesano relativamente poco sul cronometro
              (<strong>44 s</strong> tra 16–20 km/h, <strong>20 s</strong> tra
              20–24 km/h e <strong>9 s</strong> oltre i 24 km/h) ma generano una
              quota molto rilevante della distanza di gara (<strong>224 m</strong>,{" "}
              <strong>124 m</strong> e <strong>72 m</strong> rispettivamente).
            </p>
            <p>
              Confrontando <strong>1° Tempo</strong> e <strong>2° Tempo</strong>,
              la struttura delle 6 zone resta pressoché sovrapponibile, con una
              fisiologica flessione nella ripresa compresa tra il{" "}
              <strong>5% e il 10%</strong> nelle fasce veloci (ad esempio 16–20
              km/h da 115 m a 98 m; 20–24 km/h da 64 m a 52 m; &gt;24 km/h da 37
              m a 31 m).
            </p>
          </div>

          <Chart51SpeedZonesMatch />
          <Chart52HalvesSpeedComparison />
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // DENSITÀ AL MINUTO EFFETTIVO E CORRELAZIONI TRA SOGLIE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            High Speed Running (&gt;16 e &gt;20 km/h) e distribuzione su 634 rilevazioni
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Rapportando i volumi veloci al <strong>minuto di gioco effettivo</strong>,
              i giocatori percorrono in media <strong>59 m/min sopra i 16 km/h</strong>{" "}
              (in <strong>11 s/min</strong>) e <strong>28 m/min sopra i 20 km/h</strong>{" "}
              (in <strong>4 s/min</strong>). A differenza di quanto osservato per
              le accelerazioni intense nel Capitolo 4, tra le soglie di velocità{" "}
              <strong>&gt;16 km/h</strong> e <strong>&gt;20 km/h</strong> emerge
              una correlazione solida sia tra secondi e metri (
              <strong>R = 0,73</strong>) sia tra le rispettive distanze (
              <strong>R = 0,80</strong>).
            </p>
          </div>

          <Chart53EffectiveMinDensity />
          <Chart54ThresholdCorrelations />

          <div className="space-y-4">
            <p>
              Su <strong>634 rilevazioni individuali</strong>, il rapporto tra
              tempo <strong>&gt;20 km/h</strong> e tempo{" "}
              <strong>&gt;16 km/h</strong> segue una curva quasi gaussiana: nel{" "}
              <strong>44% dei casi</strong> (281 su 634) la quota ricade tra il{" "}
              <strong>31% e il 47%</strong>. Alzando la soglia a{" "}
              <strong>&gt;24 km/h</strong>, invece, la distribuzione diventa
              nettamente asimmetrica verso sinistra: le prime tre fasce da{" "}
              <strong>0% a 12%</strong> raccolgono da sole il{" "}
              <strong>55% delle rilevazioni</strong> (349 su 634).
            </p>
          </div>

          <Chart55Histogram634 />
        </section>

        {/* SEZIONE C */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // PROFILAZIONE INDIVIDUALE, RUOLI E DISPERSIONE
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            12 giocatori a confronto e limiti della distanza totale nel predire lo sprint
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Isolando <strong>12 giocatori</strong> con almeno 25 tempi di gioco
              registrati ciascuno, la quota di tempo <strong>&gt;20 km/h</strong>{" "}
              correla direttamente (<strong>R = 0,70</strong>) con la quota{" "}
              <strong>&gt;24 km/h</strong>: la soglia dei 20 km/h si rivela
              quindi un indicatore molto più selettivo e predittivo delle
              altissime velocità rispetto ai 16 km/h.
            </p>
          </div>

          <Chart56PlayersSpeedScatter />
          <Chart57PlayersSpeedBars />

          <div className="space-y-4">
            <p>
              Al contrario, la capacità della <strong>distanza totale</strong> di
              spiegare i metri veloci decade linearmente al crescere della soglia:
              da <strong>R = 0,62</strong> (&gt;16 km/h) a{" "}
              <strong>R = 0,47</strong> (&gt;20 km/h), fino a{" "}
              <strong>R = 0,30</strong> (&gt;24 km/h). Sulla distanza totale di
              gara le tre fasce incidono in media per il <strong>13%</strong>{" "}
              (16–20), <strong>7%</strong> (20–24) e <strong>4%</strong> (&gt;24
              km/h), con un vantaggio più marcato per i <strong>Backs</strong>{" "}
              rispetto ai <strong>Forwards</strong> soprattutto oltre i 24 km/h
              (5% vs 3%). Inoltre, osservando la dispersione dei singoli match,
              mentre la fascia 16–20 km/h resta compatta attorno al 13%, oltre i
              24 km/h la media del 4% convive con molte prestazioni a 0% e picchi
              isolati oltre il 20%–24%.
            </p>
          </div>

          <Chart58TotalDistVsSpeedThresholds />
          <Chart59SpeedPercentRoles />
          <Chart510SpeedDispersion />
        </section>

        {/* SEZIONE D */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE D // CHE COS&apos;È UNO SPRINT NEL SEVENS &amp; PICCHI MASSIMI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Velocità vs Accelerazioni/Potenza e frequenze sopra 28 e 30 km/h
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Incrociando i secondi in velocità con le{" "}
              <strong>accelerazioni intense</strong> e con la{" "}
              <strong>potenza metabolica &gt;20 W</strong> emerge un principio
              metodologico cruciale: le correlazioni reggono sulle soglie
              d&apos;ingresso (<strong>R = 0,62</strong> tra Acc &gt;50% e &gt;16
              km/h; <strong>R = 0,73</strong> tra &gt;20 W e &gt;16 km/h), ma
              crollano alle intensità estreme (<strong>R = 0,19</strong> tra Acc
              &gt;75% e &gt;16 km/h; <strong>R = 0,35</strong> tra Acc &gt;75% e
              &gt;24 km/h; <strong>R = 0,35</strong> tra &gt;20 W e &gt;24 km/h).
              Uno <strong>sprint</strong> nel Rugby Sevens non coincide quindi
              solo con l&apos;alta velocità assoluta: accelerazioni esplosive su
              brevi spazi e picchi di velocità lanciata rappresentano due
              espressioni distinte del massimo impegno neuromuscolare.
            </p>
          </div>

          <Chart511IntensityMatrix />

          <div className="space-y-4">
            <p>
              Infine, l&apos;analisi dei <strong>picchi di velocità massima</strong>{" "}
              mostra che la capacità di esprimere velocità estreme rimane quasi
              inalterata tra 1° e 2° tempo (30–32 km/h: 16% in entrambi i tempi;
              &gt;34 km/h: 2% vs 3%). Le soglie di <strong>&gt;28 km/h</strong> e{" "}
              <strong>&gt;30 km/h</strong> vengono superate rispettivamente nel{" "}
              <strong>47%</strong> e nel <strong>27%</strong> delle rilevazioni,
              con una durata media di esposizione di <strong>4,6 s</strong> e{" "}
              <strong>3,4 s</strong>: un volume troppo breve per spostare da solo
              la spesa energetica totale del match, ma spesso decisivo per
              l&apos;esito tattico della partita.
            </p>
          </div>

          <Chart512PeakSpeedDistribution />
          <Chart513ExtremeSpeedExposure />

          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 5 (VELOCITÀ)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Riferimenti al minuto effettivo:</strong> 59 m/min
                (&gt;16 km/h in 11 s/min) e 28 m/min (&gt;20 km/h in 4 s/min).
              </li>
              <li>
                • <strong>Selettività della soglia 20 km/h:</strong> correla
                fortemente con &gt;24 km/h nei profili individuali (R = 0,70),
                mentre la distanza totale perde potere predittivo alle alte
                velocità (R = 0,30 oltre 24 km/h).
              </li>
              <li>
                • <strong>Esposizione ai picchi:</strong> superare 28 km/h (47%
                dei casi, 4,6 s) e 30 km/h (27% dei casi, 3,4 s) richiede
                allenamento specifico e protezione muscolo-tendinea dedicata
                degli ischiocrurali.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 5 // EVIDENZA CHIAVE"
        summary="Nel gioco effettivo si percorrono 59 m/min >16 km/h e 28 m/min >20 km/h; la soglia dei 20 km/h predice efficacemente le altissime velocità (R = 0,70 nei profili individuali), mentre picchi >28 km/h (47%) e >30 km/h (27%) durano 3,4–4,6 s e si separano dalle pure accelerazioni brevi."
        takeHome="Allenare separatamente accelerazioni esplosive brevi ed esposizioni lanciate >28–30 km/h per proteggere la continuità muscolo-tendinea e l'efficacia nei break."
        signature="RDM Research · Parte 5"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}

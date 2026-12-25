import { Zap } from "lucide-react";
import type { ResearchArticleMeta } from "@/data/researchArticles";
import { ResearchSeriesIndex } from "./ResearchSeriesIndex";
import { ResearchChapterNav } from "./ResearchChapterNav";
import { ResearchConclusionAbstract } from "@/components/academy/ResearchConclusionAbstract";
import { ResearchAuthorFooter } from "./ResearchAuthorFooter";
import {
  Chart31MetabolicPowerHalves,
  Chart32MetabolicPowerRoles,
  Chart33TeamsMpVsSequences,
  Chart34SequenceCountVsMp,
  Chart35SeqGt40VsMp,
  Chart36SeqGt30VsMp,
  Chart37AvgSeqDurationVsMp,
  Chart38TournamentMpEvolution,
} from "./Rugby7sPart3Charts";

interface Rugby7sPart3ArticleProps {
  article: ResearchArticleMeta;
}

export function Rugby7sPart3Article({ article }: Rugby7sPart3ArticleProps) {
  return (
    <article className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <ResearchSeriesIndex activeChapter={article.chapterNumber} />

      <div className="mt-10 space-y-12 text-[15px] leading-relaxed text-slate-700 sm:text-base">
        {/* SEZIONE A */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE A // IL MODELLO ENERGETICO DI DI PRAMPERO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Perché la Potenza Metabolica supera i limiti della sola velocità
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Negli sport di situazione caratterizzati da continue variazioni di
              ritmo, misurare soltanto velocità e distanza lascia scoperta una
              parte decisiva del dispendio energetico: le{" "}
              <strong>accelerazioni</strong> a partire da velocità basse o
              intermedie, che risultano metabolicamente molto onerose pur non
              raggiungendo soglie elevate in km/h.
            </p>
            <p>
              Il modello bioenergetico elaborato da{" "}
              <strong>Pietro Enrico di Prampero (2005; 2011)</strong> — ed esteso
              agli sport di squadra intermittenti da{" "}
              <em>Osgnach et al. (2010)</em> — permette di stimare il costo
              energetico della corsa accelerata in piano equiparandola
              biomeccanicamente a una corsa a velocità costante in salita a
              pendenza equivalente. Considerando un costo di circa{" "}
              <strong>3,6 J/(kg·m)</strong> su superficie piana compatta — che
              sale a <strong>4,6 J/(kg·m)</strong> sul terreno erboso da gioco —
              e moltiplicandolo per la velocità istantanea, si ottiene la{" "}
              <strong>Potenza Metabolica (MP, espressa in W/kg)</strong>: un
              indicatore sintetico che integra velocità e accelerazione in
              un&apos;unica scala energetica.
            </p>
          </div>
        </section>

        {/* SEZIONE B */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE B // POTENZA METABOLICA PER FRAZIONE E RUOLO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Tempo Totale, Tempo Effettivo, Recupero e Confronto Forwards vs Backs
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Nel dataset internazionale RDM, la potenza metabolica media sul{" "}
              <strong>Tempo Totale</strong> si attesta a{" "}
              <strong>10,5 W</strong> (<strong>10,8 W</strong> nel 1° Half e{" "}
              <strong>10,1 W</strong> nel 2° Half, con un decremento di circa il
              7%). Isolando il <strong>Tempo Effettivo di gioco</strong>, la MP
              sale a <strong>17,3 W</strong> (<strong>17,9 W</strong> nel 1°
              tempo e <strong>16,7 W</strong> nella ripresa), mentre nelle fasi
              di <strong>Recupero</strong> tra una sequenza e l&apos;altra
              permane un costo basale di <strong>4,5–4,6 W</strong> legato al
              riposizionamento continuo sul campo.
            </p>
          </div>

          <Chart31MetabolicPowerHalves />

          <div className="space-y-4">
            <p>
              Sul piano posizionale, i <strong>Backs (17,9 W)</strong> esprimono
              una potenza metabolica sul tempo effettivo superiore del{" "}
              <strong>+5,5%</strong> rispetto ai{" "}
              <strong>Forwards (17,0 W)</strong>: una differenza leggermente più
              marcata rispetto a quella osservata sulla sola distanza, perché i
              trequarti sostengono un numero più elevato di spunti accelerativi
              negli spazi aperti.
            </p>
          </div>

          <Chart32MetabolicPowerRoles />
        </section>

        {/* SEZIONE C */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE C // RELAZIONE TRA POTENZA METABOLICA E SEQUENZE DI GIOCO
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Come la durata delle sequenze governa l&apos;intensità metabolica
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Osservando il comportamento medio di{" "}
              <strong>8 nazionali europee</strong> (range 15,7–18,0 W), la
              potenza metabolica di squadra correla negativamente con
              l&apos;incidenza di sequenze molto frammentate{" "}
              <strong>&lt;20 s (R = -0,61)</strong> e positivamente con la quota
              di sequenze intermedie <strong>20–40 s (R = 0,60)</strong> e lunghe{" "}
              <strong>&gt;60 s (R = 0,45)</strong>, riflettendo la diversa
              capacità delle squadre più organizzate di mantenere continuità di
              possesso e ritmo.
            </p>
          </div>

          <Chart33TeamsMpVsSequences />

          <div className="space-y-4">
            <p>
              Scendendo però dal confronto tra nazioni all&apos;analisi delle
              singole frazioni di gara, il meccanismo fisiologico diventa
              cristallino. Su <strong>136 tempi analizzati</strong>, il solo{" "}
              <em>numero</em> di sequenze (da 5 a 10/11 per tempo) non determina
              un calo sistematico della MP (che oscilla tra 16,9 e 18,0 W).
            </p>
          </div>

          <Chart34SequenceCountVsMp />

          <div className="space-y-4">
            <p>
              Al contrario, conta in modo decisivo quante{" "}
              <strong>sequenze prolungate</strong> compaiono all&apos;interno
              dello stesso tempo: raggruppando <strong>120 tempi</strong> per
              numero di sequenze <strong>&gt;40 s</strong> (da 0 a 4), la
              potenza metabolica media scende con una linearità impressionante da{" "}
              <strong>18,2 W</strong> a <strong>15,6 W</strong> (
              <strong>R = -0,96</strong>). Lo stesso fenomeno è confermato su{" "}
              <strong>138 tempi</strong> per le sequenze <strong>&gt;30 s</strong>{" "}
              (<strong>R = -0,95</strong>, da 18,3 W a 16,6–16,9 W) e sullo
              scatter continuo tra durata media delle sequenze e MP di frazione (
              <strong>R = -0,46</strong>).
            </p>
          </div>

          <Chart35SeqGt40VsMp />
          <Chart36SeqGt30VsMp />
          <Chart37AvgSeqDurationVsMp />
        </section>

        {/* SEZIONE D */}
        <section>
          <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
            SEZIONE D // DINAMICA MULTI-PARTITA NEI TORNEI
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            Andamento della Potenza Metabolica lungo 6 tornei internazionali
          </h2>

          <div className="mt-4 space-y-4">
            <p>
              Monitorando <strong>6 tornei internazionali</strong> (Lodz 2019,
              Colomiers, Mosca 2019, Algarve, Tours e Napoli) dal Match 1 al
              Match 6, non emerge un decadimento obbligato nelle partite finali
              della seconda giornata: picchi oltre 20 W compaiono anche al Match
              5 o al Match 6 (Lodz 20,4 W; Tours 20,3 e 19,7 W; Napoli 20,2 W).
              L&apos;intensità metabolica espressa in ciascuna partita risponde
              quindi più alle richieste tattiche dello scontro diretto che alla
              sola fatica cumulata del torneo.
            </p>
          </div>

          <Chart38TournamentMpEvolution />

          <div className="mt-8 rounded-2xl border border-[#185CFF]/25 bg-[#F4F7FF] p-6">
            <div className="flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-[#185CFF]">
              <Zap className="h-4 w-4" />
              SINTESI OPERATIVA — CAPITOLO 3 (POTENZA METABOLICA)
            </div>
            <ul className="mt-3 space-y-2 text-sm text-slate-800">
              <li>
                • <strong>Target di intensità reale:</strong> ~17,3 W/kg sul
                tempo effettivo (17,9 W nel 1° tempo; 16,7 W nel 2° tempo), con
                un +5,5% a favore dei Backs rispetto ai Forwards.
              </li>
              <li>
                • <strong>Effetto durata sequenze:</strong> l&apos;accumulo di
                sequenze oltre 30–40 s riduce drasticamente la MP media del tempo
                (R = -0,95 / -0,96): in allenamento bisogna dosare
                intenzionalmente sequenze brevi ad altissima potenza e blocchi
                prolungati di tenuta.
              </li>
              <li>
                • <strong>Gestione torneo:</strong> la tenuta metabolica fino al
                Match 5–6 è sostenibile quando l&apos;atleta possiede una base
                aerobica e una tolleranza al carico adeguate alla formula su due
                giornate.
              </li>
            </ul>
          </div>
        </section>
      </div>

      <ResearchConclusionAbstract
        variant="compact"
        title="SINTESI DEL CAPITOLO 3 // EVIDENZA CHIAVE"
        summary="La Potenza Metabolica media sale da 10,5 W sul tempo totale a 17,3 W nel gioco effettivo (+5,5% nei Backs), ma decade linearmente all'accumularsi di sequenze prolungate >30–40 s nello stesso tempo (R = -0,95 / -0,96), pur restando sostenibile fino alle finali di torneo."
        takeHome="Alternare intenzionalmente blocchi brevi ad altissima potenza e sequenze lunghe di tenuta per preparare l'atleta al decadimento metabolico intra-gara."
        signature="RDM Research · Parte 3"
      />

      <ResearchChapterNav currentChapter={article.chapterNumber} />
      <ResearchAuthorFooter article={article} />
    </article>
  );
}
